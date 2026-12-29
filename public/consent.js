// Cookie banner and Google Consent Mode v2. No outside script and no account: it only
// calls the gtag() set up in components/Analytics.tsx.
//
// The banner shows until the visitor presses Accept or Reject. The answer is kept in
// localStorage (cookie_consent) for 12 months, then the banner asks again.
// Any element with data-consent-open (the footer's "Cookie settings") opens it again.
// The choice is sent to GA4 as the event cookie_consent (consent_choice: granted / denied).
(function () {
  var KEY = "cookie_consent";
  var YEAR = 31536e6;
  var box = null;

  function saved() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && (v.c === "granted" || v.c === "denied") && Date.now() - v.t < YEAR) return v.c;
    } catch (err) {}
    return null;
  }

  function choose(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (err) {}
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: c, ad_storage: c, ad_user_data: c, ad_personalization: c });
    }
    if (typeof window.siteTrack === "function") window.siteTrack("cookie_consent", { consent_choice: c });
    close();
  }

  function close() {
    if (!box) return;
    var b = box;
    box = null;
    b.classList.remove("cc-in");
    setTimeout(function () { b.remove(); }, 200);
  }

  function open() {
    if (box) return;
    box = document.createElement("div");
    box.className = "cc";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Cookie choice");
    box.innerHTML =
      '<p class="cc-text">I use Google Analytics cookies to count visits and see which pages help. ' +
      '<a href="/privacy/">Privacy note</a></p>' +
      '<div class="cc-actions">' +
      '<button type="button" class="cc-btn" data-cc="denied">Reject</button>' +
      '<button type="button" class="cc-btn cc-btn-main" data-cc="granted">Accept</button>' +
      "</div>";
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cc]");
      if (b) choose(b.getAttribute("data-cc"));
    });
    document.body.appendChild(box);
    requestAnimationFrame(function () { if (box) box.classList.add("cc-in"); });
  }

  window.siteConsent = { open: open, get: saved };

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-consent-open]");
    if (t) { e.preventDefault(); open(); var first = box && box.querySelector("button"); if (first) first.focus(); }
  });

  // Shown after the page has finished loading, so it never competes with the first paint.
  if (saved()) return;
  function later() { setTimeout(open, 700); }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
})();
