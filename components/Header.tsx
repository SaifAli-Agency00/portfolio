import Link from "next/link";
import { site, bookCall } from "@/content/site";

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
          </ul>
        </nav>
        <a className="btn btn-small" {...bookCall}>
          Book a call
        </a>
      </div>
    </header>
  );
}
