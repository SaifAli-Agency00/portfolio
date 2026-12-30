// Everything the site says lives in this file.
// Edit the text here; the pages and components read from it.

/** Last real change to the home, audit, service and case study pages. Shown as lastmod in the sitemap: change it when you edit those pages. */
export const pagesUpdated = "2026-12-29";

export const site = {
  name: "Saif Ali",
  role: "Freelance WordPress Developer & Technical SEO Specialist",
  location: "Karachi, Pakistan",
  email: "saifalideveloper10@gmail.com",
  // Add your Calendly and LinkedIn links here. Until a Calendly link is set,
  // every "Book a call" button opens an email instead, and LinkedIn is hidden.
  calendly: "https://calendly.com/saifalideveloper10/free-audit",
  github: "https://github.com/SaifAli-Agency00",
  linkedin: "https://www.linkedin.com/in/saifali-webdev",
  url: "https://saifali-webdev.vercel.app",
  // WhatsApp number with country code, digits only, like "923001234567".
  // Empty or not a number = every WhatsApp button stays hidden.
  whatsapp: "923702464270",
  // Google Analytics 4 Measurement ID, like "G-ABC123XYZ". Empty = no analytics loaded.
  ga4Id: "G-W2NKEB0YM5",
  // Google Search Console "HTML tag" verification code (only the content="..." value).
  googleVerification: "jK9zHJG2BQPMleKJKzHOB842KlUWrsYDwLtgck8WNQU",
};

/** The free audit page; most "Book" buttons lead here first. */
export const auditPath = "/free-audit/";

// Client testimonials. Only real words from real clients go here, with their OK.
// The section on the home page stays hidden while this list is empty.
export type Testimonial = { quote: string; name: string; role: string };
export const testimonials: Testimonial[] = [];

// Headline results on the home page. Each number comes from a case study's own results
// (Google PageSpeed Insights, Dec 15 vs Dec 16, 2026). Keep them in step with the case studies.
export const proofStats: { value: string; label: string; slug: string }[] = [
  { value: "60 \u2192 95", label: "Mobile PageSpeed score on a property rental website", slug: "property-rental-website-speed" },
  { value: "11.3 s \u2192 1.6 s", label: "Time until the main content shows on phones, same site", slug: "property-rental-website-speed" },
  { value: "16.2 s \u2192 4.1 s", label: "Time for the homepage to fill in on phones, solar company website", slug: "website-performance-optimization" },
  { value: "480 \u2192 150 ms", label: "Time scripts block the page on phones, rental store website", slug: "ecommerce-website-development" },
];

// The scores on the home page photo, from a real test. Update them, and the date, after
// each new Google PageSpeed Insights run on the home page.
export const heroScores = {
  performance: "100",
  seo: "100",
  note: "PageSpeed Insights, mobile, 29 Dec 2026",
};

// The strongest case study, shown right under the home page hero. Same numbers as the case study.
export const heroProof = {
  slug: "property-rental-website-speed",
  label: "Property rental website, WordPress",
  stats: [
    { value: "60 \u2192 95", label: "Mobile PageSpeed score" },
    { value: "11.3 s \u2192 1.6 s", label: "Main content on phones" },
  ],
  change: "We replaced the mobile hero video with a photo and removed delayed content reveals.",
};

/** PerfPilot, my free speed test. The utm tags show in its analytics which link sent the visitor. */
export const perfpilotUrl = (medium: string, path = "/") =>
  `https://perfpilot-tool.vercel.app${path}?utm_source=saifali-webdev&utm_medium=${medium}`;

// Speed optimization packages. Same packages and prices as PerfPilot's pricing page,
// so a visitor who sees both sites sees one offer. Change both together.
export const speedPackages = [
  {
    id: "quick-fix",
    name: "Quick Fix",
    price: "$79",
    amount: 79,
    scope: "One page",
    text: "One slow page, usually the home or main sales page: the top fixes, images, caching, scripts and fonts, with a before and after report.",
  },
  {
    id: "full",
    name: "Full Speed Optimization",
    price: "$199",
    amount: 199,
    scope: "Up to 10 key pages or templates",
    text: "A whole small business site or store on phone and desktop: everything in Quick Fix across up to 10 key pages or templates, plus Core Web Vitals work.",
  },
];
/** The one line that sums up the speed prices, used wherever the speed price shows. */
export const speedPriceLine = "One page from $79. Up to 10 key pages or templates for $199. Custom work quoted after review.";

