"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { auditPath, site, speedPackages } from "@/content/site";

// "Prefer a written quote?" A short form for people who don't want to book a call.
// The site has no server, so nothing is stored here: after a quick check of the request,
// the visitor sends it to me from their own email app or WhatsApp, filled in for them.
// Analytics: quote_start (first field used), quote_preview (request checked),
// quote_send (email or WhatsApp opened). None of these is a confirmed lead, because the
// page can't see whether the message was actually sent, so none is sent as generate_lead.

type Step = "form" | "check" | "sent";

const NOT_SURE = "not-sure";
const packageOptions = [
  ...speedPackages.map((p) => ({ id: p.id, label: `${p.name}: ${p.scope.toLowerCase()} (${p.price})` })),
  { id: NOT_SURE, label: "Not sure yet, please recommend one" },
];

function track(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", name, { form_name: "written_quote", ...params });
}

function cleanUrl(raw: string) {
  const v = raw.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export default function QuoteForm() {
  const [step, setStep] = useState<Step>("form");
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [pkg, setPkg] = useState(NOT_SURE);
  const [slow, setSlow] = useState("");
  const [method, setMethod] = useState<"email" | "whatsapp">("email");
  const started = useRef(false);
  const headRef = useRef<HTMLHeadingElement>(null);

  // A "Get a written quote" button on a package card picks that package here.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("[data-package]");
      if (!a) return;
      const id = a.getAttribute("data-package") || NOT_SURE;
      if (packageOptions.some((o) => o.id === id)) setPkg(id);
      setStep("form");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Move focus to the new step's heading so screen readers hear the change.
  useEffect(() => {
    if (step !== "form") headRef.current?.focus();
  }, [step]);

  function start() {
    if (started.current) return;
    started.current = true;
    track("quote_start");
  }

  const pkgLabel = packageOptions.find((o) => o.id === pkg)?.label ?? "Not sure yet";
  const pageUrl = cleanUrl(url);
  const request = [
    "Written quote request",
    `Page: ${pageUrl}`,
    `Reply to: ${email.trim()}`,
    `Package: ${pkgLabel}`,
    slow.trim() ? `What feels slow: ${slow.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  function check(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    // The form has noValidate so "example.com" is accepted: add https:// first, then let
    // the browser check every field and show its own messages.
    const urlInput = f.elements.namedItem("page") as HTMLInputElement;
    if (urlInput.value && !/^https?:\/\//i.test(urlInput.value.trim())) urlInput.value = cleanUrl(urlInput.value);
    setUrl(urlInput.value);
    if (!f.reportValidity()) return;
    track("quote_preview", { package: pkg });
    setStep("check");
  }

  function send(how: "email" | "whatsapp") {
    setMethod(how);
    track("quote_send", { method: how, package: pkg });
    if (how === "email") {
      const subject = `Written quote request: ${pageUrl.replace(/^https?:\/\//i, "")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Hi Saif,\n\nPlease send me a written quote.\n\n${request}\n`,
      )}`;
    } else {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Saif, please send me a written quote.\n\n${request}`)}`, "_blank", "noopener");
    }
    setStep("sent");
  }

  if (step === "check") {
    return (
      <div className="quote-box" aria-live="polite">
        <h3 ref={headRef} tabIndex={-1}>Check your request</h3>
        <dl className="quote-check">
          <div>
            <dt>Page</dt>
            <dd>{pageUrl}</dd>
          </div>
          <div>
            <dt>Reply to</dt>
            <dd>{email.trim()}</dd>
          </div>
          <div>
            <dt>Package</dt>
            <dd>{pkgLabel}</dd>
          </div>
          {slow.trim() && (
            <div>
              <dt>What feels slow</dt>
              <dd>{slow.trim()}</dd>
            </div>
          )}
        </dl>
        <p className="quote-hint">Your email app opens with this request filled in. Press Send there to send it to me.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => send("email")}>
            Send by email
          </button>
          {/^\d{10,15}$/.test(site.whatsapp) && (
            <button type="button" className="btn btn-quiet" onClick={() => send("whatsapp")}>
              Send on WhatsApp
            </button>
          )}
          <button type="button" className="quote-edit" onClick={() => setStep("form")}>
            Edit
          </button>
        </div>
      </div>
    );
  }

  if (step === "sent") {
    return (
      <div className="quote-box" aria-live="polite">
        <h3 ref={headRef} tabIndex={-1}>Thanks for your request</h3>
        <p>
          {method === "email"
            ? "If your email app opened, press Send there."
            : "Press Send in WhatsApp."}{" "}
          Once it reaches me, I will review the page and reply with the recommended scope and price.
        </p>
        <p>
          You can also <Link href={`${auditPath}#book`}>book a free 20-minute call</Link>.
        </p>
        <p className="quote-hint">
          Nothing opened? Email the same details to <a href={`mailto:${site.email}`}>{site.email}</a>, or{" "}
          <button type="button" className="quote-edit" onClick={() => setStep("check")}>
            go back and try again
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="quote-box quote-form" onSubmit={check} onFocus={start} noValidate>
      <div className="field">
        <label htmlFor="q-page">Page to speed up</label>
        <input
          id="q-page"
          name="page"
          type="url"
          inputMode="url"
          required
          placeholder="https://example.com/"
          autoComplete="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onBlur={(e) => setUrl(cleanUrl(e.target.value))}
        />
        <small>The public address of the page. I never need a password for this.</small>
      </div>
      <div className="field">
        <label htmlFor="q-email">Email for my reply</label>
        <input
          id="q-email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="q-package">Package</label>
        <select id="q-package" name="package" required value={pkg} onChange={(e) => setPkg(e.target.value)}>
          {packageOptions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-slow">
          What feels slow? <span>Optional</span>
        </label>
        <textarea
          id="q-slow"
          name="slow"
          rows={3}
          maxLength={600}
          placeholder="For example: the home page takes ages to show on my phone."
          value={slow}
          onChange={(e) => setSlow(e.target.value)}
        />
      </div>
      <div className="actions">
        <button type="submit" className="btn">
          Check my request
        </button>
      </div>
    </form>
  );
}
