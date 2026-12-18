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

  ready(function () {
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