/** wa.me link with a short hello filled in, or "" when no number is set. */
export const whatsappHref = (text = "Hi Saif, I found your website and want to talk about my site.") =>
  /^\d{10,15}$/.test(site.whatsapp) ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";

/** Where "Book a call" goes: Calendly when set, otherwise an email. */
export const bookCall = site.calendly
  ? { href: site.calendly, target: "_blank", rel: "noopener noreferrer" }
  : { href: `mailto:${site.email}?subject=${encodeURIComponent("Booking a call")}` };

export const hero = {
  // Shown under the name inside the page's main heading, so Google reads the services too.
  h1Role: "Freelance WordPress Developer & Technical SEO Specialist",
  lines: ["Building websites.", "Improving performance.", "Solving technical problems."],
  intro:
    "I develop responsive, user-friendly websites and the technical work behind them: speed, SEO structure and conversion tracking.",
  // The home page heading, read as one line: "WordPress speed optimization and technical SEO by Saif Ali".
  h1Main: "WordPress speed optimization and technical SEO",
  // The text under the heading on the home page (growth audit, 29 Dec 2026).
  lead: "I help businesses fix slow WordPress pages, uncover technical SEO issues and track every enquiry in GA4.",
  leadNext: "Book a free audit, or test your site's speed first.",
  detail:
    "With 2+ years of hands-on experience across WordPress, Shopify, Kajabi, Squarespace and Webflow.",
};

export const platforms = [
  "WordPress",
  "Elementor",
  "Shopify",
  "WooCommerce",
  "Kajabi",
  "Webflow",
  "Squarespace",
  "Divi",
  "Oxygen Builder",
  "Google Tag Manager",
  "GA4",
  "Search Console",
  "Cloudflare",
  "Microsoft Clarity",
];

export const about = {
  paragraphs: [
    "I'm a web developer with over 2 years of practical experience on business websites, online stores, landing pages and technical website improvements.",
    "My work covers development, design implementation, responsive layouts, technical SEO, performance, conversion tracking and troubleshooting. I set up analytics with Google Tag Manager, GA4 and Microsoft Clarity so businesses can see what their visitors actually do.",
    "I care about more than how a site looks. The structure, speed, tracking and functionality underneath are what make a website useful for the business and its visitors.",
    "Next, I'm growing deeper into custom development, backend work, APIs and modern web application architecture.",
  ],
  doing: [
    "Develop and improve business websites",
    "Create landing pages and conversion-focused layouts",
    "Implement e-commerce functionality",
    "Improve responsiveness and usability",
    "Optimize website performance",
    "Implement SEO improvements",
    "Configure conversion tracking and analytics",
    "Troubleshoot website and integration issues",
  ],
};

