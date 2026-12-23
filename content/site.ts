// Everything the site says lives in this file.
// Edit the text here; the pages and components read from it.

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
  // The one line under the heading on the home page. Kept short on purpose.
  lead: "I make WordPress, Shopify and Kajabi sites load fast, rank on Google and track every lead.",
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

export const services: { title: string; text: string; items: string[]; page?: string }[] = [
  {
    title: "Website development",
    text: "Responsive, user-friendly business websites on modern CMS platforms and builders.",
    items: ["WordPress websites", "Elementor & Divi", "Landing pages", "Website redesign", "Website maintenance"],
  },
  {
    title: "E-commerce development",
    text: "Online stores focused on product presentation, usability and a clear path to purchase.",
    items: ["Shopify stores", "WooCommerce", "Product page design", "Checkout integration", "Store responsiveness"],
  },
  {
    title: "Technical SEO",
    page: "technical-seo",
    text: "Technical and on-page improvements that give a site a cleaner structure for search engines.",
    items: ["On-page SEO", "Technical SEO audits", "Metadata", "Site structure", "SEO landing pages"],
  },
  {
    title: "Performance optimization",
    page: "wordpress-speed-optimization",
    text: "Finding what slows a site down and fixing what can be fixed.",
    items: ["PageSpeed audits", "Image compression & WebP", "CSS optimization", "Script optimization", "Core Web Vitals"],
  },
  {
    title: "Analytics & conversion tracking",
    page: "ga4-conversion-tracking",
    text: "Tracking that measures the interactions that matter: leads, calls, emails and WhatsApp clicks.",
    items: ["Google Tag Manager", "GA4 events", "Form tracking", "Click tracking", "DataLayer", "Microsoft Clarity"],
  },
  {
    title: "Website troubleshooting",
    text: "Tracking down and fixing what breaks functionality, layouts and integrations.",
    items: ["WordPress bug fixes", "Responsive fixes", "Plugin conflicts", "CSS & JavaScript fixes", "Integration issues"],
  },
];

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
  challenges: string[];
  solutions: string[];
  solutionsHeading?: string;
  results?: { metric: string; before: string; after: string; beforeValue: number; afterValue: number; lowerIsBetter: boolean }[];
  events?: string[];
  reviewed?: string[];
  outcome: string;
  role: string[];
  // Real before/after screenshots (e.g. PageSpeed reports), saved in public/proof/.
  // Blur or crop out anything that names the client. Hidden while empty.
  screenshots?: { before: string; after: string; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "healthcare-website-redesign",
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
    ],
    outcome:
      "A more consistent product page experience, with better responsive behaviour and a clearer path to purchase.",
    role: ["Website development", "Product implementation", "UI/UX improvements", "Responsive design", "SEO setup", "Checkout integration"],
  },
  {
    slug: "website-performance-optimization",
    kind: "speed",
    category: "Performance optimization",
    title: "Website performance optimization & technical audit",
    industry: "Renewable energy",
    platform: "WordPress",
    tools: ["PageSpeed Insights", "WordPress", "CSS", "Cloudflare"],
    overview:
      "Worked on the mobile performance of a business website through a technical audit, image optimization, script changes and fewer page requests.",
    challenges: [
      "Low mobile PageSpeed score.",
      "Slow Largest Contentful Paint.",
      "Too many requests per page.",
      "Heavy images and third-party scripts slowing the load.",
      "Plugins and external widgets adding weight.",
    ],
    solutions: [
      "Reviewed installed plugins and found optimization opportunities.",
      "Optimized website images.",
      "Improved CSS loading.",
      "Delayed non-critical tracking scripts.",
      "Preloaded the hero image.",
      "Optimized the external reviews widget.",
      "Cut unnecessary page requests.",
      "Reviewed possible performance and security risks.",
    ],
    results: [
      { metric: "Mobile PageSpeed score", before: "58", after: "60", beforeValue: 58, afterValue: 60, lowerIsBetter: false },
      { metric: "Largest Contentful Paint", before: "12.0 s", after: "9.1 s", beforeValue: 12.0, afterValue: 9.1, lowerIsBetter: true },
      { metric: "First Contentful Paint", before: "2.0 s", after: "1.5 s", beforeValue: 2.0, afterValue: 1.5, lowerIsBetter: true },
      { metric: "Page requests", before: "~100", after: "72", beforeValue: 100, afterValue: 72, lowerIsBetter: true },
    ],
    outcome:
      "Fewer page requests and better recorded loading metrics. More work is still needed to bring LCP into the good range.",
    role: ["Technical audit", "WordPress optimization", "Image optimization", "CSS improvements", "Performance troubleshooting"],
  },
  {
    slug: "conversion-tracking-implementation",
    kind: "tracking",
    category: "Analytics & tracking",
    title: "Website conversion tracking implementation",
    industry: "Real estate & digital marketing",
    platform: "WordPress",
    tools: ["Google Tag Manager", "GA4", "DataLayer", "JavaScript"],
    overview:
      "Set up conversion tracking to measure leads and every way visitors get in touch.",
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
    kind: "store",
    category: "E-commerce development",
    title: "E-commerce website development & improvements",
    industry: "Product rental & e-commerce",
    platform: "WordPress",
    tools: ["Elementor", "WooCommerce", "CSS"],
    overview:
      "Developed and improved a product rental store, focusing on product presentation, booking, navigation and responsive usability.",
    challenges: [
      "Product pages needed better visual presentation.",
      "Product galleries needed refinement.",
      "Add-to-cart behaviour needed troubleshooting.",
      "Navigation and service pages needed work.",
      "Booking and product information needed clearer organization.",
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
    ],
    outcome:
      "Better product presentation, navigation and functionality across the pages customers use most.",
    role: ["E-commerce development", "WordPress implementation", "Product page design", "Troubleshooting", "Responsive improvements"],
  },
  {
    slug: "user-behavior-analysis-ux-audit",
    kind: "ux",
    category: "Analytics & UX research",
    title: "User behavior analysis & UX audit",
    industry: "E-commerce & consumer products",
    tools: ["Microsoft Clarity", "Lucky Orange", "Analytics reporting"],
    overview:
      "Analyzed how visitors use an online store's key pages to find usability problems.",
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
    kind: "seo",
    category: "Technical SEO",
    title: "Technical SEO & website structure improvements",
    industry: "Home services & energy",
    platform: "WordPress",
    tools: ["AIOSEO", "Google Search Console", "WordPress"],
    overview:
      "Improved site structure, service page content, SEO setup and technical elements to support search visibility and usability.",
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
    link: { href: "https://perfpilot-eight.vercel.app/", label: "Open PerfPilot", external: true },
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
