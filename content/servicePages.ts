// Service landing pages, one per main service people search for.
// Each page lives at /services/<slug>/ and reads its text from here.
// Keep every claim true: describe the work, never promise rankings or scores.

export type ServicePage = {
  slug: string;
  /** Short name used in menus and links. */
  name: string;
  /** <title> text, without the "| Saif Ali" suffix. */
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** Who usually needs this, in plain words. */
  signs: string[];
  included: { title: string; text: string }[];
  process: { title: string; text: string }[];
  platforms: string[];
  faqs: { q: string; a: string }[];
  /** Case study slugs from content/site.ts to show as related work. */
  work: string[];
  /** Blog post slugs from content/posts.ts to show as further reading. */
  posts: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "wordpress-speed-optimization",
    name: "WordPress speed optimization",
    title: "WordPress speed optimization & Core Web Vitals fixes",
    description:
      "WordPress speed optimization by Saif Ali: I find what slows your site down, fix images, scripts, caching and plugins, and improve Core Web Vitals on mobile.",
    h1: "WordPress speed optimization",
    lede:
      "A slow site loses visitors before they read a word. I find what is slowing your WordPress site down and fix it, with a focus on mobile and Core Web Vitals.",
    signs: [
      "PageSpeed Insights shows a low mobile score or red Core Web Vitals",
      "Pages take several seconds to show anything on a phone",
      "The site got slower after adding a page builder, theme or plugins",
      "Search Console reports poor URLs in the Core Web Vitals report",
    ],
    included: [
      { title: "Speed audit", text: "Lab and field data from PageSpeed Insights and Search Console, page by page, so we fix what real visitors feel." },
      { title: "Images", text: "Compression, WebP conversion, correct sizes and lazy loading, without the hero image loading late." },
      { title: "Scripts and CSS", text: "Deferring or removing scripts that block the page, trimming unused CSS and cleaning up third-party tags." },
      { title: "Caching and hosting", text: "Page caching, browser caching and a CDN set up properly, and a clear answer on whether hosting is the bottleneck." },
      { title: "Plugins and builders", text: "Finding heavy plugins and builder bloat in Elementor, Divi or Oxygen, and replacing or configuring them." },
      { title: "Before and after report", text: "The same tests run before and after, so you can see exactly what changed." },
    ],
    process: [
      { title: "Measure", text: "I test your key pages on mobile and desktop and note the scores and the causes." },
      { title: "Fix", text: "I work through the fixes in order of impact, on a staging copy where possible." },
      { title: "Report", text: "You get a before and after report and a short list of what to keep an eye on." },
    ],
    platforms: ["WordPress", "WooCommerce", "Elementor", "Divi", "Oxygen Builder", "Cloudflare"],
    faqs: [
      {
        q: "Can you guarantee a PageSpeed score of 100?",
        a: "No, and nobody honestly can. Scores depend on your theme, plugins, hosting and third-party scripts. I tell you up front what is realistic for your site and then measure the result.",
      },
      {
        q: "Will speed work break my site?",
        a: "Changes are tested page by page, and on a staging copy where your host offers one, so problems are caught before visitors see them.",
      },
      {
        q: "Do you work on sites other than WordPress?",
        a: "Yes. I also improve speed on Shopify, Kajabi, Webflow and Squarespace sites, within what each platform allows.",
      },
    ],
    work: ["website-performance-optimization", "smart-media-optimizer-plugin"],
    posts: ["why-is-my-wordpress-site-slow", "speed-up-elementor-website", "core-web-vitals-explained"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    title: "Technical SEO services for small business websites",
    description:
      "Technical SEO by Saif Ali: indexing, sitemaps, site structure, metadata, structured data and internal links fixed so Google can crawl and understand your site.",
    h1: "Technical SEO services",
    lede:
      "Good content cannot rank if Google cannot crawl, index or understand it. I fix the technical side of SEO so your pages have a fair chance in search.",
    signs: [
      "Important pages are missing from Google or show as not indexed in Search Console",
      "Titles and descriptions are duplicated, missing or cut off in search results",
      "The site has no clear structure, so service pages are hard to reach",
      "You have moved or redesigned the site and traffic dropped",
    ],
    included: [
      { title: "Technical SEO audit", text: "Crawlability, indexing, robots.txt, sitemaps, canonicals, redirects and broken links, checked across the site." },
      { title: "Search Console setup", text: "Verifying the site, submitting the sitemap and reading the indexing and Core Web Vitals reports." },
      { title: "Metadata and headings", text: "Unique titles, meta descriptions and a clean heading structure on every important page." },
      { title: "Site structure", text: "Service and landing pages organised so people and search engines can find them, with useful internal links." },
      { title: "Structured data", text: "Schema markup for your business, services, articles and FAQs, valid in Google's tests." },
      { title: "Speed and mobile", text: "Core Web Vitals and mobile usability, since both are part of how Google judges page experience." },
    ],
    process: [
      { title: "Audit", text: "I crawl the site and read Search Console to see what Google sees." },
      { title: "Prioritise", text: "You get a short list of fixes, ordered by what affects indexing and traffic most." },
      { title: "Implement", text: "I make the fixes on your CMS and confirm them in Search Console." },
    ],
    platforms: ["WordPress", "Shopify", "Kajabi", "Webflow", "Squarespace", "Search Console"],
    faqs: [
      {
        q: "Will technical SEO get me to the first page of Google?",
        a: "Technical SEO removes the problems that hold pages back, but rankings also depend on content, competition and links. I focus on the parts I can fix and measure.",
      },
      {
        q: "How long until I see a change?",
        a: "Google has to recrawl the pages first. Indexing fixes often show in Search Console within a few weeks, while ranking changes usually take longer.",
      },
      {
        q: "Do you write content as well?",
        a: "My focus is the technical and on-page side: structure, metadata, headings and internal links. I can work alongside your writer.",
      },
    ],
    work: ["technical-seo-website-structure", "healthcare-landing-pages"],
    posts: ["technical-seo-checklist-small-business", "localbusiness-schema-wordpress", "core-web-vitals-explained"],
  },
  {
    slug: "ga4-conversion-tracking",
    name: "GA4 & conversion tracking",
    title: "GA4 & Google Tag Manager conversion tracking setup",
    description:
      "GA4 and Google Tag Manager setup by Saif Ali: track form submissions, calls, emails, WhatsApp clicks and bookings so you know which pages bring in leads.",
    h1: "GA4 and conversion tracking setup",
    lede:
      "If you cannot see where leads come from, you cannot grow them. I set up Google Analytics 4 and Google Tag Manager to count the actions that matter to your business.",
    signs: [
      "GA4 shows page views but no leads or conversions",
      "Form submissions, calls or bookings are not tracked at all",
      "The old Universal Analytics setup was never moved over properly",
      "Ads or reports show numbers you do not trust",
    ],
    included: [
      { title: "GA4 setup or clean-up", text: "A GA4 property and web stream set up correctly, with internal traffic and unwanted referrals handled." },
      { title: "Google Tag Manager", text: "A tidy GTM container with clear names, so tags are easy to change later." },
      { title: "Lead events", text: "Form submissions, phone and email clicks, WhatsApp clicks and booking tools such as Calendly, sent as GA4 events." },
      { title: "Key events", text: "The events that mean a real lead marked as key events, ready for reports and ad platforms." },
      { title: "Testing", text: "Every event checked in Tag Assistant and GA4 DebugView before it goes live." },
      { title: "Search Console link", text: "Search Console connected to GA4 so search queries and landing pages sit next to your leads." },
    ],
    process: [
      { title: "Map", text: "We agree which actions count as a lead on your site." },
      { title: "Build", text: "I set up the tags, triggers and events in Google Tag Manager and GA4." },
      { title: "Verify", text: "I test each event, then show you where to find the numbers." },
    ],
    platforms: ["Google Analytics 4", "Google Tag Manager", "Microsoft Clarity", "WordPress", "Shopify", "Kajabi"],
    faqs: [
      {
        q: "Do I need Google Tag Manager, or is GA4 enough?",
        a: "GA4 alone counts page views and some automatic events. Tag Manager makes it practical to track forms, clicks and bookings without editing your site's code each time.",
      },
      {
        q: "Will tracking slow my site down?",
        a: "A well-built setup adds very little. I load tags efficiently and avoid duplicate scripts.",
      },
      {
        q: "Can you fix an existing setup instead of starting over?",
        a: "Yes. I often audit an existing GA4 and GTM setup first and only rebuild what is broken.",
      },
    ],
    work: ["conversion-tracking-implementation", "user-behavior-analysis-ux-audit"],
    posts: ["track-leads-with-ga4-and-google-tag-manager"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

/** Which service page a case study or service card relates to, for internal links. */
export const serviceForKind: Record<string, string> = {
  speed: "wordpress-speed-optimization",
  plugin: "wordpress-speed-optimization",
  seo: "technical-seo",
  landing: "technical-seo",
  build: "technical-seo",
  tracking: "ga4-conversion-tracking",
  ux: "ga4-conversion-tracking",
  store: "wordpress-speed-optimization",
};
