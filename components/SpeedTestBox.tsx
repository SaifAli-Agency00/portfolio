"use client";

import { useId, useState } from "react";
import { perfpilotUrl } from "@/content/site";
import { sendEvent } from "@/components/TrackEvent";

// "How fast is your website?" on the home page: a visitor types their address and PerfPilot,
// my free speed test, opens in a new tab and starts the test on that page at once
// (perfpilot-tool.vercel.app/audit?url=...&strategy=..., the same link PerfPilot's own form uses).
// Analytics: speed_test_click with cta_location "speed_test_box" and the device picked.
// Only the test's host name goes to GA4, never the full address the visitor typed.
// Same check as PerfPilot's normaliseUrl, so the visitor sees the problem here, not there.

type Device = "mobile" | "desktop";

function toUrl(input: string): string | null {
  const v = input.trim();
  if (!v) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (u.username || u.password) return null;
    const host = u.hostname.toLowerCase();
    if (!host.includes(".") || host.startsWith("[") || /^(localhost|127\.|10\.|192\.168\.)/.test(host)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export default function SpeedTestBox() {
  const [value, setValue] = useState("");
  const [device, setDevice] = useState<Device>("mobile");
  const [error, setError] = useState(false);
  const id = useId();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const url = toUrl(value);
    if (!url) {
      setError(true);
      return;
    }
    setError(false);
    const href = `${perfpilotUrl("speed_test_box", "/audit")}&strategy=${device}&url=${encodeURIComponent(url)}`;
    sendEvent("speed_test_click", {
      cta_location: "speed_test_box",
      cta_text: "Test my website",
      link_url: "https://perfpilot-tool.vercel.app/audit",
      link_domain: "perfpilot-tool.vercel.app",
      device,
    });
    // A new tab keeps the portfolio open. If the browser blocks it, open the test here.
    // ("noopener" as a window feature makes open() return null even when it works, so the
    // link to this page is cut by hand instead.)
    const tab = window.open(href, "_blank");
    if (!tab) {
      window.location.href = href;
      return;
    }
    try {
      tab.opener = null;
    } catch {}
  }

  return (
    <form className="speed-box-form" onSubmit={submit} noValidate>
      <label htmlFor={`${id}-url`}>Your website address</label>
      <div className="speed-box-row">
        <input
          id={`${id}-url`}
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="yourwebsite.com"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(false);
          }}
          aria-invalid={error}
          aria-describedby={error ? `${id}-err` : `${id}-hint`}
        />
        <fieldset className="speed-box-device">
          <legend>Test on</legend>
          {(["mobile", "desktop"] as const).map((d) => (
            <label key={d} className={device === d ? "is-on" : undefined}>
              <input type="radio" name={`${id}-device`} value={d} checked={device === d} onChange={() => setDevice(d)} />
              {d === "mobile" ? "Phone" : "Desktop"}
            </label>
          ))}
        </fieldset>
        <button className="btn" type="submit">
          Test my website
        </button>
      </div>
      {error ? (
        <p className="speed-box-error" id={`${id}-err`} role="alert">
          Enter a public website address, like example.com or https://example.com/pricing.
        </p>
      ) : (
        <p className="speed-box-hint" id={`${id}-hint`}>
          Opens PerfPilot in a new tab. Free, no sign-up, and most pages take 15 to 40 seconds.
        </p>
      )}
    </form>
  );
}
