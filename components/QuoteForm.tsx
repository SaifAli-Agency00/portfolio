"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { auditPath, site, speedPackages } from "@/content/site";
import { sendEvent } from "@/components/TrackEvent";

// "Prefer a written quote?" A short form for people who don't want to book a call.
// The site has no server, so "Send request" posts the answers to my Google Form
// ("Portfolio: written quote requests", in my Google Drive, linked to a Google Sheet, with
// an email to me for each new response). Email and WhatsApp stay as other ways to send it.
// Analytics: quote_start (first field used), quote_preview (request checked),
// quote_send (any send button), and generate_lead (method quote_form) when the Google Form
// accepts the request. Email and WhatsApp only open an app, so they are not counted as leads.
// The form's address is allowed in vercel.json (connect-src https://docs.google.com).

type Step = "form" | "check" | "sent";
type Method = "form" | "email" | "whatsapp";

// The Google Form's response address and the entry number of each question.
// If a question is added or renamed in the form, check these numbers again.
const GOOGLE_FORM = "https://docs.google.com/forms/d/e/1FAIpQLScToSNEOCRYktWfCZ1NO2SqN-A_1Bp2AncGqNCVCnxx0Pp5pA/formResponse";
const ENTRY = { page: "entry.1452398645", email: "entry.1565088828", package: "entry.1019478199", slow: "entry.597826106" };

const NOT_SURE = "not-sure";
const packageOptions = [
  ...speedPackages.map((p) => ({ id: p.id, label: `${p.name}: ${p.scope.toLowerCase()} (${p.price})` })),
  { id: NOT_SURE, label: "Not sure yet, please recommend one" },
];

function track(name: string, params: Record<string, string> = {}) {
  sendEvent(name, { form_name: "written_quote", ...params });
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
  const [method, setMethod] = useState<Method>("form");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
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

  const formRef = useRef<HTMLFormElement>(null);

  // Checks the fields and returns the cleaned page address, or "" when something is missing.
  function checkFields(f: HTMLFormElement) {
    // The form has noValidate so "example.com" is accepted: add https:// first, then let
    // the browser check every field and show its own messages.
    const urlInput = f.elements.namedItem("page") as HTMLInputElement;
    if (urlInput.value && !/^https?:\/\//i.test(urlInput.value.trim())) urlInput.value = cleanUrl(urlInput.value);
    setUrl(urlInput.value);
    if (!f.reportValidity()) return "";
    // quote_preview keeps its name for GA4: it now means "the fields passed the check".
    track("quote_preview", { package: pkg });
    return cleanUrl(urlInput.value);
  }

  // One press sends the request. The old "Check your request" screen now shows only if
  // sending fails, with email and WhatsApp as other ways to send it.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const page = checkFields(e.currentTarget);
    if (page) sendForm(page);
  }

  function sendOther(how: "email" | "whatsapp") {
    const f = formRef.current;
    if (!f) return;
    const page = checkFields(f);
    if (page) send(how, page);
  }

  async function sendForm(page = pageUrl) {
    if (sending) return;
    setSending(true);
    setFailed(false);
    const body = new URLSearchParams({
      [ENTRY.page]: page,
      [ENTRY.email]: email.trim(),
      [ENTRY.package]: pkgLabel,
      [ENTRY.slow]: slow.trim(),
    });
    try {
      // Google Forms doesn't let another site read its answer, so the request is sent as a
      // beacon (queued by the browser, no answer to wait for). Waiting on a fetch's answer
      // could hang for a long time even though the response had already arrived in the sheet.
      const queued = typeof navigator.sendBeacon === "function" && navigator.sendBeacon(GOOGLE_FORM, body);
      if (!queued) await fetch(GOOGLE_FORM, { method: "POST", mode: "no-cors", keepalive: true, body });
      setMethod("form");
      track("quote_send", { method: "form", package: pkg });
      track("generate_lead", { method: "quote_form", package: pkg, page_path: location.pathname });
      setStep("sent");
    } catch {
      setFailed(true);
      setStep("check");
    } finally {
      setSending(false);
    }
  }

  function send(how: "email" | "whatsapp", page = pageUrl) {
    const req = request.replace(`Page: ${pageUrl}`, `Page: ${page}`);
    setMethod(how);
    track("quote_send", { method: how, package: pkg });
    if (how === "email") {
      const subject = `Written quote request: ${page.replace(/^https?:\/\//i, "")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Hi Saif,\n\nPlease send me a written quote.\n\n${req}\n`,
      )}`;
    } else {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Saif, please send me a written quote.\n\n${req}`)}`, "_blank", "noopener");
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
        <p className="quote-hint">
          Send request delivers it straight to me through Google Forms. You can send it from your own email or WhatsApp
          instead.
        </p>
        {failed && (
          <p className="quote-hint" role="alert">
            That didn&apos;t go through. Check your connection and try again, or send it by email.
          </p>
        )}
        <div className="actions">
          <button type="button" className="btn" onClick={() => sendForm()} disabled={sending}>
            {sending ? "Sending..." : "Send request"}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => send("email")}>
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
          {method === "form"
            ? `Your request is with me. I will review the page and reply to ${email.trim()} with the recommended scope and price.`
            : `${method === "email" ? "If your email app opened, press Send there." : "Press Send in WhatsApp."} Once it reaches me, I will review the page and reply with the recommended scope and price.`}
        </p>
        <p>
          You can also <Link href={`${auditPath}#book`}>book a free 20-minute call</Link>.
        </p>
        <p className="quote-hint">
          {method === "form" ? "No reply in two working days?" : "Nothing opened?"} Email the same details to <a href={`mailto:${site.email}`}>{site.email}</a>, or{" "}
          <button type="button" className="quote-edit" onClick={() => setStep("check")}>
            go back and try again
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="quote-box quote-form" ref={formRef} onSubmit={submit} onFocus={start} noValidate>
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
        <button type="submit" className="btn" disabled={sending}>
          {sending ? "Sending..." : "Send my request"}
        </button>
      </div>
      <p className="quote-hint">
        It comes straight to me. Prefer your own app?{" "}
        <button type="button" className="quote-edit" onClick={() => sendOther("email")}>
          Send by email
        </button>
        {/^\d{10,15}$/.test(site.whatsapp) && (
          <>
            {" or "}
            <button type="button" className="quote-edit" onClick={() => sendOther("whatsapp")}>
              WhatsApp
            </button>
          </>
        )}
        .
      </p>
    </form>
  );
}
