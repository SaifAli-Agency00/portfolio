import type { Metadata } from "next";
import Link from "next/link";
import { auditPath } from "@/content/site";
import Footer from "@/components/Footer";
import TrackEvent from "@/components/TrackEvent";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <TrackEvent name="page_not_found" />
      <header className="page-hero" data-page-not-found>
        <div className="wrap">
          <p className="kicker">404, a missing reel</p>
          <h1 className="page-title">This page isn&apos;t showing today</h1>
          <p className="page-lede">The address may be wrong, or the page has moved.</p>
          <div className="actions">
            <Link className="btn" href="/">Back to the home page</Link>
            <Link className="btn btn-quiet" href="/blog/">Read the blog</Link>
            <Link className="btn btn-quiet" href={auditPath}>Free website audit</Link>
          </div>
        </div>
      </header>
      <Footer />
    </>
  );
}
