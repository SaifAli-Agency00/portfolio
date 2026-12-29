// Visitor tracking for GA4. No framework, no outside script: it only calls the gtag()
// that components/Analytics.tsx sets up, and does nothing when GA4 is off.
// The full list of events and what each one means is in TRACKING.md.
//
// Every event gets page_type (home, service, case_study, blog_post, ...) and content_id
// (the page's slug), so any event can be split by the kind of page it happened on.
// No form text, email address or other personal detail is ever sent.
//
// Testing: open any page with ?ga_debug=1 and the events show in GA4 DebugView and in
// the browser console. ?ga_debug=0 turns it off again.
(function () {
  var debug = false;
  try { debug = sessionStorage.getItem("ga_debug") === "1"; } catch (err) {}

  // ---- The page we are on ----
  function pageInfo() {
    var p = location.pathname.replace(/\/+$/, "") || "/";
    var parts = p.split("/").filter(Boolean);
    var type = "other";
    var id = parts[parts.length - 1] || "home";
    if (document.querySelector("[data-page-not-found]")) type = "not_found";
    else if (p === "/") type = "home";
    else if (parts[0] === "services" && parts[1]) type = "service";
    else if (parts[0] === "work" && parts[1]) type = "case_study";
    else if (parts[0] === "blog" && parts[1]) type = "blog_post";
    else if (parts[0] === "blog") type = "blog_index";
    else if (parts[0] === "free-audit") type = "free_audit";
    return { type: type, id: id };
  }

  function track(name, params) {
    var info = pageInfo();
    var data = { page_type: info.type, content_id: info.id };
    // GA4 DebugView needs debug_mode on each event (setting it once in config is not enough).
    if (debug) data.debug_mode = true;
    for (var k in params || {}) if (params[k] !== undefined && params[k] !== "") data[k] = params[k];
    if (debug && window.console) console.log("[ga4]", name, data);
    if (typeof window.gtag === "function") window.gtag("event", name, data);
  }
  // Components (Calendly box, 404 page, quote form) send their events through this too.
  window.siteTrack = track;

  function clean(text, max) {
    return (text || "").replace(/\s+/g, " ").trim().slice(0, max || 80);
  }

  // Where on the page a link or button sits: header, footer, hero, float (WhatsApp
  // button), or the id of the section it is in (work, services, pricing, quote, faq ...).
  function placement(el) {
    if (el.closest(".wa-float")) return "float";
    if (el.closest("header.header")) return "header";
    if (el.closest("footer")) return "footer";
    if (el.closest(".hero")) return "hero";
    if (el.closest(".hero-proof")) return "hero_proof";
    if (el.closest(".audit-cta")) return "audit_band";
    var s = el.closest("section, aside, article");
    while (s) {
      var label = s.id || (s.getAttribute("aria-labelledby") || "").replace(/-title$/, "");
      if (label) return label.replace(/-/g, "_");
      s = s.parentElement && s.parentElement.closest("section, aside, article");
    }
    return el.closest("article") ? "article" : "page";
  }

  // ---- Clicks ----
  var social = /(^|\.)(linkedin\.com|github\.com|x\.com|twitter\.com|facebook\.com|instagram\.com|youtube\.com)$/;
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    // Light / dark switch and the phone menu
    var theme = t.closest("[data-theme-toggle]");
    if (theme) {
      // fx.js flips the theme on the same click; read it a moment later.
      setTimeout(function () {
        var now = document.documentElement.dataset.theme;
        track("theme_switch", { theme: now });
        if (typeof window.gtag === "function") window.gtag("set", "user_properties", { theme_pref: now });
      }, 0);
      return;
    }
    var menu = t.closest("[data-menu-toggle]");
    if (menu) {
      // fx.js opens or closes the menu on the same click; count only opening.
      setTimeout(function () { if (menu.getAttribute("aria-expanded") === "true") track("menu_open", {}); }, 0);
      return;
    }

    // FAQ question opened (counted before the browser opens it)
    var sum = t.closest("details > summary");
    if (sum) {
      // "Show more" boxes on the home page (case studies, experience) are not FAQ questions.
      if (sum.parentElement.classList.contains("more")) {
        if (!sum.parentElement.open) track("button_click", { cta_text: clean(sum.textContent), cta_location: placement(sum) });
        return;
      }
      if (!sum.parentElement.open) track("faq_open", { faq_question: clean(sum.textContent, 100), cta_location: placement(sum) });
      return;
    }

    var a = t.closest("a[href]");
    var btn = a ? null : t.closest("button");
    if (btn) {
      // Plain buttons (quote form steps are counted by the form itself)
      if (btn.closest(".quote-box, .speed-box-form, .cc") || btn.hasAttribute("data-consent-open")) return;
      track("button_click", { cta_text: clean(btn.textContent || btn.getAttribute("aria-label")), cta_location: placement(btn) });
      return;
    }
    if (!a) return;

    var href = a.getAttribute("href") || "";
    var where = placement(a);
    var text = clean(a.textContent || a.getAttribute("aria-label"));
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    var common = { cta_location: where, cta_text: text };

    // Leads and contacts
    if (url.hostname === "calendly.com" || /\.calendly\.com$/.test(url.hostname)) {
      return track("book_call_click", merge(common, { link_url: url.origin + url.pathname }));
    }
    if (url.protocol === "mailto:") return track("email_click", common);
    if (url.protocol === "tel:") return track("phone_click", common);
    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") return track("contact_whatsapp", common);
    if (/perfpilot/.test(url.hostname)) {
      return track("speed_test_click", merge(common, { link_url: url.origin + url.pathname, link_domain: url.hostname }));
    }

    // Other sites (LinkedIn, GitHub, tools I mention in posts ...)
    if (url.hostname && url.hostname !== location.hostname) {
      return track("outbound_click", merge(common, {
        link_url: url.origin + url.pathname,
        link_domain: url.hostname.replace(/^www\./, ""),
        link_type: social.test(url.hostname.replace(/^www\./, "")) ? "social" : "other",
      }));
    }

    // Links inside the site
    var target = url.pathname;
    if (a.hasAttribute("data-cta") && a.getAttribute("data-cta") === "audit") return track("audit_cta_click", merge(common, { link_url: target }));
    if (a.hasAttribute("data-package")) {
      return track("package_select", merge(common, { package: a.getAttribute("data-package") }));
    }
    if (a.closest("header.header nav, footer")) return track("nav_click", merge(common, { link_url: target + url.hash }));
    var card = a.closest(".work-row, .project, .post-card, .post-thumb-list li, .service");
    if (card || /^\/(work|blog|services)\/[^/]+/.test(target)) {
      // A card's words are long: send its heading instead.
      var head = (card || a).querySelector("h2, h3");
      if (head) common.cta_text = clean(head.textContent);
      var kind = /^\/work\//.test(target) ? "case_study" : /^\/blog\//.test(target) ? "blog_post" : /^\/services\//.test(target) ? "service" : "page";
      if (kind !== "page" || card) {
        var slug = target.replace(/\/+$/, "").split("/").pop();
        return track("select_content", merge(common, { content_type: kind, item_id: slug, link_url: target }));
      }
    }
    if (a.classList.contains("btn") || a.hasAttribute("data-cta")) return track("cta_click", merge(common, { link_url: target + url.hash }));
  });

  function merge(a, b) {
    var o = {};
    for (var k in a) o[k] = a[k];
    for (var j in b) o[j] = b[j];
    return o;
  }

  // ---- Calendly (the booking calendar on the free audit page) ----
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
    var ev = e.data.event;
    if (ev === "calendly.event_type_viewed" && !current().calendly) {
      current().calendly = true;
      track("calendly_view", { method: "calendly" });
    }
    if (ev === "calendly.date_and_time_selected") track("booking_time_selected", { method: "calendly" });
    // A finished booking is the main lead.
    if (ev === "calendly.event_scheduled") track("generate_lead", { method: "calendly", lead_source: "calendly_booking" });
  });

  // ---- Before / after slider on case studies (first use on each page) ----
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains("ba-range")) return;
    if (current().slider) return;
    current().slider = true;
    track("before_after_use", {});
  });

  // ---- Copying text (e.g. the email address). Only the kind of text is sent. ----
  document.addEventListener("copy", function () {
    var s = String(window.getSelection ? window.getSelection() : "").trim();
    if (!s) return;
    var kind = /^[^\s@]+@[^\s@]+$/.test(s) ? "email" : /^\+?[\d\s()-]{8,}$/.test(s) ? "phone" : s.length > 120 ? "long_text" : "text";
    track("text_copy", { copy_type: kind });
  });

  // ---- Scroll depth, engaged time and reading, per page ----
  // Reset each time the address changes (links inside the site don't reload the page).
  var marks = [25, 50, 75, 90];
  var timeMarks = [30, 60, 120, 300];
  var state = null;
  function fresh() {
    state = { path: location.pathname, scroll: {}, time: {}, seconds: 0, endSeen: false, read: false, calendly: false };
  }
  function current() {
    if (!state || state.path !== location.pathname) fresh();
    return state;
  }
  fresh();

  function checkRead(s) {
    if (s.read || !s.endSeen || s.seconds < 30) return;
    var type = pageInfo().type;
    if (type !== "blog_post" && type !== "case_study") return;
    s.read = true;
    track(type === "blog_post" ? "article_read" : "case_study_read", { engaged_seconds: s.seconds });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var s = current();
      var doc = document.documentElement;
      var full = doc.scrollHeight;
      var view = window.innerHeight;
      if (full > view * 1.3) {
        var pct = ((window.scrollY + view) / full) * 100;
        for (var i = 0; i < marks.length; i++) {
          var m = marks[i];
          if (pct >= m && !s.scroll[m]) {
            s.scroll[m] = true;
            track("scroll_depth", { percent_scrolled: m });
          }
        }
      }
      // The end of the post or case study came into view
      var body = document.querySelector("article.post, article.case");
      if (body && !s.endSeen && body.getBoundingClientRect().bottom <= view + 40) {
        s.endSeen = true;
        checkRead(s);
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // Counts only seconds while the tab is in front and the visitor did something in the last 30 s.
  var lastActive = Date.now();
  ["pointerdown", "keydown", "scroll", "pointermove", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true });
  });
  setInterval(function () {
    if (document.visibilityState !== "visible" || Date.now() - lastActive > 30000) return;
    var s = current();
    s.seconds += 1;
    for (var i = 0; i < timeMarks.length; i++) {
      var m = timeMarks[i];
      if (s.seconds >= m && !s.time[m]) {
        s.time[m] = true;
        track("engaged_time", { engaged_seconds: m });
      }
    }
    checkRead(s);
  }, 1000);

  // ---- Script errors on the page (at most 3 per page, message only) ----
  var errors = 0;
  window.addEventListener("error", function (e) {
    if (errors >= 3 || !e || !e.message) return;
    errors += 1;
    track("exception", { description: clean(e.message, 100), fatal: false });
  });
})();
