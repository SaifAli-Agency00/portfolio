import type { Metadata } from "next";
import Link from "next/link";
import { site, platforms } from "@/content/site";
import { abs, breadcrumbs, person } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";

const title = "Free website audit: speed, technical SEO and tracking";
const description =
  "Book a free website audit with Saif Ali. I check your site's speed and Core Web Vitals, technical SEO and GA4 lead tracking, then tell you what to fix first. WordPress, Shopify, Kajabi, Webflow and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-audit/" },
  openGraph: { url: "/free-audit/", title: `${title} | ${site.name}`, description },
};

const checks = [
  {
    title: "Speed and Core Web Vitals",
    items: ["Mobile and desktop load time", "LCP, INP and CLS", "Images, scripts and fonts slowing the page", "Caching, hosting and plugin weight"],
  },
  {
    title: "Technical SEO",
    items: ["Indexing, robots.txt and sitemap", "Titles, descriptions and headings", "Canonicals, redirects and broken links", "Structured data and internal linking"],
  },
  {
    title: "Tracking and leads",
    items: ["Is GA4 installed and counting correctly?", "Are forms, calls and bookings tracked?", "Google Tag Manager setup", "Search Console connected and healthy"],
  },
  {
    title: "Mobile experience",
    items: ["Layout and tap targets on phones", "Content hidden or missing on mobile", "Calls to action easy to find", "Pop-ups and banners getting in the way"],
  },
];

const steps = [
  { title: "Pick a time", text: "Choose a slot that suits you in the calendar below and add your website address." },
  { title: "I review your site", text: "Before we talk, I go through your site as visitors and Google see it." },
  { title: "We go through it together", text: "On the call I show you what I found and which fixes will make the biggest difference." },
];

const faqs = [
  {
    q: "Is the audit really free?",
    a: "Yes. There is no charge and no obligation to hire me afterwards. If you want help with the fixes, we can talk about it then.",
  },
  {
    q: "Which platforms do you audit?",
    a: `Any public website. I work most with ${platforms.slice(0, 7).join(", ")}.`,
  },
  {
    q: "Do I need to share my logins?",
    a: "No. The audit looks at your site the way visitors and search engines see it, so no passwords are needed.",
  },
  {
    q: "What if my site is already fast?",
    a: "Then the audit confirms it, and we look at SEO and tracking instead. Many fast sites still can't tell which pages bring in leads.",
  },
];

export default function FreeAudit() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": abs("/free-audit") + "#service",
            name: "Free website audit",
            serviceType: "Website speed, technical SEO and analytics audit",
            description,
            url: abs("/free-audit"),
            provider: { "@id": person["@id"] },
            areaServed: "Worldwide",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: abs("/free-audit") },
          },
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Free website audit", path: "/free-audit" }]),
        ]}
      />
      <header className="page-hero audit-hero">
        <div className="wrap">
          <p className="kicker">Free, no obligation</p>
          <h1 className="page-title">Find out what is holding your website back</h1>
          <p className="page-lede">
            A free audit of your site&apos;s speed, technical SEO and lead tracking. You&apos;ll know what to fix first, and why.
          </p>
          <div className="actions">
            <a className="btn" href="#book">Book my free audit</a>
            <Link className="btn btn-quiet" href="/#work">See my work first</Link>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="checks-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="checks-title">What I check</h2>
            <p>Four areas that decide whether a website brings in business or quietly loses it.</p>
          </header>
          <div className="services">
            {checks.map((c) => (
              <article className="service" key={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="how-title">How it works</h2>
          </header>
          <ol className="how">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="book" aria-labelledby="book-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="book-title">Book your free audit</h2>
            <p>
              Times are shown in your own time zone. Prefer email? Write to{" "}
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Free website audit")}`}>{site.email}</a>.
            </p>
          </header>
          <div className="calendly-box" data-calendly={`${site.calendly}?hide_gdpr_banner=1&background_color=201a15&text_color=f1ebdf&primary_color=e9a650`}>
            <p className="calendly-fallback">
              <a className="btn" href={site.calendly} target="_blank" rel="noopener noreferrer">
                Open the booking calendar
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="faq-title">Questions</h2>
          </header>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
