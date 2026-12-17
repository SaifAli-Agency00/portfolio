/* Site motion and the hero mini game. Plain JS, no dependencies, about 4 KB. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    /* Reveal on scroll */
    var items = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
      );
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("is-in"); });
    }

    /* XP bar: fills as you scroll */
    var bar = document.querySelector(".scrollbar");
    var ticking = false;
    function updateBar() {
      var max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
    }
    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* Work index: show the preview of the row you point at */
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

    if (fine && !reduce) {
      /* Cursor spotlight and glowing card edges, one rAF per frame */
      var spot = document.querySelector(".spotlight");
      var px = 0, py = 0, pending = false, lastTarget = null;
      document.addEventListener("pointermove", function (e) {
        px = e.clientX; py = e.clientY; lastTarget = e.target;
        if (!pending) {
          pending = true;
          requestAnimationFrame(function () {
            pending = false;
            if (spot) {
              spot.style.opacity = "1";
              spot.style.transform = "translate(" + (px - 300) + "px," + (py - 300) + "px)";
            }
            var card = lastTarget && lastTarget.closest ? lastTarget.closest(".glow") : null;
            if (card) {
              var r = card.getBoundingClientRect();
              card.style.setProperty("--mx", px - r.left + "px");
              card.style.setProperty("--my", py - r.top + "px");
            }
          });
        }
      }, { passive: true });

      /* 3D tilt */
      document.querySelectorAll("[data-tilt]").forEach(function (el) {
        var raf = 0;
        el.addEventListener("pointermove", function (e) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(function () {
            var r = el.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - 0.5;
            var y = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = "perspective(900px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" + (x * 9).toFixed(2) + "deg)";
          });
        });
        el.addEventListener("pointerleave", function () {
          cancelAnimationFrame(raf);
          el.style.transform = "";
        });
      });
    }

    /* Hero console: tracked clicks plus the bug hunt */
    var page = document.querySelector("[data-game]");
    if (!page) return;
    var list = document.querySelector("[data-log]");
    var cursor = page.querySelector(".mock-cursor");
    var layer = page.querySelector("[data-bugs]");
    var scoreEl = document.querySelector("[data-score]");
    var score = 0;
    var actions = [
      ["form", "generate_lead", 'form: "Contact"'],
      ["whatsapp", "contact_whatsapp", 'link: "wa.me"'],
      ["call", "contact_call", 'link: "tel"'],
      ["email", "contact_email", 'link: "mailto"']
    ];

    function log(event, detail, ok, cls) {
      if (!list) return;
      var li = document.createElement("li");
      if (cls) li.className = cls;
      ["push", event, detail, ok].forEach(function (t, k) {
        var s = document.createElement("span");
        s.className = ["log-push", "log-event", "log-detail", "log-ok"][k];
        s.textContent = t;
        li.appendChild(s);
      });
      list.appendChild(li);
      while (list.children.length > 4) list.removeChild(list.firstChild);
    }

    if (reduce) {
      actions.forEach(function (a) { log(a[1], a[2], "GA4 tag fired"); });
      return;
    }

    var step = 0;
    function move() {
      var a = actions[step % actions.length];
      var el = page.querySelector('[data-act="' + a[0] + '"]');
      if (el && cursor) {
        var b = page.getBoundingClientRect();
        var r = el.getBoundingClientRect();
        cursor.style.transform = "translate(" + (r.left - b.left + r.width * 0.6) + "px," + (r.top - b.top + r.height * 0.55) + "px)";
      }
      setTimeout(function () {
        if (el) {
          el.classList.add("is-hit");
          setTimeout(function () { el.classList.remove("is-hit"); }, 650);
        }
        log(a[1], a[2], "GA4 tag fired");
      }, 700);
      step++;
    }
    setTimeout(move, 1500);
    setInterval(move, 2400);

    var bugSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13.5" rx="5.2" ry="6.5"/>' +
      '<circle cx="12" cy="6.2" r="3"/><path d="M6.8 10 3 8M6.6 14H2.5M7 18l-3.2 2.4M17.2 10 21 8M17.4 14h4.1M17 18l3.2 2.4M10.4 3.6 9 1.6M13.6 3.6 15 1.6"/></svg>';
    var bugCount = 0;
    function spawn() {
      if (!layer || document.hidden || layer.children.length >= 2) return;
      var bug = document.createElement("button");
      bug.type = "button";
      bug.className = "bug";
      bug.tabIndex = -1;
      bug.setAttribute("aria-label", "Fix this bug");
      bug.innerHTML = bugSvg;
      bug.style.left = 8 + Math.random() * 78 + "%";
      bug.style.top = 12 + Math.random() * 66 + "%";
      bug.style.setProperty("--turn", Math.round(Math.random() * 360) + "deg");
      var gone = setTimeout(function () {
        bug.classList.add("is-gone");
        setTimeout(function () { bug.remove(); }, 400);
      }, 4200);
      bug.addEventListener("click", function () {
        if (bug.classList.contains("is-fixed")) return;
        clearTimeout(gone);
        bug.classList.add("is-fixed");
        score++;
        bugCount++;
        if (scoreEl) {
          scoreEl.textContent = score;
          scoreEl.parentNode.classList.remove("is-bump");
          void scoreEl.parentNode.offsetWidth;
          scoreEl.parentNode.classList.add("is-bump");
        }
        var plus = document.createElement("span");
        plus.className = "plus";
        plus.textContent = "+1";
        plus.style.left = bug.style.left;
        plus.style.top = bug.style.top;
        layer.appendChild(plus);
        setTimeout(function () { plus.remove(); }, 900);
        log("bug_fixed", "id: #" + bugCount, "fixed", "is-bug");
        setTimeout(function () { bug.remove(); }, 450);
      });
      layer.appendChild(bug);
    }
    setTimeout(spawn, 2200);
    setInterval(spawn, 2600);
  });
})();