// "from" is the starting price shown on each service. Empty = no price shown.
export const services: { title: string; text: string; items: string[]; page?: string; from?: string }[] = [
  {
    title: "Website development",
    from: "$399",
    text: "Responsive, user-friendly business websites on modern CMS platforms and builders.",
    items: ["WordPress websites", "Elementor & Divi", "Landing pages", "Website redesign", "Website maintenance"],
  },
  {
    title: "E-commerce development",
    from: "$599",
    text: "Online stores focused on product presentation, usability and a clear path to purchase.",
    items: ["Shopify stores", "WooCommerce", "Product page design", "Checkout integration", "Store responsiveness"],
  },
  {
    title: "Technical SEO",
    from: "$199",
    page: "technical-seo",
    text: "Technical and on-page improvements that give a site a cleaner structure for search engines.",
    items: ["On-page SEO", "Technical SEO audits", "Metadata", "Site structure", "SEO landing pages"],
  },
  {
    title: "Performance optimization",
    from: "$79",
    page: "wordpress-speed-optimization",
    text: "Finding what slows a site down and fixing what can be fixed.",
    items: ["PageSpeed audits", "Image compression & WebP", "CSS optimization", "Script optimization", "Core Web Vitals"],
  },
  {
    title: "Analytics & conversion tracking",
    from: "$99",
    page: "ga4-conversion-tracking",
    text: "Tracking that measures the interactions that matter: leads, calls, emails and WhatsApp clicks.",
    items: ["Google Tag Manager", "GA4 events", "Form tracking", "Click tracking", "DataLayer", "Microsoft Clarity"],
  },
  {
    title: "Website troubleshooting",
    from: "$49",
    text: "Tracking down and fixing what breaks functionality, layouts and integrations.",
    items: ["WordPress bug fixes", "Responsive fixes", "Plugin conflicts", "CSS & JavaScript fixes", "Integration issues"],
  },
];

/** One line under the prices. */
export const priceNote = "Every site is different, so I confirm the exact price after the free audit.";

export type Kind = "build" | "speed" | "tracking" | "store" | "ux" | "landing" | "seo" | "plugin";

