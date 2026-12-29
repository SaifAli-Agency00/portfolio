import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import Footer from "@/components/Footer";

const title = "Privacy and cookies";
const description = "What this website collects, which cookies it uses, and how to change your cookie choice.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy/" },
  robots: { index: false, follow: true },
};

// Keep this page honest: when a new outside service is added to the site, add it here too.
const updated = "29 December 2026";

export default function Privacy() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap post-wrap">
          <p className="kicker">Privacy</p>
          <h1 className="page-title">Privacy and cookies</h1>
          <p className="page-lede">
            This is my personal website. I collect as little as I can, I don&apos;t run ads and I never sell anything
            about you. Last updated {updated}.
          </p>
        </div>
      </header>
      <div className="wrap post-wrap post-body">
        <section>
          <h2>Who runs this site</h2>
          <p>
            {site.name}, a freelance web developer in {site.location}. You can reach me at{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> about anything on this page.
          </p>
        </section>

        <section>
          <h2>Analytics cookies (Google Analytics 4)</h2>
          <p>
            I use Google Analytics 4 to see how many people visit, which pages they read and which buttons they press,
            so I know what helps. It sets the cookies <code>_ga</code> and <code>_ga_W2NKEB0YM5</code>, which last up to
            two years. Google keeps the event data for 14 months. I never send what you type in a form, your email
            address or any other personal detail to Google Analytics.
          </p>
          <p>
            If you are in the European Economic Area, the UK or Switzerland, these cookies stay off until you press
            Accept on the cookie banner. Everywhere else they are on until you press Reject. When they are off, Google
            only gets a basic signal without cookies or an identifier, which lets it estimate visit counts.
          </p>
          <p>
            Your choice is saved in your browser for 12 months.{" "}
            <button type="button" className="linkish cc-inline" data-consent-open>
              Change your cookie choice
            </button>
          </p>
        </section>

        <section>
          <h2>Booking calendar (Calendly)</h2>
          <p>
            The booking calendar on the <Link href="/free-audit/">free audit page</Link> is served by Calendly. It
            loads only on that page, may set its own cookies, and receives the name, email and answers you enter
            when you book. Calendly&apos;s own privacy policy covers that.
          </p>
        </section>

        <section>
          <h2>Quote form</h2>
          <p>
            When you send the written quote form, the page address, email, package and notes you entered go to a
            Google Form in my own Google account. I use them only to reply to you, and I delete them if you ask.
          </p>
        </section>

        <section>
          <h2>WhatsApp, email and the speed test</h2>
          <p>
            WhatsApp links open WhatsApp, so messages you send me there go through WhatsApp. Email goes through my
            Gmail. The &quot;How fast is your website?&quot; box opens my free tool PerfPilot in a new tab with the
            address you typed.
          </p>
        </section>

        <section>
          <h2>Other things stored in your browser</h2>
          <p>
            Your light or dark theme and your cookie choice are saved in your browser&apos;s local storage. They never
            leave your device.
          </p>
        </section>

        <section>
          <h2>Hosting</h2>
          <p>
            The site is hosted on Vercel, which keeps standard server logs (such as IP address and browser) to run
            and protect the service.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
