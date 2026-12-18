// Small enhancements, no framework. The page works without this file.
(function () {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // The hero shows how long this page took to load, measured by the browser itself.
  function showLoadTime() {
    var out = document.querySelector("[data-loadtime]");
    if (!out) return;
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var ms = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : performance.now();
    out.textContent = (ms / 1000).toFixed(2) + " s";
  }
  if (document.readyState === "complete") setTimeout(showLoadTime, 0);
  else window.addEventListener("load", function () { setTimeout(showLoadTime, 0); });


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
    else if (a.hasAttribute("data-cta")) track("audit_cta_click", { cta_location: where, page_path: location.pathname });
  });
  // A booking finished inside the embedded Calendly calendar counts as a lead.
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
    if (e.data.event === "calendly.event_scheduled") track("generate_lead", { method: "calendly", page_path: location.pathname });
    if (e.data.event === "calendly.date_and_time_selected") track("booking_time_selected", { method: "calendly" });
  });

  // The free audit page loads Calendly only when the calendar is about to come into view,
  // so it never slows down the first load.
  function loadCalendly(box) {
    if (box.getAttribute("data-loaded")) return;
    box.setAttribute("data-loaded", "1");
    var widget = document.createElement("div");
    widget.className = "calendly-inline-widget";
    widget.setAttribute("data-url", box.getAttribute("data-calendly"));
    box.appendChild(widget);
    var s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    s.onload = function () { box.classList.add("is-ready"); };
    document.body.appendChild(s);
  }

  ready(function () {
    var box = document.querySelector("[data-calendly]");
    if (box) {
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); loadCalendly(box); }
        }, { rootMargin: "600px 0px" });
        io.observe(box);
      } else loadCalendly(box);
    }

    // Work index: the frame beside the list shows the row you point at or focus.
    var rows = document.querySelectorAll(".work-row[data-index]");
    var panes = document.querySelectorAll("[data-preview]");
    function setCurrent(i) {
      rows.forEach(function (r) { r.classList.toggle("is-current", r.getAttribute("data-index") === i); });
      panes.forEach(function (p) { p.hidden = p.getAttribute("data-preview") !== i; });
    }
    rows.forEach(function (r) {
      var i = r.getAttribute("data-index");
      r.addEventListener("mouseenter", function () { setCurrent(i); });
      r.addEventListener("focus", function () { setCurrent(i); });
    });
  });
})();
