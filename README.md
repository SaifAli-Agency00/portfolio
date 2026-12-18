# Saif Ali — Portfolio

Personal portfolio of **Saif Ali**, Web Developer & Technical SEO Specialist (Karachi, Pakistan).

It shows selected client work as anonymized case studies, the services I offer, my experience and the tools I use. Every client project is anonymized: no client names, logos or screenshots of client sites.

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Plain CSS in one file (`app/globals.css`), no UI framework
- Self-hosted variable font (Schibsted Grotesk via Fontsource)
- Fully static export (`output: "export"`), so it can be hosted anywhere

## Performance first

Performance is my specialty, so the site is built to stay fast:

- Static HTML for every page, including all case studies (`generateStaticParams`)
- No animation library and no React client components: the one page-load sequence
  (letterbox bars, title card) is CSS, and `public/fx.js` is a few lines that switch the
  work preview and print the page's real load time in the hero
- Two self-hosted variable fonts (Bodoni Moda for titles, Schibsted Grotesk for text),
  no third-party requests
- All illustrations are small hand-written SVG files
- Every animation respects `prefers-reduced-motion`

## Project structure

```
app/
  layout.tsx            Root layout, metadata, font
  page.tsx              Home page (hero, work, services, about, experience, skills)
  work/[slug]/page.tsx  Case study pages
  globals.css           All styles and design tokens
components/             Header, Footer (closing credits), work index, side projects
public/fx.js            Work preview switcher and the hero load-time readout
content/site.ts         ALL site copy lives here
```

## Editing content

All text, links, case studies, skills and experience live in **`content/site.ts`**.
Change it there and the pages update. Until `calendly` is set, every "Book a call"
button opens an email instead, and the LinkedIn link stays hidden until `linkedin` is set.

To add a case study, add an object to `caseStudies`. Its `slug` becomes the URL
(`/work/<slug>`) and `kind` picks the illustration.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run typecheck
```

## Deploy

The site is live at https://saifali-webdev.vercel.app and deploys on Vercel from this repository: every push to `main` deploys it again. Next.js is detected automatically and no settings or environment variables are needed. Because the build is a static export, `out/` can also be served from any static host.

## Confidentiality

Client names and identities are kept confidential. Results shown are only the metrics recorded during the work.

## Artwork

Every picture on the site is drawn in code by `scripts/generate-art.mjs` and saved as small SVG
files in `public/art/` (project scenes, case study covers and the pixel-art avatar). No stock images
and nothing borrowed. To change a picture, edit the script and run:

```bash
node scripts/generate-art.mjs
```

`public/og.png` is the 1200x630 picture used when the site is shared, a screenshot of `public/art/og.svg`.


## Traffic and leads

- `content/posts.ts`: blog articles (`/blog/`). Add a new object to publish a post; the sitemap updates itself.
- `/free-audit/`: landing page with the Calendly calendar, loaded only when it scrolls into view.
- `app/sitemap.ts` and `app/robots.ts` build `/sitemap.xml` and `/robots.txt`.
- Every page has a canonical URL and JSON-LD structured data (Person, WebSite, BlogPosting, Service, FAQPage, BreadcrumbList).
- GA4: put the Measurement ID in `site.ga4Id`. `public/fx.js` then sends `book_call_click`, `audit_cta_click`, `email_click`, `booking_time_selected` and `generate_lead` (a booking finished in the embedded calendar). Mark `generate_lead` and `book_call_click` as key events in GA4.
- Search Console: put the HTML-tag verification code in `site.googleVerification`.
- Proof: add real testimonials to `testimonials` and before/after images (in `public/proof/`) to a case study's `screenshots`. Both stay hidden while empty.
