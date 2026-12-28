"use client";

import { useEffect } from "react";

// Small touches on the home page hero, run each time the home page is shown (also after
// an in-site link, which public/fx.js would miss):
// - the "loaded in" chip, measured by the browser itself
// - on a desktop with a mouse: the photo, icons and glow follow the pointer a little.
// Phones, touch screens and "Reduce motion" get the still picture.
export default function HeroFx() {
  useEffect(() => {
    const out = document.querySelector<HTMLElement>("[data-loadtime]");
    if (out) {
      const show = () => {
        const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
        const ms = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : performance.now();
        out.textContent = `${(ms / 1000).toFixed(2)} s`;
      };
      if (document.readyState === "complete") show();
      else window.addEventListener("load", show, { once: true });
    }

    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    const ok = window.matchMedia("(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    let gx = 0;
    let gy = 0;
    const paint = () => {
      raf = 0;
      hero.style.setProperty("--px", x.toFixed(3));
      hero.style.setProperty("--py", y.toFixed(3));
      hero.style.setProperty("--gx", `${gx.toFixed(0)}px`);
      hero.style.setProperty("--gy", `${gy.toFixed(0)}px`);
      hero.setAttribute("data-pointer", "");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      gx = e.clientX - r.left;
      gy = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      hero.removeAttribute("data-pointer");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