export type CaseStudy = {
  slug: string;
  kind: Kind;
  category: string;
  title: string;
  industry?: string;
  platform?: string;
  tools: string[];
  overview: string;
  /** Search and share description, when the overview is too short for one. */
  seoDescription?: string;
  challenges: string[];
  solutions: string[];
  solutionsHeading?: string;
  results?: { metric: string; before: string; after: string; beforeValue: number; afterValue: number; lowerIsBetter: boolean }[];
  /** How and when the results were measured, shown under them. */
  resultsNote?: string;
  /** The one result shown on the case study's card on the home page. */
  headline?: string;
  /** How long the work took, only where the dates are on record (e.g. the dated speed report).
   *  Shown as "Time taken" in the case's facts. Leave it out rather than guess. */
  duration?: string;
  events?: string[];
  reviewed?: string[];
  outcome: string;
  role: string[];
  // Real before/after screenshots (e.g. PageSpeed reports), saved in public/proof/.
  // Blur or crop out anything that names the client. Hidden while empty.
  screenshots?: { before: string; after: string; caption: string }[];
  /** Links to closely related work or guides, shown under the outcome. */
  related?: { href: string; text: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "property-rental-website-speed",
    kind: "speed",
    category: "Performance optimization",
    title: "Property rental website: mobile PageSpeed from 60 to 95",
    industry: "Property rentals",
    platform: "WordPress",
    tools: ["Elementor", "LiteSpeed Cache", "PageSpeed Insights"],
    headline: "Mobile PageSpeed 60 \u2192 95",
    duration: "3 days, December 15 to 17, 2026",
    overview:
      "Sped up the homepage of a property rental website, where phones waited over 11 seconds for the main content, without changing its fonts, search or listings.",
    challenges: [
      "Low PageSpeed scores on both phone and desktop.",
      "On phones, the main content took 11.3 seconds to show.",
      "The headline and search bar faded in, so they waited for scripts before showing.",
      "The page jumped around while loading on desktop.",
      "A large hero video played on phones too.",
    ],
    solutions: [
      "Backed up every cache setting before changing it.",
      "Minified the style, script and HTML files and combined the style files.",
      "Turned off WordPress emoji scripts.",
      "Made the headline and search bar show as soon as the page loads.",
      "Turned the hero video off on phones, which now show the hero photo.",
      "Left the fonts exactly as they were, and checked search and the property list live after each change.",
    ],
    results: [
      { metric: "Mobile PageSpeed score", before: "60", after: "95", beforeValue: 60, afterValue: 95, lowerIsBetter: false },
      { metric: "Desktop PageSpeed score", before: "63", after: "95", beforeValue: 63, afterValue: 95, lowerIsBetter: false },
      { metric: "Mobile main content shows (LCP)", before: "11.3 s", after: "1.6 s", beforeValue: 11.3, afterValue: 1.6, lowerIsBetter: true },
      { metric: "Desktop main content shows (LCP)", before: "3.5 s", after: "0.4 s", beforeValue: 3.5, afterValue: 0.4, lowerIsBetter: true },
      { metric: "Desktop layout shift (CLS)", before: "0.19", after: "0.003", beforeValue: 0.19, afterValue: 0.003, lowerIsBetter: true },
    ],
    resultsNote:
      "Google PageSpeed Insights on the homepage, December 15 (before) and December 16, 2026 (after). After the hero video was turned off on phones the next day, a recheck scored 98 on mobile.",
    outcome:
      "The main content now shows on phones in 1.6 seconds instead of 11.3, with nothing removed from the page and no downtime.",
    role: ["Performance audit", "Cache configuration", "Elementor changes", "Live testing"],
  },
  {
    slug: "healthcare-website-redesign",
    related: [{ href: "/work/healthcare-landing-pages/", text: "Healthcare landing pages: a clinic's service pages and booking calls to action" }],
    kind: "build",
    category: "Website development",
    title: "Healthcare website redesign & optimization",
    industry: "Healthcare & wellness",
    platform: "WordPress",
    tools: ["Elementor", "Elementor Pro", "CSS", "AIOSEO"],
    overview:
      "Improved a healthcare and wellness website by redesigning product pages, fixing responsive layouts, adding new digital products and making the purchase experience clearer.",
    challenges: [
      "Product pages needed a more consistent, modern layout.",
      "Mobile and desktop layouts had usability issues.",
      "Pricing and page elements displayed inconsistently.",
      "The purchase experience needed clearer calls to action.",
      "A new digital product needed direct checkout integration.",
    ],
    solutions: [
      "Redesigned multiple product pages with one consistent layout.",
      "Added a new digital product with pricing and cover image.",
      "Connected direct purchase links to an external checkout platform.",
      "Set SEO titles and meta descriptions.",
      "Fixed duplicate pricing and removed unnecessary elements.",
      "Improved mobile and desktop responsiveness.",
      "Added a sticky Buy Now button on mobile.",
      "Moved the desktop call to action where buyers can see it.",
      "Pointed 21 booking buttons on 16 pages to one booking popup that loads only when clicked.",
    ],
    outcome:
      "A more consistent product page experience, with better responsive behaviour and a clearer path to purchase.",
    role: ["Website development", "Product implementation", "UI/UX improvements", "Responsive design", "SEO setup", "Checkout integration"],
  },
  {
    slug: "website-performance-optimization",
    related: [{ href: "/blog/what-a-website-audit-includes/", text: "Guide: what a website audit should include" }],
    kind: "speed",
    category: "Performance optimization",
    title: "Website performance optimization & technical audit",
    industry: "Renewable energy",
    platform: "WordPress",
    tools: ["PageSpeed Insights", "WordPress", "LiteSpeed Cache", "CSS", "Cloudflare"],
    headline: "Phone page fills in 4\u00d7 faster",
    duration: "2 days for the latest speed round, December 15 to 16, 2026",
    overview:
      "Worked on the mobile performance of a business website through a technical audit, image optimization, script changes and fewer page requests.",
    challenges: [
      "Low mobile PageSpeed score.",
      "Slow Largest Contentful Paint.",
      "Too many requests per page.",
      "A homepage slideshow, plus a hidden one that still loaded on every visit.",
      "Heavy images and third-party scripts slowing the load.",
      "Plugins and external widgets adding weight.",
    ],
    solutions: [
      "Reviewed installed plugins and found optimization opportunities.",
      "Optimized website images.",
      "Improved CSS loading.",
      "Replaced the homepage slideshow with one static image in the same style.",
      "Removed the hidden slideshow section, after a backup of the page.",
      "Prepared tracking scripts to load on the visitor's first scroll or tap.",
      "Preloaded the hero image.",
      "Optimized the external reviews widget.",
      "Cut page requests from about 100 to 72.",
      "Reviewed possible performance and security risks.",
    ],
    results: [
      { metric: "Mobile Speed Index", before: "16.2 s", after: "4.1 s", beforeValue: 16.2, afterValue: 4.1, lowerIsBetter: true },
      { metric: "Mobile PageSpeed score", before: "60", after: "74", beforeValue: 60, afterValue: 74, lowerIsBetter: false },
      { metric: "Desktop main content shows (LCP)", before: "1.5 s", after: "0.7 s", beforeValue: 1.5, afterValue: 0.7, lowerIsBetter: true },
      { metric: "Page requests", before: "~100", after: "72", beforeValue: 100, afterValue: 72, lowerIsBetter: true },
    ],
    resultsNote:
      "Google PageSpeed Insights on the homepage, December 15 (before) and December 16, 2026 (after). Lab scores move between runs: later mobile runs scored 65 to 74. Page requests are from the first round of work.",
    outcome:
      "On phones the homepage now fills in about four times faster. Tracking scripts are the next thing holding the mobile score back.",
    role: ["Technical audit", "WordPress optimization", "Image optimization", "CSS improvements", "Performance troubleshooting"],
  },
  {
    slug: "conversion-tracking-implementation",
    related: [{ href: "/blog/track-leads-with-ga4-and-google-tag-manager/", text: "Guide: how to track leads and conversions in GA4 with Google Tag Manager" }, { href: "/blog/google-tag-manager-wordpress/", text: "Guide: how to set up Google Tag Manager on WordPress" }],
    kind: "tracking",
    category: "Analytics & tracking",
    title: "Website conversion tracking implementation",
    industry: "Real estate & digital marketing",
    platform: "WordPress",
    tools: ["Google Tag Manager", "GA4", "DataLayer", "JavaScript"],
    overview:
      "Set up conversion tracking to measure leads and every way visitors get in touch.",
    seoDescription:
      "How I set up GA4 and Google Tag Manager lead tracking on a WordPress site: a DataLayer listener for AJAX forms, WhatsApp, call and email events, tested in GTM Preview.",
    challenges: [
      "AJAX form submissions weren't reliably caught by standard GTM form tracking.",
      "Different forms needed to be told apart.",
      "Tracking had to capture which form was submitted, and from where.",
      "Each contact action needed its own event.",
    ],
    solutions: [
      "Wrote a DataLayer listener for Contact Form 7 and Elementor Pro submissions.",
      "Added variables for form source, form ID and form name.",
      "Configured four triggers: form submissions, WhatsApp, phone and email clicks.",
      "Created four GA4 event tags.",
      "Implemented lead generation and contact interaction events.",
      "Tested tag firing and triggers in GTM Preview.",
    ],
    events: ["generate_lead", "contact_whatsapp", "contact_call", "contact_email"],
    outcome:
      "All tags and triggers were tested during implementation, and the setup was ready for ongoing data collection.",
    role: ["GTM implementation", "DataLayer development", "JavaScript event handling", "GA4 events", "Tracking QA"],
  },
  {
    slug: "ecommerce-website-development",
    related: [{ href: "/blog/woocommerce-seo/", text: "Guide: WooCommerce SEO, 10 fixes for product and category pages" }],
    kind: "store",
    category: "E-commerce development",
    title: "E-commerce website development & improvements",
    industry: "Product rental & e-commerce",
    platform: "WordPress",
    tools: ["Elementor", "WooCommerce", "CSS", "LiteSpeed Cache"],
    headline: "Desktop PageSpeed 80 \u2192 89",
    duration: "2 days for the speed work, December 15 to 16, 2026",
    overview:
      "Developed and improved a product rental store, focusing on product presentation, booking, navigation and responsive usability.",
    challenges: [
      "Product pages needed better visual presentation.",
      "Product galleries needed refinement.",
      "Add-to-cart behaviour needed troubleshooting.",
      "Navigation and service pages needed work.",
      "Booking and product information needed clearer organization.",
      "Scripts blocked the page for almost half a second while loading on phones.",
    ],
    solutions: [
      "Developed and updated product pages.",
      "Built and improved product galleries.",
      "Fixed add-to-cart issues.",
      "Created booking and service pages.",
      "Built location-specific pages.",
      "Added website policy pages.",
      "Improved homepage content and navigation, with contact links in the menu.",
      "Fixed responsive layout issues.",
      "Tuned caching: text shows while fonts load, early connections to Google Fonts and Tag Manager, minified HTML.",
    ],
    results: [
      { metric: "Mobile PageSpeed score", before: "68", after: "76", beforeValue: 68, afterValue: 76, lowerIsBetter: false },
      { metric: "Desktop PageSpeed score", before: "80", after: "89", beforeValue: 80, afterValue: 89, lowerIsBetter: false },
      { metric: "Mobile blocking time (TBT)", before: "480 ms", after: "150 ms", beforeValue: 480, afterValue: 150, lowerIsBetter: true },
    ],
    resultsNote: "Google PageSpeed Insights on the homepage, December 15 (before) and December 16, 2026 (after).",
    outcome:
      "Better product presentation, navigation and functionality across the pages customers use most, and a page that blocks for about a third as long while loading.",
    role: ["E-commerce development", "WordPress implementation", "Product page design", "Troubleshooting", "Responsive improvements"],
  },
  {
    slug: "user-behavior-analysis-ux-audit",
    related: [{ href: "/work/ecommerce-website-development/", text: "E-commerce website development: product pages, booking and navigation on a rental store" }],
    kind: "ux",
    category: "Analytics & UX research",
    title: "User behavior analysis & UX audit",
    industry: "E-commerce & consumer products",
    tools: ["Microsoft Clarity", "Lucky Orange", "Analytics reporting"],
    overview:
      "Analyzed how visitors use an online store's key pages to find usability problems.",
    seoDescription:
      "A user behavior and UX audit of an online store: session recordings, heatmaps and scroll depth in Microsoft Clarity and Lucky Orange, with prioritized fixes.",
    challenges: [
      "Little visibility into visitor behaviour.",
      "Needed to understand engagement and scrolling patterns.",
      "Needed to find friction in navigation.",
      "Needed to judge how well layouts and content were working.",
    ],
    solutions: [
      "Reviewed session recordings.",
      "Analyzed heatmaps and interaction patterns.",
      "Evaluated page views and sessions.",
      "Reviewed scroll depth and active time.",
      "Identified UX improvement opportunities.",
      "Prepared an analytics-based report.",
      "Recommended layout and experience improvements.",
    ],
    reviewed: ["Sessions and unique visitors", "Pages per session", "Scroll depth", "Active time", "New and returning visitors", "Interaction behaviour"],
    outcome:
      "A user behaviour report with clear opportunities to improve usability and engagement.",
    role: ["Analytics review", "Session recording analysis", "UX audit", "Reporting", "Recommendations"],
  },
  {
    slug: "healthcare-landing-pages",
    related: [{ href: "/work/healthcare-website-redesign/", text: "Healthcare website redesign: product pages and the purchase path on a wellness site" }],
    kind: "landing",
    category: "Landing page development",
    title: "Healthcare landing pages & responsive improvements",
    industry: "Medical & healthcare",
    platform: "WordPress",
    tools: ["Oxygen Builder", "CSS", "Responsive design"],
    overview:
      "Improved a clinic's service landing pages: responsive layouts, page structure, service presentation and booking calls to action.",
    challenges: [
      "Mobile navigation took up too much of the screen.",
      "Layouts needed better responsive behaviour.",
      "Header and footer needed refinement.",
      "Sections needed better spacing and consistency.",
      "Booking options and calls to action needed better placement.",
    ],
    solutions: [
      "Developed and updated service landing pages.",
      "Improved header and footer layouts.",
      "Fixed responsive design issues.",
      "Made CSS layout improvements.",
      "Adjusted section spacing and content presentation.",
      "Improved call-to-action placement.",
      "Reviewed mobile and tablet layouts.",
      "Found further optimization opportunities through page testing.",
    ],
    outcome:
      "Better structured, more responsive service pages and a consistent experience across screen sizes.",
    role: ["Landing page development", "Responsive CSS", "UI/UX implementation", "Website testing", "Troubleshooting"],
  },
  {
    slug: "technical-seo-website-structure",
    related: [{ href: "/blog/discovered-currently-not-indexed/", text: "Guide: Discovered – currently not indexed, and how to fix it" }, { href: "/blog/wordpress-301-redirects/", text: "Guide: 301 redirects in WordPress without redirect chains" }],
    kind: "seo",
    category: "Technical SEO",
    title: "Technical SEO & website structure improvements",
    industry: "Home services & energy",
    platform: "WordPress",
    tools: ["AIOSEO", "Google Search Console", "WordPress"],
    overview:
      "Improved site structure, service page content, SEO setup and technical elements to support search visibility and usability.",
    seoDescription:
      "Technical SEO for a home services website on WordPress: restructured service pages, new titles and meta descriptions, internal linking and a technical review.",
    challenges: [
      "Service pages needed better content structure.",
      "SEO metadata needed improvement.",
      "Content and page organization needed refinement.",
      "Images and page elements needed optimization.",
      "Technical issues needed review.",
    ],
    solutions: [
      "Restructured service pages.",
      "Wrote SEO titles and meta descriptions.",
      "Reorganized page content.",
      "Reviewed image optimization opportunities.",
      "Improved internal navigation and linking.",
      "Reviewed technical SEO elements.",
      "Identified further search optimization opportunities.",
    ],
    outcome: "Cleaner site structure and better SEO implementation across selected pages.",
    role: ["Technical SEO", "On-page optimization", "WordPress development", "Content structure", "Website audit"],
  },
  {
    slug: "smart-media-optimizer-plugin",
    kind: "plugin",
    category: "Custom development",
    title: "Smart Media Optimizer, a WordPress plugin",
    platform: "WordPress",
    tools: ["PHP", "WordPress APIs", "Image optimization"],
    overview:
      "A WordPress plugin that makes image compression, format conversion and media library cleanup simple.",
    seoDescription:
      "Smart Media Optimizer, a WordPress plugin I built: automatic WebP conversion, bulk image compression, unused image detection and media library cleanup.",
    challenges: [
      "Large images are one of the most common reasons WordPress sites load slowly.",
      "Site owners need compression, conversion and cleanup in one place.",
    ],
    solutionsHeading: "Features",
    solutions: [
      "Automatic WebP conversion",
      "Bulk image optimization",
      "Smart image compression",
      "Image size reduction",
      "Cache cleaning",
      "Unused image detection",
      "Media library cleanup",
    ],
    outcome: "A custom plugin focused on smaller images and simpler media optimization in WordPress.",
    role: ["Plugin development", "WordPress customization", "PHP implementation", "Media optimization"],
  },
];

