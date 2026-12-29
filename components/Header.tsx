import Link from "next/link";
import { site, auditPath } from "@/content/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <svg className="brand-mark" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="brand-bar" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" style={{ stopColor: "var(--ring-a)" }} />
                <stop offset="1" style={{ stopColor: "var(--ring-b)" }} />
              </linearGradient>
            </defs>
            <path d="M17 88 L50 12 L83 88" fill="none" stroke="currentColor" strokeWidth="15" strokeMiterlimit="10" />
            <rect x="30" y="58" width="68" height="13" fill="url(#brand-bar)" />
          </svg>
          {site.name}
        </Link>
        <nav aria-label="Main" id="site-nav">
          <ul>
            <li><Link href="/#work">Work</Link></li>
            <li><Link href="/#speed-test">Speed test</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
          </ul>
        </nav>
        <button className="theme-toggle" type="button" data-theme-toggle aria-label="Switch between light and dark mode" title="Light or dark mode">
          <svg className="icon-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <svg className="icon-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M20 14.6A8.3 8.3 0 0 1 9.4 4a8.3 8.3 0 1 0 10.6 10.6Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="menu-toggle" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path className="menu-bars" d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path className="menu-x" d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </button>
        <Link className="btn btn-small" href={auditPath} data-cta="audit">
          Free audit
        </Link>
      </div>
    </header>
  );
}
