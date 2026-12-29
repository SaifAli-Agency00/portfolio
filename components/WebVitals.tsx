"use client";

import { useReportWebVitals } from "next/web-vitals";
import { sendEvent } from "@/components/TrackEvent";

// Real visitors' Core Web Vitals (LCP, INP, CLS, plus FCP and TTFB), one GA4 event each,
// so the site's real speed can be watched in GA4 next to the lab PageSpeed score.
// metric_value is in milliseconds; CLS is multiplied by 1000 (0.05 is sent as 50).
export default function WebVitals() {
  useReportWebVitals((m) => {
    sendEvent("web_vitals", {
      metric_name: m.name,
      metric_value: Math.round(m.name === "CLS" ? m.value * 1000 : m.value),
      metric_rating: m.rating ?? "",
    });
  });
  return null;
}
