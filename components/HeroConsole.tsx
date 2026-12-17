"use client";

import { useEffect, useRef, useState } from "react";

// A small animated website mock: a cursor clicks the contact actions,
// and the tracking events they fire appear in a console below it.
const actions = [
  { id: "form", event: "generate_lead", detail: 'form: "Contact"' },
  { id: "whatsapp", event: "contact_whatsapp", detail: 'link: "wa.me"' },
  { id: "call", event: "contact_call", detail: 'link: "tel"' },
  { id: "email", event: "contact_email", detail: 'link: "mailto"' },
] as const;

type Log = { key: number; event: string; detail: string };

export default function HeroConsole() {
  const [active, setActive] = useState<number>(-1);
  const [logs, setLogs] = useState<Log[]>([]);
  const [cursor, setCursor] = useState({ x: 70, y: 40 });
  const mock = useRef<HTMLDivElement>(null);
  const targets = useRef<Record<string, HTMLElement | null>>({});
  const count = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLogs(actions.map((a, i) => ({ key: i, event: a.event, detail: a.detail })));
      return;
    }
    let step = 0;
    let fire: number | undefined;
    const move = () => {
      const i = step % actions.length;
      const el = targets.current[actions[i].id];
      const box = mock.current;
      if (el && box) {
        const b = box.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        setCursor({ x: r.left - b.left + r.width * 0.6, y: r.top - b.top + r.height * 0.55 });
      }
      fire = window.setTimeout(() => {
        setActive(i);
        const n = count.current++;
        setLogs((prev) => [...prev, { key: n, event: actions[i].event, detail: actions[i].detail }].slice(-4));
        window.setTimeout(() => setActive(-1), 650);
      }, 700);
      step++;
    };
    const start = window.setTimeout(move, 1500);
    const loop = window.setInterval(move, 2400);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(loop);
      if (fire) window.clearTimeout(fire);
    };
  }, []);

  const ref = (id: string) => (el: HTMLElement | null) => {
    targets.current[id] = el;
  };
  const on = (id: string) => (active >= 0 && actions[active].id === id ? " is-hit" : "");

  return (
    <div className="console" aria-label="Illustration: contact actions on a website firing tracking events">
      <div className="console-browser">
        <div className="console-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <p>your-business.com</p>
        </div>
        <div className="console-page" ref={mock} aria-hidden="true">
          <div className="mock-nav">
            <i className="mock-logo" />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-hero">
            <i className="mock-h1" />
            <i className="mock-h1 short" />
            <i className="mock-p" />
          </div>
          <div className="mock-grid">
            <div className={"mock-form" + on("form")} ref={ref("form")}>
              <i />
              <i />
              <b>Send enquiry</b>
            </div>
            <div className="mock-contacts">
              <b className={"chip-wa" + on("whatsapp")} ref={ref("whatsapp")}>
                WhatsApp
              </b>
              <b className={on("call")} ref={ref("call")}>
                Call us
              </b>
              <b className={on("email")} ref={ref("email")}>
                Email
              </b>
            </div>
          </div>
          <svg
            className="mock-cursor"
            style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
            width="18"
            height="22"
            viewBox="0 0 18 22"
          >
            <path d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.6 L8.6 12 L15 12 Z" />
          </svg>
        </div>
      </div>
      <div className="console-log" aria-hidden="true">
        <p className="console-title">dataLayer</p>
        <ol>
          {logs.map((l) => (
            <li key={l.key}>
              <span className="log-push">push</span>
              <span className="log-event">{l.event}</span>
              <span className="log-detail">{l.detail}</span>
              <span className="log-ok">GA4 tag fired</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
