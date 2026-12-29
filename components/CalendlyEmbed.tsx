"use client";

import { useEffect, useRef, useState } from "react";
import { sendEvent } from "@/components/TrackEvent";

// The Calendly booking calendar on the free audit page.
// It used to be started by public/fx.js, which runs only once, on the first page of a
// visit: after moving to the audit page with an in-site link the box stayed empty.
// Now the page itself starts it every time it is shown, so a direct visit, a link from
// another page, Back and Forward all get one calendar.
// Calendly's script still loads only when the calendar is about to scroll into view, and
// only once per visit. If it is blocked or slow, the "Open the booking calendar" link
// stays and the box shrinks to fit it.

type CalendlyApi = { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };
type State = "idle" | "loading" | "ready" | "failed";

const SRC = "https://assets.calendly.com/assets/external/widget.js";
let scriptPromise: Promise<CalendlyApi> | null = null;

function loadScript(): Promise<CalendlyApi> {
  const w = window as Window & { Calendly?: CalendlyApi };
  if (w.Calendly?.initInlineWidget) return Promise.resolve(w.Calendly);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<CalendlyApi>((resolve, reject) => {
    const done = () => (w.Calendly?.initInlineWidget ? resolve(w.Calendly) : reject(new Error("no Calendly")));
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (s) {
      s.addEventListener("load", done, { once: true });
      s.addEventListener("error", () => reject(new Error("blocked")), { once: true });
      return;
    }
    s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = done;
    s.onerror = () => reject(new Error("blocked"));
    document.head.appendChild(s);
  }).catch((err) => {
    scriptPromise = null; // let a later visit to the page try again
    throw err;
  });
  return scriptPromise;
}

/** Calendly colours that match the site's light or dark theme. */
function themed(url: string) {
  const dark = document.documentElement.dataset.theme === "dark";
  const colours = dark
    ? "background_color=0c1428&text_color=eef3ff&primary_color=5ce1ff"
    : "background_color=ffffff&text_color=0a1020&primary_color=0057ff";
  return `${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1&${colours}`;
}

export default function CalendlyEmbed({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  // Analytics: the calendar couldn't load (blocked or slow), so the visitor only sees the link.
  useEffect(() => {
    if (state === "failed") sendEvent("calendly_load_failed", { method: "calendly" });
  }, [state]);

  useEffect(() => {
    const el = box.current;
    const target = slot.current;
    if (!el || !target) return;
    let cancelled = false;
    let timer = 0;
    let watch: MutationObserver | undefined;

    const start = () => {
      if (cancelled) return;
      setState("loading");
      loadScript()
        .then((api) => {
          if (cancelled) return;
          target.replaceChildren(); // never two calendars in one box
          // "Ready" means Calendly's own frame is in the box and has loaded.
          watch = new MutationObserver(() => {
            const frame = target.querySelector("iframe");
            if (!frame) return;
            watch?.disconnect();
            frame.addEventListener("load", () => !cancelled && setState("ready"), { once: true });
          });
          watch.observe(target, { childList: true, subtree: true });
          api.initInlineWidget({ url: themed(url), parentElement: target });
          timer = window.setTimeout(() => {
            if (!cancelled && !target.querySelector("iframe")) setState("failed");
          }, 10000);
        })
        .catch(() => !cancelled && setState("failed"));
    };

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            start();
          }
        },
        { rootMargin: "600px 0px" },
      );
      io.observe(el);
    } else start();

    return () => {
      cancelled = true;
      io?.disconnect();
      watch?.disconnect();
      window.clearTimeout(timer);
      target.replaceChildren();
    };
  }, [url]);

  return (
    <div className={`calendly-box is-${state}`} ref={box} data-calendly-state={state}>
      <div className="calendly-slot" ref={slot} />
      <p className="calendly-fallback">
        {state === "loading" && <span className="calendly-wait">Loading the calendar…</span>}
        {state === "failed" && <span className="calendly-wait">The calendar didn&apos;t load here.</span>}
        <a className="btn" href={url} target="_blank" rel="noopener noreferrer">
          Open the booking calendar
        </a>
        <span className="calendly-note">20-minute call, no obligation</span>
      </p>
    </div>
  );
}
