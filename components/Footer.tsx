import { site, confidentiality } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="closing" data-reveal>
          <div>
          <p className="kicker kicker-blink">Press start</p>
          <h2 className="closing-title">
            <span>Let&apos;s build</span>
            <span>something useful.</span>
          </h2>
          </div>
          <div className="closing-body">
            <p>
              A new website, an existing one that needs work, or a technical problem that needs tracking down.
              Tell me what&apos;s going on and we&apos;ll work out the next step together.
            </p>
            <div className="actions">
              <a className="btn btn-start" href={site.calendly} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
              <a className="btn btn-ghost-light" href={`mailto:${site.email}`}>
                Email me
              </a>
            </div>
            <ul className="links">
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <p className="notice">{confidentiality}</p>
          <p>
            {site.name}, {site.location}. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
