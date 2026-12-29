// Small enhancements, no framework. The page works without this file.
(function () {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // Phone and tablet menu: the button opens the links under the header bar.
  function setMenu(header, open) {
    var btn = header.querySelector("[data-menu-toggle]");
    if (open) header.setAttribute("data-menu-open", "");
    else header.removeAttribute("data-menu-open");
    if (btn) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  }
  document.addEventListener("click", function (e) {
    var header = document.querySelector(".header");
    if (!header) return;
    var btn = e.target.closest && e.target.closest("[data-menu-toggle]");
    if (btn) {
      setMenu(header, !header.hasAttribute("data-menu-open"));
      return;
    }
    // A tap on a link in the menu, or anywhere outside it, closes it
    if (header.hasAttribute("data-menu-open") && (!header.contains(e.target) || (e.target.closest && e.target.closest("nav a")))) setMenu(header, false);
  });
  document.addEventListener("keydown", function (e) {
    var header = document.querySelector(".header");
    if (e.key === "Escape" && header && header.hasAttribute("data-menu-open")) {
      setMenu(header, false);
      var btn = header.querySelector("[data-menu-toggle]");
      if (btn) btn.focus();
    }
  });

  // ---- Lead tracking (GA4). Does nothing until GA4 is set up in content/site.ts. ----
  function track(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : a.closest(".hero") ? "hero" : a.closest("article") ? "article" : "page";
    if (href.indexOf("calendly.com") > -1) track("book_call_click", { link_url: href, cta_location: where });
    else if (href.indexOf("mailto:") === 0) track("email_click", { cta_location: where });
    else if (href.indexOf("wa.me/") > -1) track("contact_whatsapp", { cta_location: a.classList.contains("wa-float") ? "float" : where });
    else if (href.indexOf("perfpilot-tool.vercel.app") > -1) track("speed_test_click", { cta_location: where, page_path: location.pathname });
    else if (a.hasAttribute("data-cta")) track("audit_cta_click", { cta_location: where, page_path: location.pathname });
  });
  // A booking finished inside the embedded Calendly calendar counts as a lead.
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
    if (e.data.event === "calendly.event_scheduled") track("generate_lead", { method: "calendly", page_path: location.pathname });
    if (e.data.event === "calendly.date_and_time_selected") track("booking_time_selected", { method: "calendly" });
  });

  ready(function () {
    // Light / dark switch in the header. The first choice comes from the small script in
    // the page head (saved choice, else the system setting); this button flips and saves it.
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-theme-toggle]");
      if (!btn) return;
      var root = document.documentElement;
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      root.style.colorScheme = next;
      try { localStorage.setItem("theme", next); } catch (err) {}
      track("theme_switch", { theme: next });
    });

    // Cards tilt a little towards the pointer (mouse only, and not with "Reduce motion").
    // One listener on the page, so cards on pages reached by in-site links tilt too.
    var fine = window.matchMedia("(pointer: fine)");
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    var current = null;
    var frame = 0;
    function untilt(card) {
      ["--rx", "--ry", "--mx", "--my"].forEach(function (k) { card.style.removeProperty(k); });
      card.removeAttribute("data-tilt");
    }
    document.addEventListener("pointermove", function (e) {
      if (!fine.matches || still.matches || e.pointerType !== "mouse") return;
      var card = e.target.closest && e.target.closest(".work-row, .project, .service, .mockup");
      if (current && current !== card) untilt(current);
      current = card;
      if (!card || frame) return;
      var x0 = e.clientX, y0 = e.clientY;
      frame = requestAnimationFrame(function () {
        frame = 0;
        if (!current) return;
        var r = current.getBoundingClientRect();
        var x = (x0 - r.left) / r.width - 0.5;
        var y = (y0 - r.top) / r.height - 0.5;
        current.setAttribute("data-tilt", "");
        current.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
        current.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
        current.style.setProperty("--mx", ((x + 0.5) * 100).toFixed(1) + "%");
        current.style.setProperty("--my", ((y + 0.5) * 100).toFixed(1) + "%");
      });
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (current) { untilt(current); current = null; } });
  });
})();
