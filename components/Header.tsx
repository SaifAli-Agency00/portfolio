import Link from "next/link";
import { site, auditPath } from "@/content/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul>
            <li><Link href="/#work">Work</Link></li>
            <li><Link href="/#projects">Projects</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
          </ul>
        </nav>
        <Link className="btn btn-small" href={auditPath} data-cta="audit">
          Free audit
        </Link>
      </div>
    </header>
  );
}
