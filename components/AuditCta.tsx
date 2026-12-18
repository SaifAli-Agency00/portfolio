import Link from "next/link";
import { auditPath } from "@/content/site";

// A short band that sends readers to the free audit page.
export default function AuditCta({ title = "Is your website slow, invisible on Google, or not tracking leads?" }: { title?: string }) {
  return (
    <aside className="audit-cta" aria-label="Free website audit">
      <div className="wrap audit-cta-inner">
        <div>
          <p className="kicker">Free website audit</p>
          <h2>{title}</h2>
          <p>I&apos;ll look at your site&apos;s speed, technical SEO and tracking, and tell you what to fix first.</p>
        </div>
        <Link className="btn" href={auditPath} data-cta="audit">
          Get my free audit
        </Link>
      </div>
    </aside>
  );
}