// My own products, kept apart from client work.
export type Project = {
  name: string;
  status: "Live" | "Built" | "In development";
  tagline: string;
  points: string[];
  stack: string[];
  art: string;
  /** Address shown in the browser frame around the picture. */
  host: string;
  /** Real screenshots of the live tool, shown in turn on hover. Without them the drawn art
   *  is shown and labelled as an illustration. */
  shots?: { src: string; alt: string }[];
  link?: { href: string; label: string; external?: boolean };
};

export const projects: Project[] = [
  {
    name: "PerfPilot",
    status: "Live",
    tagline:
      "A free speed testing tool that finds out why a website is slow, then explains it to the person who owns it.",
    points: [
      "Runs a Lighthouse audit on any page, for phone or desktop",
      "Ranks fixes by what visitors actually feel",
      "Shows where each fix lives on WordPress, Shopify, Kajabi, Webflow and more",
      "Client-ready reports, plus a command-line version for many sites",
    ],
    stack: ["Lighthouse", "Vercel", "CLI"],
    art: "/art/project-perfpilot.svg",
    host: "perfpilot-tool.vercel.app",
    // Screenshots of the live tool, 28 Dec 2026. The report is PerfPilot's own sample
    // audit of a made-up site, so no real client appears.
    shots: [
      { src: "/shots/perfpilot-home", alt: "PerfPilot home page: a box to enter the page to test, Phone or Desktop, and Run audit" },
      { src: "/shots/perfpilot-report", alt: "A PerfPilot sample report: speed score 38, with the main content showing at 5.4 seconds on a phone" },
    ],
    link: { href: "https://perfpilot-tool.vercel.app/", label: "Open PerfPilot", external: true },
  },
  {
    name: "Smart Media Optimizer",
    status: "Built",
    tagline: "A WordPress plugin that makes image compression, WebP conversion and media cleanup simple.",
    points: [
      "Automatic WebP conversion and bulk optimization",
      "Smart compression and size reduction",
      "Finds unused images and cleans up the media library",
    ],
    stack: ["PHP", "WordPress APIs"],
    art: "/art/case-plugin.svg",
    host: "wp-admin · Media",
    link: { href: "/work/smart-media-optimizer-plugin", label: "See the plugin" },
  },
  {
    name: "Nexa AI",
    status: "In development",
    tagline:
      "An AI chatbot plugin for WordPress that answers visitors from the business's own information and captures leads.",
    points: [
      "Business information manager and a knowledge base with WooCommerce sync",
      "Lead capture forms built into the chat",
      "Appearance builder to match any site",
      "Several AI providers, with replies that stream in as they are written",
    ],
    stack: ["PHP", "WordPress", "JavaScript", "AI APIs"],
    art: "/art/project-nexa.svg",
    host: "wp-admin · Nexa AI",
  },
];

