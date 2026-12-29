"use client";

import { useEffect } from "react";

type Params = Record<string, string | number | boolean>;

/** Sends one GA4 event through public/track.js (adds page_type and content_id). */
export function sendEvent(name: string, params: Params = {}) {
  let tries = 0;
  const go = () => {
    const w = window as unknown as { siteTrack?: (n: string, p: Params) => void; gtag?: (...a: unknown[]) => void };
    if (typeof w.siteTrack === "function") return w.siteTrack(name, params);
    // track.js loads with defer; wait a moment for it before sending the plain event.
    if (tries++ < 12) return void window.setTimeout(go, 250);
    if (typeof w.gtag === "function") w.gtag("event", name, params);
  };
  go();
}

/** Sends one event when the page that holds it is shown (e.g. the 404 page). */
export default function TrackEvent({ name, params }: { name: string; params?: Params }) {
  useEffect(() => {
    sendEvent(name, { ...(params ?? {}), page_referrer: document.referrer || "(direct)" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);
  return null;
}
