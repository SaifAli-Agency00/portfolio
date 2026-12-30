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
    title: "WordPress & Website Speed Optimization Service",
    description:
      "Website speed optimization service for WordPress: I find what slows your site down, fix images, scripts, caching and plugins, and improve Core Web Vitals.",
    h1: "WordPress and website speed optimization service",
    lede:
      "A slow site loses visitors before they read a word. My website speed optimization service finds what is slowing your WordPress site down and fixes it, with a focus on mobile and Core Web Vitals.",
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
        q: "How much does speed optimization cost?",
        a: "One page from $79. Up to 10 key pages or templates for $199. Custom work quoted after review. You can ask for a written quote on this page or book a free call first.",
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
    work: ["property-rental-website-speed", "website-performance-optimization", "smart-media-optimizer-plugin"],
    posts: ["why-is-my-wordpress-site-slow", "speed-up-elementor-website", "core-web-vitals-explained", "what-a-website-audit-includes"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    title: "Technical SEO Services & Technical SEO Audit",
    description:
      "Technical SEO services and technical SEO audits for small business websites: indexing, sitemaps, structure, metadata, schema and internal links, fixed.",
    h1: "Technical SEO services and technical SEO audits",
    lede:
      "Good content cannot rank if Google cannot crawl, index or understand it. I start with a technical SEO audit, then fix the technical side of SEO so your pages have a fair chance in search.",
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
    posts: ["technical-seo-checklist-small-business", "wordpress-seo-checklist", "discovered-currently-not-indexed", "woocommerce-seo", "wordpress-301-redirects", "google-search-console-setup-wordpress", "localbusiness-schema-wordpress"],
  },
  {
    slug: "ga4-conversion-tracking",
    name: "GA4 & conversion tracking",
    title: "GA4 Setup & Google Tag Manager Setup Service",
    description:
      "GA4 setup, Google Tag Manager setup and GA4 conversion tracking: forms, calls, emails, WhatsApp clicks and bookings counted as key events, so you see where leads come from.",
    h1: "GA4 setup and Google Tag Manager setup",
    lede:
      "If you cannot see where leads come from, you cannot grow them. I handle Google Analytics 4 setup and Google Tag Manager setup so they count the actions that matter to your business.",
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
      {
        q: "What is the difference between GA4 key events and conversions?",
        a: "In GA4 they are the same thing: Google renamed conversions to key events in March 2024. Conversions now means the key events you use in Google Ads. I set up both, so your reports and your ads count the same leads.",
      },
      {
        q: "How do you set up GA4 conversions with Google Tag Manager?",
        a: "I send each lead action from Tag Manager to GA4 as an event, usually generate_lead, then mark it as a key event in GA4 and test it in DebugView. My guide to tracking leads with GA4 and Google Tag Manager shows every step.",
      },
    ],
    work: ["conversion-tracking-implementation", "user-behavior-analysis-ux-audit"],
    posts: ["track-leads-with-ga4-and-google-tag-manager", "google-analytics-4-setup", "google-tag-manager-wordpress"],
  },
  {
    slug: "seo-expert-karachi",
    name: "SEO and web development in Karachi",
    title: "SEO Expert & WordPress Developer in Karachi",
    description:
      "Freelance SEO expert and WordPress developer in Karachi, Pakistan: technical SEO, website speed optimization and GA4 setup for local and international businesses.",
    h1: "SEO expert and WordPress developer in Karachi",
    lede:
      "I'm Saif Ali, a freelance SEO expert and WordPress developer based in Karachi. I help businesses in Karachi, across Pakistan and abroad get websites that load fast, show up on Google and track every enquiry.",
    signs: [
      "Your business is in Karachi or elsewhere in Pakistan, but the website rarely shows up on Google",
      "You want one developer who handles the website, the SEO and the tracking, not three separate vendors",
      "The site is slow on mobile data, which is how most of your visitors browse",
      "You run ads or social media but can't tell which channel brings in enquiries",
    ],
    included: [
      { title: "Technical SEO for local businesses", text: "Indexing, site structure, titles, headings and internal links, so Google understands what you offer and where." },
      { title: "Local business schema", text: "LocalBusiness structured data that matches your Google Business Profile: name, address, phone and opening hours." },
      { title: "Website speed optimization", text: "Faster pages on mobile networks: images, scripts, caching and Core Web Vitals." },
      { title: "WordPress development", text: "New pages, landing pages, fixes and improvements on WordPress, Elementor and WooCommerce." },
      { title: "GA4 and Tag Manager setup", text: "Form, call, WhatsApp and booking tracking, so you can see which pages and channels bring leads." },
      { title: "Clear reporting", text: "Before and after numbers for every piece of work, explained in plain words." },
    ],
    process: [
      { title: "Free audit", text: "I review your site's speed, technical SEO and tracking and send you what to fix first." },
      { title: "Plan", text: "We agree on the fixes and pages that matter most for your business." },
      { title: "Work and report", text: "I make the changes, test them and show you the before and after results." },
    ],
    platforms: ["WordPress", "Elementor", "WooCommerce", "Shopify", "Google Search Console", "Google Analytics 4"],
    faqs: [
      {
        q: "Do you only work with businesses in Karachi?",
        a: "No. I'm based in Karachi and work with clients across Pakistan and internationally. All work is done remotely, with calls whenever they help.",
      },
      {
        q: "Can you help my business show up in local Google searches?",
        a: "I handle the website side of local SEO: technical fixes, local business schema, location pages and speed. Your Google Business Profile stays in your own account, and I can guide you on keeping it consistent with the site.",
      },
      {
        q: "Can you guarantee first-page rankings?",
        a: "No one honestly can. Rankings depend on competition, content and links as well. I fix what holds your site back and measure the results in Search Console.",
      },
    ],
    work: ["technical-seo-website-structure", "website-performance-optimization", "conversion-tracking-implementation"],
    posts: ["localbusiness-schema-wordpress", "technical-seo-checklist-small-business", "google-search-console-setup-wordpress", "hire-wordpress-developer", "why-is-my-wordpress-site-slow"],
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
