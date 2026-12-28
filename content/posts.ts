// Blog articles. Each one is plain data: the pages in app/blog read from here.
// Inline formatting inside text: **bold** and [link text](/path or https://...).

// fig: an explainer picture from public/art/blog/<slug>-<name>.svg (drawn by scripts/generate-blog-art.mjs).
// ext "webp": a real screenshot at public/art/blog/<slug>-<name>.webp instead of a drawing.
export type Figure = { fig: string; w: number; h: number; alt: string; caption?: string; ext?: "svg" | "webp" };
export type Block = string | { ul: string[] } | { ol: string[] } | { tip: string } | { code: string } | Figure;

// Each post has a cover at /art/blog/<slug>.svg and a share picture at /art/blog/<slug>-og.png.
// Posts whose cover is a real screenshot (<slug>.webp, made from the live tool) instead of a drawing.
const screenshotCovers = new Set(["google-analytics-4-setup", "track-leads-with-ga4-and-google-tag-manager"]);
export const coverOf = (slug: string) => `/art/blog/${slug}.${screenshotCovers.has(slug) ? "webp" : "svg"}`;
export const ogOf = (slug: string) => `/art/blog/${slug}-og.png`;
export const figSrc = (slug: string, name: string, ext: "svg" | "webp" = "svg") => `/art/blog/${slug}-${name}.${ext}`;

export type Post = {
  slug: string;
  title: string;
  description: string; // used for the meta description and the blog list
  date: string; // YYYY-MM-DD
  updated?: string;
  minutes: number;
  tags: string[];
  intro: string[];
  coverAlt: string;
  sections: { h: string; blocks: Block[] }[];
  faqs?: { q: string; a: string }[]; // shown as "Questions" at the end, with FAQPage schema
};

