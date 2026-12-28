import Link from "next/link";
import { site, confidentiality, bookCall, auditPath } from "@/content/site";
import { servicePages } from "@/content/servicePages";
import { whatsappLink } from "@/components/WhatsApp";

// Closing credits, on the curtain.
export default function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="footer" id="contact">
      <div className="wrap credits">
        <h2 className="credits-title">Let&apos;s build something useful.</h2>
        <p className="credits-text">
          A new website, an existing one that needs work, or a technical problem that needs tracking down.
          Tell me what&apos;s going on and we&apos;ll work out the next step together.
        </p>
        <div className="actions">
          <a className="btn" {...bookCall}>
            Book a call
          </a>
          {wa && (
            <a className="btn btn-quiet" {...wa}>
              WhatsApp me
            </a>
          )}
          <a className="btn btn-quiet" href={`mailto:${site.email}`}>
            Email me
          </a>
        </div>
        <dl className="credits-roll">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          {wa && (
            <div>
              <dt>WhatsApp</dt>
              <dd><a {...wa}>Message me on WhatsApp</a></dd>
            </div>
          )}
          <div>
            <dt>Elsewhere</dt>
            <dd>
              {site.linkedin && (
                <>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  {" and "}
                </>
              )}
              <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>
              {servicePages.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && (i === servicePages.length - 1 ? " and " : ", ")}
                  <Link href={`/services/${s.slug}/`}>{s.name}</Link>
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Read and book</dt>
            <dd>
              <Link href="/blog/">Blog</Link>
              {" and "}
              <Link href={auditPath}>Free website audit</Link>
            </dd>
          </div>
          <div>
            <dt>Designed and built by</dt>
            <dd>{site.name}, {site.location}</dd>
          </div>
        </dl>
        <p className="notice">{confidentiality}</p>
      </div>
    </footer>
  );
}