export const skills = [
  { group: "Platforms", items: ["WordPress", "Elementor", "Elementor Pro", "Divi", "Brizy", "Oxygen Builder", "Shopify", "Kajabi", "Squarespace", "Webflow"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Responsive design", "UI/UX implementation"] },
  { group: "Backend", items: ["PHP", "Python", "Flask", "WordPress customization", "Custom plugins"] },
  { group: "Database", items: ["MySQL", "SQLite"] },
  { group: "SEO & performance", items: ["Technical SEO", "On-page SEO", "AIOSEO", "Search Console", "Core Web Vitals", "PageSpeed", "WebP"] },
  { group: "Analytics & tracking", items: ["Google Tag Manager", "GA4", "DataLayer", "Microsoft Clarity", "Lucky Orange", "Hotjar"] },
  { group: "Tools", items: ["VS Code", "GitHub", "Cloudflare", "GoDaddy"] },
  { group: "AI-assisted development", items: ["ChatGPT", "Claude", "Cursor", "Grok"] },
];

export const experience = {
  title: "Web Developer",
  where: "Digital marketing & web development agency",
  summary:
    "Client website projects covering development, redesign, technical optimization, SEO, analytics and ongoing maintenance.",
  responsibilities: [
    "Develop and maintain business websites on WordPress and other CMS platforms.",
    "Build responsive pages and landing pages with Elementor, Divi and other builders.",
    "Improve e-commerce product pages and purchase flows.",
    "Optimize speed and mobile responsiveness.",
    "Implement technical SEO and on-page improvements.",
    "Configure Google Tag Manager and GA4, tracking forms, calls, emails and WhatsApp clicks.",
    "Troubleshoot plugin conflicts, layout bugs and integration problems.",
    "Run website audits and write technical recommendations.",
    "Work with designers, SEO teams, managers and clients.",
    "Test changes across desktop, tablet and mobile.",
  ],
};

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "Emaan Institute, Karachi",
  note: "In progress. Building a stronger base in software development alongside client work.",
  projects: ["Online food ordering system", "Web engineering projects", "Database development", "Web application development", "Computer graphics and programming"],
};

export const confidentiality =
  "The projects in this portfolio are anonymized to respect client confidentiality. Project names, business identities and sensitive details have been left out or generalized. Each case study shows my own technical contribution.";