export const posts: Post[] = [
  {
    slug: "google-analytics-4-setup",
    coverAlt: "Google Analytics 4 setup: an account, a property and a web data stream connected to a website, with the first visits arriving in the Realtime report",
    title: "Google Analytics 4 setup: a step-by-step guide for small business websites",
    description:
      "A step-by-step Google Analytics 4 setup for small business websites: account, property, data stream, installing the tag, the settings to change on day one and how to test it.",
    date: "2026-12-30",
    minutes: 8,
    tags: ["GA4", "Tracking"],
    intro: [
      "Google Analytics 4 (GA4) is free, and setting it up takes about half an hour. The part most sites get wrong isn't the install, it's the handful of settings nobody changes afterwards, which quietly throw away data or count your own visits as customers.",
      "This is the GA4 setup I use on client sites, from an empty account to a property you can trust. Once it's in place, my guide to [tracking leads and conversions with Google Tag Manager](/blog/track-leads-with-ga4-and-google-tag-manager/) covers forms, calls and bookings.",
    ],
    sections: [
      {
        h: "Before you start",
        blocks: [
          {
            ul: [
              "A Google account you will keep. Use a business account rather than a developer's or an agency's personal one, and add others as users later.",
              "Access to your website, or to Google Tag Manager if it's already installed.",
              "Your business time zone and currency. GA4 uses them for every report.",
            ],
          },
        ],
      },
      {
        h: "1. Create the account and property",
        blocks: [
          {
            ol: [
              "Go to analytics.google.com and open **Admin**, then **Create > Account**. Name it after your business.",
              "Create a **property** inside it, usually one per website. Set the reporting time zone and currency carefully, because changing them later doesn't fix older data.",
              "Answer the business details and objectives questions. They only change which reports GA4 shows you first.",
            ],
          },
        ],
      },
      {
        h: "2. Add a web data stream",
        blocks: [
          "A data stream is where the data comes from. Choose **Web**, enter your website's address and give the stream a plain name.",
          "Leave **enhanced measurement** switched on. It records page views, scrolls, outbound clicks, site search, video plays and file downloads without any extra work.",
          { fig: "enhanced", ext: "webp", w: 825, h: 356, alt: "GA4 web stream settings with enhanced measurement switched on, measuring page views, scrolls, outbound clicks and four more", caption: "Enhanced measurement, on by default. This is my own portfolio's stream." },
          "Copy the **Measurement ID**. It starts with `G-` and is what connects your site to this property.",
          { fig: "stream", ext: "webp", w: 950, h: 327, alt: "GA4 web stream details showing the stream name, stream URL, stream ID and the Measurement ID that starts with G-", caption: "The Measurement ID is in the web stream details." },
        ],
      },
      {
        h: "3. Install the Google tag, one way only",
        blocks: [
          "There are three common ways to put GA4 on a site. Pick one and only one:",
          {
            ul: [
              "**Google Tag Manager:** the best choice if you'll track leads. Add a Google tag with your Measurement ID, firing on all pages, and publish.",
              "**A WordPress plugin:** Google's Site Kit plugin connects GA4 without touching code.",
              "**The code itself:** paste the Google tag snippet from the data stream into the `<head>` of every page, or your theme's header setting.",
            ],
          },
          "The most common mistake I find in audits is two of these at once, for example a theme setting and Tag Manager. Every visit is then counted twice and the numbers look better than they are.",
        ],
      },
      {
        h: "4. Change these settings on day one",
        blocks: [
          "These are under **Admin**. None of them is switched on by default, and most can't fix data that has already been collected:",
          {
            ol: [
              "**Data retention:** under Data collection and modification, change **Event data** retention from 2 months to 14 months, so you can compare this year with last year in explorations.",
              "**Internal traffic:** in your data stream, open Configure tag settings, then Define internal traffic, and add your office IP address. Then go to **Data filters** and change the Internal Traffic filter from Testing to **Active**.",
              "**Unwanted referrals:** in the same tag settings, list payment pages such as PayPal or Stripe checkout, so customers who come back from paying aren't counted as new visits from those sites.",
              "**Search Console link:** under Product links, link your Search Console property, so search queries sit next to your visits and leads.",
              "**Google Ads link:** if you run ads, link the Ads account under Product links too.",
            ],
          },
          { fig: "retention", ext: "webp", w: 905, h: 425, alt: "GA4 data retention settings with event data retention still on the default of 2 months", caption: "Event data retention starts at 2 months. Change it to 14." },
          { fig: "filters", ext: "webp", w: 920, h: 225, alt: "GA4 data filters page with the Internal Traffic filter still in the Testing state", caption: "The Internal Traffic filter starts in Testing, so it doesn't remove anything yet." },
          "If your visitors come from the EU or the UK, you also need a cookie banner that supports Google's Consent Mode, so GA4 respects each visitor's choice.",
        ],
      },
      {
        h: "5. Check that it works",
        blocks: [
          {
            ol: [
              "Open your site in another browser tab and check that the visit appears in GA4's **Realtime** report within a minute or two.",
              "Use **Tag Assistant** to confirm the Google tag fires once per page, not twice.",
              "Turn on debug mode in Tag Assistant and watch the events arrive in **DebugView**.",
            ],
          },
          "If nothing shows up, the usual causes are the wrong Measurement ID, a cache plugin serving old pages without the tag, or a consent banner blocking GA4 until someone accepts.",
        ],
      },
      {
        h: "Next: track the actions that matter",
        blocks: [
          "Out of the box, GA4 tells you how many people visited. It doesn't tell you who became a lead. The next step is to send form submissions, phone and email clicks and bookings as events and mark them as key events, which my [GA4 and Google Tag Manager lead tracking guide](/blog/track-leads-with-ga4-and-google-tag-manager/) walks through.",
          { tip: "I set up GA4 and Google Tag Manager for clients. If you'd like yours checked, start with a [free website audit](/free-audit/)." },
        ],
      },
    ],
    faqs: [
      {
        q: "Is Google Analytics 4 free?",
        a: "Yes. The standard version of GA4 is free. Google sells a paid version, Analytics 360, for large companies with very high traffic.",
      },
      {
        q: "How long does GA4 take to show data?",
        a: "The Realtime report shows visits within a minute or two. The standard reports can take up to a day or two to fill in for new data.",
      },
      {
        q: "Should I install GA4 with Google Tag Manager or a plugin?",
        a: "Use Google Tag Manager if you want to track forms, calls and bookings, because you will need it for those anyway. A plugin like Site Kit is fine for basic visit numbers. Don't use both at once.",
      },
    ],
  },
  {
    slug: "wordpress-seo-checklist",
    coverAlt: "WordPress SEO checklist: a WordPress settings screen with search visibility, permalinks and sitemap ticked, next to a search result",
    title: "WordPress SEO checklist: 12 settings to check on your site",
    description:
      "A WordPress SEO checklist: the settings, plugin options and page checks that help Google crawl, index and understand a WordPress site, in the order I check them.",
    date: "2026-12-27",
    minutes: 8,
    tags: ["SEO", "WordPress"],
    intro: [
      "WordPress is a good platform for SEO, but a few default settings, theme choices and plugin options can quietly hold a site back. Most of them take minutes to fix once you know where to look.",
      "This is the WordPress SEO checklist I go through on client sites. It covers the WordPress side of technical SEO; for the general checklist that applies to any platform, see my [technical SEO audit checklist](/blog/technical-seo-checklist-small-business/).",
    ],
    sections: [
      {
        h: "1. Make sure search engines are allowed in",
        blocks: [
          "Go to **Settings > Reading** and check that **Discourage search engines from indexing this site** is unticked. It is often switched on while a site is being built and forgotten at launch.",
          { fig: "settings", w: 720, h: 440, alt: "WordPress SEO settings to check: search engine visibility under Settings > Reading, post name permalinks and one SEO plugin with its XML sitemap", caption: "Three WordPress settings worth checking first." },
        ],
      },
      {
        h: "2. Use clean permalinks",
        blocks: [
          "Under **Settings > Permalinks**, choose **Post name** so URLs read like `/services/technical-seo/` instead of `/?p=123`. Short, readable URLs are easier to share and to understand in search results.",
          "On an existing site, changing the permalink structure changes every URL. Only do it with redirects from the old URLs in place, or leave it as it is.",
        ],
      },
      {
        h: "3. Run one SEO plugin, not two",
        blocks: [
          "Yoast SEO, Rank Math and All in One SEO all do similar jobs: titles, meta descriptions, sitemaps and schema. Pick one. Two SEO plugins usually means two sets of meta tags and two sitemaps that disagree with each other.",
        ],
      },
      {
        h: "4. Check your XML sitemap",
        blocks: [
          "WordPress has made a basic sitemap at `/wp-sitemap.xml` since version 5.5, and SEO plugins usually replace it with their own. Open the one your site uses and check it lists your real pages and posts, not test pages or empty archives.",
          "Then submit it in Google Search Console under **Sitemaps**.",
        ],
      },
      {
        h: "5. Write titles and meta descriptions for key pages",
        blocks: [
          "Your SEO plugin sets default title templates, such as `Page title | Site name`. That is fine for most posts, but write your own for the home page, service pages and other pages you want to rank: what the page is, the main search phrase and a reason to click.",
        ],
      },
      {
        h: "6. Keep thin archive pages out of search",
        blocks: [
          "WordPress creates extra pages for tags, categories, authors, dates and image attachments. Most of them add nothing for searchers.",
          { fig: "noindex", w: 720, h: 420, alt: "Which WordPress pages to index and which to noindex: pages, posts and useful categories indexed; tag, author, date and attachment archives kept out of search", caption: "Index the pages people search for, and keep thin archives out." },
          {
            ul: [
              "Set tag, date and, on a single-author site, author archives to **noindex** in your SEO plugin.",
              "Keep category pages indexed only if they are useful landing pages with a description.",
              "Newer WordPress installs turn attachment pages off. On older sites, have your SEO plugin redirect attachment URLs to the file or the parent post.",
            ],
          },
        ],
      },
      {
        h: "7. Check the heading structure your theme outputs",
        blocks: [
          "Each page should have one clear H1 that matches what it is about. Some themes wrap the site logo or name in an H1 on every page, or use headings for widget titles in the sidebar. View a few pages with a browser extension or the page source and fix the template if needed.",
        ],
      },
      {
        h: "8. Give images alt text and sensible sizes",
        blocks: [
          "Describe each meaningful image in its alt text, in plain words. It helps people using screen readers and helps Google understand the image. Upload images close to the size they are shown at, and use WebP where you can; WordPress has supported WebP uploads since version 5.8.",
        ],
      },
      {
        h: "9. Link your pages together",
        blocks: [
          "Link from blog posts to the related service page, and from service pages to helpful posts, with descriptive link text. Make sure every important page can be reached from the menu or within a couple of clicks of the home page.",
        ],
      },
      {
        h: "10. Add structured data that matches the page",
        blocks: [
          "SEO plugins add basic schema for your organisation and articles. A local business should add LocalBusiness details that match its Google Business Profile; I explain how in [how to add local business schema to a WordPress site](/blog/localbusiness-schema-wordpress/). Test the result in Google's Rich Results Test.",
        ],
      },
      {
        h: "11. Fix speed and Core Web Vitals",
        blocks: [
          "A slow site makes every other fix count for less. Page caching, sensible image sizes and fewer heavy scripts make the biggest difference. Start with [why is my WordPress site slow?](/blog/why-is-my-wordpress-site-slow/).",
        ],
      },
      {
        h: "12. Use one domain version and redirect old URLs",
        blocks: [
          "Your site should load on one version only: https, with or without www. The others should redirect to it. When you delete or rename a page, add a 301 redirect from the old URL with a redirect plugin or your SEO plugin, so links and rankings carry over.",
        ],
      },
      {
        h: "Then keep an eye on Search Console",
        blocks: [
          { fig: "checklist", w: 720, h: 420, alt: "The 12-point WordPress SEO checklist: search visibility, permalinks, one SEO plugin, sitemap, titles, thin archives, headings, image alt text, internal links, schema, speed and redirects", caption: "The whole WordPress SEO checklist on one page." },
          "Plugin updates and redesigns can undo any of these settings, so check the Pages report in Search Console every month. If you'd like this done for you, see my [technical SEO services](/services/technical-seo/).",
          { tip: "Want me to run this checklist on your site? Start with a [free website audit](/free-audit/)." },
        ],
      },
    ],
  },
  {
    slug: "localbusiness-schema-wordpress",
    coverAlt: "LocalBusiness schema for WordPress: a map pin and business details connected to structured data code and a search result",
    title: "How to add local business schema to a WordPress site",
    description:
      "A practical guide to local business schema (LocalBusiness structured data) on WordPress: which type to pick, the properties that matter, and how to add and test it.",
    date: "2026-12-23",
    minutes: 8,
    tags: ["SEO", "WordPress", "Schema"],
    intro: [
      "If you run a local business, you want Google to know exactly who you are, where you are and when you're open. LocalBusiness schema is a small block of structured data that tells search engines those facts in a format they read directly.",
      "It won't put you at the top of Google Maps on its own, but it removes guesswork, and it takes less than an hour to set up properly on WordPress. Here is how I do it.",
    ],
    sections: [
      {
        h: "What LocalBusiness schema does, and what it doesn't",
        blocks: [
          "Structured data (also called schema markup) is code in your page, usually in JSON-LD format, that describes the page in a fixed vocabulary from schema.org. LocalBusiness is the part of that vocabulary for businesses with a physical location or a service area.",
          {
            ul: [
              "**It does:** confirm your business name, address, phone number, opening hours and website in a format search engines don't have to interpret.",
              "**It does:** help Google connect your website with the same business elsewhere, such as your social profiles.",
              "**It doesn't:** replace your Google Business Profile. The map results are driven mainly by that profile, your reviews and how close the searcher is.",
              "**It doesn't:** guarantee any special search feature. Google decides what to show.",
            ],
          },
        ],
      },
      {
        h: "1. Pick the most specific type",
        blocks: [
          "LocalBusiness has many more specific types, such as `Dentist`, `Plumber`, `Restaurant`, `LegalService` or `HomeAndConstructionBusiness`. Use the most specific one that truly describes the business. If nothing fits, plain `LocalBusiness` is fine.",
          "Check the full list on schema.org before you guess. A wrong type is worse than a general one.",
        ],
      },
      {
        h: "2. Fill in the properties that matter",
        blocks: [
          "Google's documentation asks for a **name** and an **address**. The rest are recommended, and worth adding when they're true for the business:",
          { fig: "fields", w: 720, h: 460, alt: "LocalBusiness schema properties mapped from a business card: name, address, telephone, url, opening hours, geo coordinates, image, price range and sameAs", caption: "Each fact on your contact page has a matching schema property." },
          {
            ul: [
              "**address** as a `PostalAddress`, with street, city, region, postal code and country.",
              "**telephone** in international format, such as +92 for Pakistan.",
              "**url** for the page that represents the business, usually the home page or the location page.",
              "**openingHoursSpecification** with days, opening and closing times. Update it for holidays and changes.",
              "**geo** with latitude and longitude, taken from Google Maps.",
              "**image** and **logo** pointing to real images on your site.",
              "**priceRange**, for example $$, if it helps customers.",
              "**sameAs** listing your official social and directory profiles.",
            ],
          },
        ],
      },
      {
        h: "3. See what the code looks like",
        blocks: [
          "This is a trimmed example for a made-up plumber. The values are placeholders, so replace every one with the business's real details:",
          {
            code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Plumber",
  "name": "Example Plumbing",
  "url": "https://www.example.com/",
  "telephone": "+1-555-0100",
  "image": "https://www.example.com/images/van.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Example Street",
    "addressLocality": "Springfield",
    "postalCode": "00000",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "08:00",
    "closes": "17:00"
  }]
}
</script>`,
          },
        ],
      },
      {
        h: "4. Add it to WordPress from one place only",
        blocks: [
          "There are two common ways to add the markup. Choose one and stick with it:",
          {
            ul: [
              "**An SEO plugin.** Rank Math has a Local SEO setting, and Yoast offers a Local SEO add-on. You fill in a form and the plugin outputs the schema for you.",
              "**A code snippet.** Paste the JSON-LD into a snippet plugin set to load in the page head, or print it from a child theme with the `wp_head` hook. This gives you full control.",
            ],
          },
          { fig: "where", w: 720, h: 420, alt: "Adding LocalBusiness schema in WordPress from one source: an SEO plugin or a code snippet, not both, to avoid duplicate or conflicting markup", caption: "Two sources usually means two conflicting versions of your business." },
          "Before adding anything, check what your theme and plugins already output. View the page source and search for `application/ld+json`, or run the page through the Rich Results Test. Many themes and SEO plugins add Organization or LocalBusiness markup by default.",
        ],
      },
      {
        h: "5. Match your Google Business Profile exactly",
        blocks: [
          "Your business name, address and phone number should be written the same way in the schema, on the page itself and in your Google Business Profile. Small differences, such as an old phone number or a different suite number, send mixed signals.",
          "The details in your markup should also be visible on the page. If the schema says you open at 8am, your contact page should say so too.",
        ],
      },
      {
        h: "6. Test it, then test it again after changes",
        blocks: [
          { fig: "test", w: 720, h: 380, alt: "Testing LocalBusiness schema: run the Rich Results Test, check the Schema Markup Validator, then compare the details with the Google Business Profile", caption: "Test every time you change theme, plugin or business details." },
          {
            ol: [
              "Run the page through Google's **Rich Results Test** and fix any errors it reports.",
              "Check it in the **Schema Markup Validator** at validator.schema.org, which checks against the full schema.org vocabulary.",
              "Compare every value with your Google Business Profile.",
              "In Search Console, use URL Inspection to confirm Google can crawl the page.",
            ],
          },
        ],
      },
      {
        h: "Common mistakes to avoid",
        blocks: [
          {
            ul: [
              "**Adding your own reviews as star ratings.** Google doesn't show review stars for reviews a business publishes about itself in LocalBusiness or Organization markup.",
              "**Two plugins outputting schema** with different names or addresses.",
              "**Opening hours that are out of date** after a change or a holiday.",
              "**One block for several locations.** Give each location its own page with its own markup.",
              "**Marking up details that aren't on the page.**",
            ],
          },
        ],
      },
      {
        h: "Where it fits in your SEO",
        blocks: [
          "Schema is one part of technical SEO. Make sure the basics are in place too, from indexing and sitemaps to titles and internal links. My [technical SEO audit checklist for small business websites](/blog/technical-seo-checklist-small-business/) covers them, and if you'd like it set up for you, see my [technical SEO service](/services/technical-seo/).",
          { tip: "Not sure what structured data your site already has? A [free website audit](/free-audit/) includes a schema check along with speed and tracking." },
        ],
      },
    ],
  },
  {
    slug: "speed-up-elementor-website",
    coverAlt: "Speeding up an Elementor website: deeply nested page builder blocks slimmed down next to a speed gauge moving into the fast zone",
    title: "How to speed up an Elementor website: 8 fixes that work",
    description:
      "Practical ways to make an Elementor site faster: performance settings, containers, the hero image, fonts, addon plugins, caching and script delay.",
    date: "2026-12-21",
    minutes: 8,
    tags: ["WordPress", "Elementor", "Speed"],
    intro: [
      "Elementor makes it easy to build good-looking pages, and just as easy to build slow ones. Every widget, wrapper, font and addon adds a little weight, and on a phone over mobile data it adds up fast.",
      "The good news is that most Elementor sites can get much faster without a rebuild. These are the fixes I work through, roughly in order of how much they usually help.",
    ],
    sections: [
      {
        h: "Why Elementor pages get heavy",
        blocks: [
          "A page builder has to turn drag-and-drop layouts into HTML, CSS and JavaScript that work for every possible design. That flexibility has a cost:",
          {
            ul: [
              "**Deep HTML.** Older layouts wrap every widget in a section, a column and several extra containers, so the page structure (the DOM) gets large.",
              "**More CSS and JavaScript.** Widgets, motion effects and popups each bring their own files.",
              "**Fonts and icons.** Google Fonts and icon libraries are easy to add and easy to forget.",
              "**Addon packs.** Extra widget plugins often load their files on every page, used or not.",
            ],
          },
          "None of this means Elementor can't be fast. It means you have to be deliberate.",
        ],
      },
      {
        h: "1. Measure before you change anything",
        blocks: [
          "Run your home page and one or two key landing pages through PageSpeed Insights on mobile, and note the Performance score, Largest Contentful Paint (LCP) and Total Blocking Time. Check which element PageSpeed names as the LCP element. On Elementor sites it is very often the hero background image or the main heading.",
          "Write the numbers down, change one thing at a time, and test the same pages again. If you're not sure what the metrics mean, start with [Core Web Vitals explained in plain English](/blog/core-web-vitals-explained/).",
        ],
      },
      {
        h: "2. Turn on Elementor's performance features",
        blocks: [
          "Recent versions of Elementor include settings that reduce the code each page loads, under **Elementor > Settings** in the Features and Performance tabs. The exact names change between versions, but look for options that:",
          {
            ul: [
              "Output leaner HTML with fewer wrapper elements.",
              "Load widget CSS and JavaScript only on pages that use those widgets.",
              "Inline icons as SVG instead of loading a full icon font.",
              "Lazy-load background images further down the page.",
            ],
          },
          "Switch them on one at a time on a staging copy, check your key pages still look and work right, then use **Elementor > Tools > Regenerate CSS & Data** and clear your cache.",
        ],
      },
      {
        h: "3. Build with containers, not sections and columns",
        blocks: [
          "Elementor's Flexbox Containers replace the old section and column structure. A container can hold widgets directly, so the same layout needs far fewer nested elements.",
          { fig: "dom", w: 720, h: 440, alt: "Elementor sections and columns versus Flexbox Containers: the old structure nests each widget several levels deep, a container holds widgets directly", caption: "Containers produce a flatter page with fewer wrapper elements. (Illustration, not a real page.)" },
          "Converting a whole site is a bigger job, so start with templates used on many pages, such as the header, footer and main landing pages. Elementor has a converter that turns a section into a container, but check the result carefully afterwards.",
        ],
      },
      {
        h: "4. Fix the hero section first",
        blocks: [
          "The hero is usually the LCP element, so a slow hero means a slow page, whatever else you fix. Two Elementor habits make it worse:",
          {
            ul: [
              "**A large background image set in CSS.** The browser only finds it after the CSS has loaded. Use an Image widget for the main hero picture where the design allows, sized to how big it is actually shown, in WebP or AVIF, and never lazy-loaded.",
              "**An entrance animation on the heading or image.** Elements with entrance animations start hidden and only appear once Elementor's JavaScript runs, which can delay what the visitor sees. Keep animations off anything above the fold.",
            ],
          },
          { fig: "hero", w: 720, h: 440, alt: "Elementor hero section and LCP: a CSS background image with an entrance animation is found and shown late, an image widget without animation shows straight away", caption: "Make the main hero image easy for the browser to find, and let it appear without waiting for an animation." },
        ],
      },
      {
        h: "5. Cut fonts and icon libraries",
        blocks: [
          "Each Google Font family and weight is another file. Pick one or two families and only the weights you use, and set them once in Site Settings > Global Fonts instead of per widget.",
          {
            ul: [
              "Load Google Fonts from your own server. Newer Elementor versions have a setting for this, or a font plugin can do it.",
              "Use `font-display: swap` so text shows while fonts load.",
              "Turn off old Font Awesome 4 support if nothing on the site still needs it.",
            ],
          },
        ],
      },
      {
        h: "6. Remove addon widgets you don't use",
        blocks: [
          "Addon packs add dozens of extra widgets, and some load their scripts on every page. Most have a settings screen where you can switch off the widgets you don't use. If you only use one or two widgets from a pack, it may be simpler to rebuild those with Elementor's own widgets and remove the plugin.",
          "The same goes for motion effects, sticky elements and popups: each one is fine on its own, but a page with many of them runs a lot of JavaScript on load.",
        ],
      },
      {
        h: "7. Add page caching and delay non-essential scripts",
        blocks: [
          "Elementor doesn't cache pages itself, so pair it with a page cache: LiteSpeed Cache on LiteSpeed hosting, or a plugin such as WP Rocket, or your host's built-in cache. Run one page cache, not two.",
          "Delaying JavaScript until the visitor interacts can make a big difference to Total Blocking Time. Test carefully though: menus, sliders, tabs and popups depend on Elementor's frontend scripts, and delaying the wrong file can break them. If something stops working, exclude Elementor's frontend scripts from the delay.",
        ],
      },
      {
        h: "8. Keep the page itself simple",
        blocks: [
          "Hidden elements still load. A layout built twice, once for desktop and once for mobile with the other version hidden, sends both to every visitor. Use responsive settings on one layout instead. Long pages with many sliders, videos and embedded maps also add up; load videos and maps with a lightweight preview that only loads the player on click.",
        ],
      },
      {
        h: "Where to start",
        blocks: [
          { fig: "order", w: 720, h: 420, alt: "Order to speed up an Elementor site: measure, performance settings, hero and LCP, fonts and icons, addons, caching and script delay, containers, then measure again", caption: "Quick settings first, rebuild work like containers later, and measure the same pages after each change." },
          "If your site is slow for reasons outside Elementor, such as hosting or plugins, [Why is my WordPress site slow?](/blog/why-is-my-wordpress-site-slow/) covers the wider list. And if you'd rather have it done for you, see my [WordPress speed optimization service](/services/wordpress-speed-optimization/).",
          { tip: "Want to know what's slowing your Elementor site down? Start with a [free website audit](/free-audit/) and I'll go through it with you." },
        ],
      },
    ],
  },
  {
    slug: "why-is-my-wordpress-site-slow",
    coverAlt: "Why a WordPress site is slow: a browser network waterfall with long loading bars next to a speed gauge in the slow zone",
    title: "Why is my WordPress site slow? 10 common causes and how to fix them",
    description:
      "The usual reasons a WordPress site loads slowly, from hosting and caching to images, page builders and third-party scripts, and what to do about each one.",
    date: "2026-12-18",
    updated: "2026-12-29",
    minutes: 8,
    tags: ["WordPress", "Speed"],
    intro: [
      "A slow WordPress site costs you visitors before they read a word. People leave, search engines see a poor experience, and paid traffic gets more expensive.",
      "The good news: most slow WordPress sites are slow for the same handful of reasons. Here are the ten I run into most often when I audit sites, in roughly the order I check them.",
    ],
    sections: [
      {
        h: "1. The server takes too long to answer",
        blocks: [
          "Before the browser can draw anything, your server has to build and send the HTML. That wait is called **Time to First Byte (TTFB)**. On cheap shared hosting, or a server that rebuilds every page from the database on every visit, it can take a second or more on its own.",
          { ul: ["Check TTFB in PageSpeed Insights or your browser's Network tab.", "If it is consistently slow even for cached pages, the hosting plan is often the real limit."] },
        ],
      },
      {
        h: "2. No page caching",
        blocks: [
          "Without page caching, WordPress runs PHP and database queries for every visitor. A caching plugin saves a ready-made HTML copy and serves that instead.",
          "Use the cache that matches your server. On LiteSpeed hosting, LiteSpeed Cache works at the server level. On other hosts, a plugin such as WP Rocket or your host's built-in cache is usually the simplest choice. Run one page cache, not two.",
          { fig: "cache", w: 720, h: 470, alt: "How WordPress page caching works: without a cache PHP and database queries run for every visitor, with a cache a saved HTML copy is served", caption: "Page caching lets WordPress build a page once and serve the saved copy to every visitor." },
        ],
      },
      {
        h: "3. Images that are far too big",
        blocks: [
          "A 4000-pixel photo straight from a phone, shown in a 600-pixel box, is one of the most common problems I see. The browser downloads every byte of it.",
          { fig: "images", w: 720, h: 460, alt: "Oversized WordPress image: a 4000 pixel phone photo shown at 600 pixels, fixed by resizing, WebP or AVIF and lazy-loading below the fold", caption: "Resize, convert and lazy-load, but keep the hero image eager." },
          {
            ul: [
              "Resize images to the largest size they are actually shown at.",
              "Serve modern formats such as WebP or AVIF.",
              "Lazy-load images below the fold, but **not** the main image at the top of the page.",
            ],
          },
        ],
      },
      {
        h: "4. The main image loads late",
        blocks: [
          "The largest element visible on first load, often a hero image or heading, decides your **Largest Contentful Paint (LCP)**, one of the three [Core Web Vitals](/blog/core-web-vitals-explained/). If that image is lazy-loaded, set as a CSS background, or injected by a slider script, the browser finds it late.",
          "Load it as a normal image, give it `fetchpriority=\"high\"`, and preload it if your theme places it somewhere the browser can't discover early.",
        ],
      },
      {
        h: "5. Too much CSS and JavaScript up front",
        blocks: [
          "Themes and page builders often load every stylesheet and script on every page, whether it is used or not. Files in the page head that block rendering delay the first paint.",
          "Remove what isn't used, combine small files where it helps, defer scripts that aren't needed for the first view, and generate critical CSS for the top of the page.",
        ],
      },
      {
        h: "6. Third-party scripts",
        blocks: [
          "Chat widgets, review widgets, heat-mapping tools, ad pixels and embedded videos all load code from other servers. Each one adds requests and main-thread work you don't control.",
          "Keep the ones you really use, and delay the rest until the visitor interacts with the page. A YouTube embed can show a lightweight preview image and only load the player on click.",
        ],
      },
      {
        h: "7. A heavy page builder layout",
        blocks: [
          "Page builders are fast to work with, but deeply nested sections and widgets create a very large page structure (DOM). That makes the browser work harder on every layout and every interaction.",
          "Flatten sections where you can, avoid hidden duplicate mobile and desktop versions of the same content, and turn on the builder's own performance features. On Elementor, [these 8 fixes](/blog/speed-up-elementor-website/) go through it step by step.",
        ],
      },
      {
        h: "8. Plugins that do too much",
        blocks: [
          "The number of plugins matters less than what each one does. One badly built plugin that runs slow queries on every page can cost more than twenty light ones.",
          "Deactivate plugins one at a time on a staging copy and measure. Replace anything that loads its files site-wide when it is only used on one page.",
        ],
      },
      {
        h: "9. An outdated PHP version and a bloated database",
        blocks: [
          "Newer PHP versions run WordPress noticeably faster, and old ones stop getting security updates. Check which version your host runs and update after testing.",
          "Over time the database fills with post revisions, expired transients and autoloaded options from plugins you removed long ago. Cleaning these up speeds up every uncached request.",
        ],
      },
      {
        h: "10. Fonts and no CDN",
        blocks: [
          "Several font families, each in many weights, add up quickly. Use fewer weights, host fonts on your own domain, and set `font-display: swap` so text shows while fonts load.",
          "A CDN such as Cloudflare serves your static files from a location near each visitor, which helps most when your audience is far from your server.",
        ],
      },
      {
        h: "Where to start",
        blocks: [
          "Measure first, then fix in order of impact. Run your key pages through PageSpeed Insights, or [test your WordPress site on mobile](https://perfpilot-tool.vercel.app/speed-test/wordpress) with PerfPilot, the free tool I built that explains each fix and where it lives on WordPress.",
          { fig: "order", w: 720, h: 400, alt: "Order to fix a slow WordPress site: measure, server and caching, images and LCP, scripts and plugins, then measure again", caption: "Work from the biggest wins down, and measure the same pages before and after." },
          { tip: "If you'd rather have someone look at it with you, I offer a [free website audit](/free-audit/) covering speed, SEO and tracking." },
        ],
      },
    ],
  },
  {
    slug: "core-web-vitals-explained",
    coverAlt: "Core Web Vitals gauges for LCP (loading), INP (responsiveness) and CLS (visual stability)",
    title: "Core Web Vitals explained in plain English: LCP, INP and CLS",
    description:
      "What Google's Core Web Vitals measure, the scores that count as good, why lab and field data disagree, and the fixes that usually move each metric.",
    date: "2026-12-18",
    updated: "2026-12-29",
    minutes: 7,
    tags: ["Speed", "SEO"],
    intro: [
      "Core Web Vitals are three measurements Google uses to judge how a page feels to real visitors: how fast the main content shows, how quickly the page responds, and how stable the layout is.",
      "They are part of how Google evaluates page experience, and more importantly they line up with what makes people stay or leave. Here is what each one means and what usually fixes it.",
    ],
    sections: [
      {
        h: "LCP: how fast the main content appears",
        blocks: [
          "**Largest Contentful Paint** is the time until the biggest image or text block in the first view is drawn. Good is **2.5 seconds or less**. Over 4 seconds is poor.",
          { fig: "thresholds", w: 720, h: 400, alt: "Core Web Vitals thresholds: LCP good at 2.5 seconds or less, INP good at 200 milliseconds or less, CLS good at 0.1 or less", caption: "Good, needs improvement and poor ranges for all three Core Web Vitals." },
          {
            ul: [
              "Speed up the server response with caching and better hosting ([10 common reasons a WordPress site is slow](/blog/why-is-my-wordpress-site-slow/)).",
              "Make the LCP image small, in WebP or AVIF, and never lazy-loaded.",
              "Give the browser an early hint with `fetchpriority=\"high\"` or a preload.",
              "Cut render-blocking CSS and JavaScript in the page head.",
            ],
          },
        ],
      },
      {
        h: "INP: how quickly the page responds",
        blocks: [
          "**Interaction to Next Paint** measures the delay between a tap, click or key press and the next visual update. It replaced First Input Delay (FID) as a Core Web Vital in March 2024. Good is **200 milliseconds or less**. Over 500 milliseconds is poor.",
          "Poor INP almost always means too much JavaScript running on the main thread: heavy themes, page builder scripts, chat widgets and tracking tags. On Elementor sites, [these Elementor speed fixes](/blog/speed-up-elementor-website/) cut most of it.",
          { ul: ["Remove or delay scripts you don't need on that page.", "Break up long tasks in custom code.", "Keep the page structure (DOM) smaller so updates are cheaper."] },
        ],
      },
      {
        h: "CLS: how stable the layout is",
        blocks: [
          "**Cumulative Layout Shift** scores how much content jumps around while the page loads. You've felt it when a button moves just as you tap it. Good is **0.1 or less**. Over 0.25 is poor.",
          { fig: "cls", w: 720, h: 440, alt: "Cumulative Layout Shift example: an image without width and height pushes text down, while a sized image keeps the layout stable", caption: "Reserving space for images and embeds stops the page from jumping." },
          {
            ul: [
              "Set width and height on images, videos and iframes so space is reserved.",
              "Reserve room for banners, ads and embeds that load late.",
              "Use `font-display: swap` with a close fallback font to limit text reflow.",
            ],
          },
        ],
      },
      {
        h: "Lab data versus field data",
        blocks: [
          "PageSpeed Insights shows two kinds of numbers, which often confuses people.",
          { fig: "lab-field", w: 720, h: 450, alt: "Lab data versus field data in PageSpeed Insights: Lighthouse runs one simulated load, CrUX field data comes from real Chrome visitors over 28 days", caption: "Lab data finds problems; field data is what Google uses." },
          {
            ul: [
              "**Field data** comes from real Chrome users over the last 28 days (the Chrome UX Report). This is what Google uses for Core Web Vitals, measured at the 75th percentile of visits.",
              "**Lab data** is a single simulated test from Lighthouse. It is great for finding problems, but it can't measure real interactions, so it uses Total Blocking Time as a stand-in for INP.",
            ],
          },
          "A fix shows up in the lab score right away. Field data takes weeks to catch up, and smaller sites may not have enough visits to show field data at all.",
        ],
      },
      {
        h: "Does the PageSpeed score matter for SEO?",
        blocks: [
          "The 0 to 100 performance score is a Lighthouse lab score, not a ranking factor by itself. What counts is the experience of real visitors, which the field Core Web Vitals reflect. Relevant, helpful content still matters far more than speed.",
          "That said, a faster site converts better. If visitors leave before the page loads, no ranking will save the sale.",
        ],
      },
      {
        h: "How to check your own site",
        blocks: [
          {
            ol: [
              "Open the Core Web Vitals report in Google Search Console to see which groups of pages need work.",
              "Test a few of those pages in PageSpeed Insights, on mobile first.",
              "Fix the biggest problem on your most important template, then measure again.",
            ],
          },
          { tip: "Want a second pair of eyes? Book a [free website audit](/free-audit/) and I'll go through your Core Web Vitals with you." },
        ],
      },
    ],
  },
  {
    slug: "technical-seo-checklist-small-business",
    coverAlt: "Technical SEO checklist for a small business website with a magnifying glass over a search result",
    title: "Technical SEO audit checklist for small business websites",
    description:
      "A practical technical SEO checklist for small business sites: indexing, sitemaps, canonicals, titles, structured data, internal links and speed.",
    date: "2026-12-18",
    updated: "2026-12-29",
    minutes: 8,
    tags: ["SEO"],
    intro: [
      "Great content can't rank if search engines can't find, crawl and understand it. Technical SEO is the groundwork that makes sure they can.",
      "This is the checklist I work through on small business websites. You don't need to be a developer to follow most of it.",
    ],
    sections: [
      {
        h: "1. Make sure your pages can be indexed",
        blocks: [
          {
            ul: [
              "In WordPress, check that **Settings > Reading > Discourage search engines** is off. It is often left on after a site launch.",
              "Look for `noindex` tags on pages that should rank. SEO plugins can add them to whole post types by mistake.",
              "Use the **Pages** report in Google Search Console to see which URLs are indexed and why others are not.",
            ],
          },
        ],
      },
      {
        h: "2. Check robots.txt",
        blocks: [
          "Visit yourdomain.com/robots.txt. It should not block important folders, your CSS or JavaScript files. It should point to your XML sitemap.",
          "Remember that robots.txt stops crawling, not indexing. To keep a page out of search results, use a `noindex` tag instead.",
          { fig: "pipeline", w: 720, h: 400, alt: "How Google finds pages: crawl, index, rank, where robots.txt blocks crawling and a noindex tag blocks indexing", caption: "robots.txt controls crawling; noindex controls indexing." },
        ],
      },
      {
        h: "3. Submit an XML sitemap",
        blocks: [
          "A sitemap lists the pages you want search engines to find. Most SEO plugins create one automatically. Make sure it contains only real, indexable pages with a 200 status, not redirects, tag archives you don't care about, or test pages.",
          "Submit it in Search Console under **Sitemaps** and check back for errors.",
        ],
      },
      {
        h: "4. One version of every page",
        blocks: [
          "Your site should answer on one address only: https, with or without www, but not all four combinations. The others should redirect with a 301.",
          "Each page should have a canonical tag pointing to its own preferred URL. This stops duplicate versions, such as URLs with tracking parameters, from competing with each other.",
          { fig: "canonical", w: 720, h: 420, alt: "Canonical URLs: http and www versions redirect with a 301 to one https address, and the canonical tag handles URLs with tracking parameters", caption: "Every page should answer on one address only." },
        ],
      },
      {
        h: "5. Titles, descriptions and headings",
        blocks: [
          {
            ul: [
              "Give every page a unique title that says what it is and includes the main search phrase, ideally in about 50 to 60 characters so it isn't cut off.",
              "Write a meta description that tells people why to click. Google may rewrite it, but a good one is used often.",
              "Use one clear H1 per page and logical H2 and H3 headings under it.",
            ],
          },
        ],
      },
      {
        h: "6. Internal links",
        blocks: [
          "Link related pages together with descriptive anchor text. Search engines discover and weigh pages largely through links, and pages with no internal links pointing to them (orphan pages) are easy to miss.",
          "Your most important service pages should be reachable within a click or two of the home page.",
        ],
      },
      {
        h: "7. Structured data",
        blocks: [
          "Structured data (schema markup) describes your business in a format search engines read directly: your name, address, opening hours, services, reviews, articles and FAQs.",
          "For a local business, `LocalBusiness` schema with the same name, address and phone as your Google Business Profile is a good start ([how to add local business schema to a WordPress site](/blog/localbusiness-schema-wordpress/)). Test it with Google's Rich Results Test.",
        ],
      },
      {
        h: "8. Broken links and redirects",
        blocks: [
          "Fix internal links that lead to 404 pages, and avoid chains where one redirect leads to another. When you change a page's URL, redirect the old one to the new page, not to the home page.",
        ],
      },
      {
        h: "9. Mobile and speed",
        blocks: [
          "Google uses the mobile version of your site for indexing, so the mobile layout must contain the same content and links as desktop. Then check Core Web Vitals; I explain them in [Core Web Vitals in plain English](/blog/core-web-vitals-explained/).",
        ],
      },
      {
        h: "10. Keep watching in Search Console",
        blocks: [
          "Technical SEO isn't a one-time job. Plugin updates, redesigns and new pages break things quietly. Check the Pages, Core Web Vitals and Performance reports in Search Console every month. On WordPress, my [WordPress SEO checklist](/blog/wordpress-seo-checklist/) covers the settings and plugins side, and my [technical SEO services](/services/technical-seo/) cover the work if you'd rather hand it over.",
          { fig: "checklist", w: 720, h: 420, alt: "Technical SEO checklist for small business websites: indexable pages, robots.txt, XML sitemap, one URL per page, titles and headings, internal links, structured data, no broken links, mobile and speed, Search Console", caption: "The whole checklist on one page." },
          { tip: "Not sure where your site stands? A [free website audit](/free-audit/) covers this checklist along with speed and tracking." },
        ],
      },
    ],
  },
  {
    slug: "track-leads-with-ga4-and-google-tag-manager",
    coverAlt: "Lead tracking with GA4 and Google Tag Manager: form, phone, email and booking actions flowing into GA4 key events",
    title: "How to track leads and conversions in GA4 with Google Tag Manager",
    description:
      "Track GA4 conversions with Google Tag Manager: form submissions, phone and email clicks and Calendly bookings, sent as GA4 events and marked as key events.",
    date: "2026-12-18",
    updated: "2026-12-28",
    minutes: 8,
    tags: ["Tracking", "GA4"],
    intro: [
      "Most small business websites have Google Analytics installed, but very few know which pages and channels actually bring in leads. Page views alone don't tell you that.",
      "Here is how I set up lead tracking with Google Analytics 4 (GA4) and Google Tag Manager (GTM), so every form, call and booking is counted.",
    ],
    sections: [
      {
        h: "Decide what a lead is",
        blocks: [
          "Before touching any tags, list the actions that mean someone wants to do business with you. For most service businesses that is:",
          { ul: ["A contact or quote form sent", "A tap on the phone number", "A click on the email address", "A booked call or appointment", "A WhatsApp or chat started"] },
          "Each of these becomes an event in GA4. The most important ones get marked as **key events** (what GA4 used to call conversions).",
          { fig: "flow", w: 720, h: 400, alt: "GA4 lead tracking flow: a visitor action fires a Google Tag Manager trigger, which sends a GA4 event such as generate_lead, marked as a key event", caption: "Every lead action becomes a GA4 event, and the important ones become key events." },
        ],
      },
      {
        h: "Install GA4 through Google Tag Manager",
        blocks: [
          "If GA4 isn't set up yet, start with my [Google Analytics 4 setup guide](/blog/google-analytics-4-setup/). If it is, here is the Tag Manager part:",
          {
            ol: [
              "Create a GA4 property and a web data stream, and copy the Measurement ID (it starts with G-).",
              "In GTM, add a **Google tag** with that ID, firing on all pages.",
              "Publish the container, then check the visit appears in GA4's Realtime report.",
            ],
          },
        ],
      },
      {
        h: "Track form submissions",
        blocks: [
          "GA4's enhanced measurement can record form interactions on its own, but it misses many forms, especially ones that submit without reloading the page. Track them yourself instead:",
          {
            ul: [
              "**Best:** fire the event when the thank-you message or thank-you page appears. That only happens after a successful submit.",
              "Many form plugins push their own event to the data layer on success. Use a Custom Event trigger on that event name.",
              "As a fallback, GTM's built-in Form Submission trigger works for classic forms.",
            ],
          },
          "Send the event to GA4 as `generate_lead`, one of Google's recommended event names, with a parameter such as `form_name` so you can tell forms apart.",
        ],
      },
      {
        h: "Track phone and email clicks",
        blocks: [
          "Create a **Click - Just Links** trigger where Click URL starts with `tel:` for phone taps and `mailto:` for email clicks. Send each as its own event, for example `phone_click` and `email_click`.",
          "A click doesn't prove a call happened, but on mobile it is a strong signal of intent.",
        ],
      },
      {
        h: "Track bookings from Calendly and similar tools",
        blocks: [
          "If the booking widget is embedded on your page, Calendly sends a message to the page when someone completes a booking. A small listener can catch the `calendly.event_scheduled` message and send a `generate_lead` event to GA4.",
          "If the button sends people to the booking tool's own site instead, track the click on that link, and use the tool's own redirect-after-booking setting to send people to a thank-you page you control.",
          { fig: "triggers", w: 720, h: 460, alt: "Google Tag Manager triggers for lead tracking: thank-you message for forms, tel: link clicks for phone, mailto: link clicks for email and the Calendly booking message", caption: "One trigger for each kind of lead." },
        ],
      },
      {
        h: "Mark key events and test everything",
        blocks: [
          {
            ol: [
              "Use GTM's Preview mode to check each trigger fires once, and only when it should.",
              "Watch the events arrive in GA4's DebugView.",
              "In GA4 Admin, mark your lead events as key events.",
              "If you run Google Ads, import those key events so campaigns optimise for real leads.",
            ],
          },
          { fig: "test", w: 720, h: 360, alt: "Testing GA4 lead tracking: GTM Preview mode, then GA4 DebugView, then marking lead events as key events in GA4 Admin", caption: "Test every trigger before you trust the numbers." },
        ],
      },
      {
        h: "GA4 conversions in Google Tag Manager: key events explained",
        blocks: [
          "In March 2024 Google renamed GA4 conversions to **key events**. Most guides and forum answers still say conversions, so here is how the two words fit together now:",
          {
            ul: [
              "**Key event:** a GA4 event you have marked as important, such as `generate_lead`. This is what older guides call a GA4 conversion.",
              "**Conversion:** now means a key event that Google Ads uses for bidding and reporting, after you import it or track it with an Ads conversion tag.",
            ],
          },
          "Google Tag Manager never marks anything as a conversion by itself. GTM only sends events to GA4. You decide which of those events count:",
          {
            ol: [
              "In GTM, add a **Google Analytics: GA4 Event** tag with the event name, for example `generate_lead`, and attach the trigger for that lead action.",
              "Publish the container and send one test lead, so the event reaches GA4.",
              "In GA4, go to **Admin > Data display > Events** and select the **star** next to the event name to mark it as a key event. If it isn't listed yet, wait for the test lead to arrive, or create the key event by its exact name.",
              "Choose the counting method: **once per session** suits most lead forms, so one person who sends the form twice in a visit counts as one lead.",
            ],
          },
          { fig: "keyevents", ext: "webp", w: 860, h: 372, alt: "The GA4 Events page in Admin, where a filled star next to an event name marks it as a key event", caption: "A filled star means the event is a key event." },
          "Use the same event name for every form, and tell them apart with a parameter such as `form_name`. One key event called `generate_lead` is much easier to report on than a different name per form.",
        ],
      },
      {
        h: "Read the results",
        blocks: [
          "After a few weeks, the Traffic acquisition report with key events added shows which channels bring leads, and the Landing page report shows which pages turn visitors into enquiries. That is where to spend your time and budget.",
          { tip: "I set up this kind of tracking for clients. If you'd like yours checked, start with a [free website audit](/free-audit/)." },
        ],
      },
    ],
    faqs: [
      {
        q: "Are GA4 key events the same as conversions?",
        a: "Yes, for GA4 itself. Google renamed GA4 conversions to key events in March 2024. The word conversion is now used for the key events that Google Ads uses.",
      },
      {
        q: "Do I need Google Tag Manager to track conversions in GA4?",
        a: "No, but it helps. GA4 can track some actions on its own, and you can add code to your site for the rest. Tag Manager lets you track forms, phone clicks and bookings without editing the site's code each time.",
      },
      {
        q: "Why are my GA4 conversions not showing?",
        a: "The usual reasons are that the event never fires (check GTM Preview mode), it reaches GA4 under a different name than the one you marked, or the standard reports haven't caught up yet. New data can take up to a day or two to appear outside the Realtime and DebugView reports.",
      },
      {
        q: "Can I track Calendly bookings as a GA4 key event?",
        a: "Yes. With Calendly embedded on your page, listen for its calendly.event_scheduled message and send a generate_lead event. If people book on Calendly's own site instead, track the click to Calendly and send people to a thank-you page after booking.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
