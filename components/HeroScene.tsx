"use client";

import { useEffect, useRef } from "react";

// The 3D speed ring behind the photo in the hero.
// It is decoration only, so it never delays the page: it waits for the page to finish
// loading and for the browser to be idle, and it only runs on a large screen with a real
// graphics card. Phones, the PageSpeed test (which has no graphics card), "Save data"
// and "Reduce motion" all keep the CSS ring instead. Three.js lives in its own file,
// downloaded only when the ring runs.
export default function HeroScene() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const canRun = () => {
      if (!window.matchMedia("(min-width: 961px) and (pointer: fine)").matches) return false;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
      if (nav.connection?.saveData) return false;
      if ((nav.hardwareConcurrency || 2) < 4) return false;
      if (nav.deviceMemory && nav.deviceMemory < 4) return false;
      // Skip software rendering (headless test browsers, machines without a GPU).
      try {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl2") || c.getContext("webgl");
        if (!gl) return false;
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return false;
      } catch {
        return false;
      }
      return true;
    };

    const start = () => {
      if (cancelled || !canRun()) return;
      import("@/lib/heroScene").then(({ mountHeroScene }) => {
        if (cancelled) return;
        stop = mountHeroScene(el);
        if (stop) el.closest(".stage")?.classList.add("is-3d");
      });
    };

    const later = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 3000 });
      else setTimeout(start, 1200);
    };

    if (document.readyState === "complete") setTimeout(later, 600);
    else window.addEventListener("load", () => setTimeout(later, 600), { once: true });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return <div className="stage-canvas" ref={box} aria-hidden="true" />;
}
