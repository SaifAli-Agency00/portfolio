import Link from "next/link";
import { site } from "@/content/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">SA</span>
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul>
            <li><Link href="/#work">Work</Link></li>
            <li><Link href="/#projects">Projects</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#about">About</Link></li>
          </ul>
        </nav>
        <a className="btn btn-small" href={site.calendly} target="_blank" rel="noopener noreferrer">
          Book a call
        </a>
      </div>
    </header>
  );
}
