# Tracking map (GA4)

GA4 property: `G-W2NKEB0YM5` (set in `content/site.ts`, loaded by `components/Analytics.tsx`).
Events are sent by `public/track.js`, `components/QuoteForm.tsx`, `components/CalendlyEmbed.tsx`,
`components/WebVitals.tsx` and the 404 page. No outside script is added: everything goes
through Google's own `gtag.js`, so the CSP in `vercel.json` stays the same.

## Sent by GA4 on its own (enhanced measurement)

`page_view` (also on links inside the site), `session_start`, `first_visit`, `user_engagement`,
`scroll` (90 %), `click` (outbound), `file_download`, `form_start`, `form_submit`.

## Every custom event carries

| Parameter | Example | Meaning |
|---|---|---|
| `page_type` | `home`, `service`, `case_study`, `blog_post`, `blog_index`, `free_audit`, `not_found` | Kind of page |
| `content_id` | `wordpress-speed-optimization` | The page's slug |
| `cta_location` | `header`, `hero`, `footer`, `float`, `pricing`, `quote`, `work`, `audit_band`, `speed_test_box`, `similar_project` (the "Start a similar project" buttons on case studies) | Where the link or button sits |
| `cta_text` | `Get my free audit` | The link or button's words |

User property: `theme_pref` (`light` / `dark`).

## Leads (key events)

| Event | When | Extra parameters |
|---|---|---|
| `generate_lead` | A Calendly booking is finished (`method: calendly`), or the written quote form was sent to the Google Form (`method: quote_form`) | `method`, `lead_source`, `package` |
| `quote_send` | The written quote request was sent (`method`: `form`, `email` or `whatsapp`) | `method`, `package`, `form_name` |
| `contact_whatsapp` | Any WhatsApp link or the floating button | |
| `email_click` | Any `mailto:` link | |

## Steps towards a lead

| Event | When |
|---|---|
| `audit_cta_click` | A "free audit" button (`data-cta="audit"`) |
| `book_call_click` | A direct Calendly link |
| `calendly_view` | The booking calendar showed its meeting page |
| `booking_time_selected` | A date and time was picked in Calendly |
| `calendly_load_failed` | The calendar couldn't load; only the fallback link showed |
| `package_select` | "Get a written quote" on a price card (`package`) |
| `quote_start` / `quote_preview` | First field used / fields passed the check (since 29 Dec 2026 the same press also sends the request) |
| `phone_click` | A `tel:` link (none on the site yet) |
| `speed_test_click` | A link to PerfPilot (`link_url`, `link_domain`), or the home page test box "How fast is your website?" (`cta_location: speed_test_box`, `device: mobile/desktop`; the typed address is not sent) |

## Engagement

| Event | When | Extra parameters |
|---|---|---|
| `scroll_depth` | 25, 50, 75, 90 % of a page (pages taller than 1.3 screens) | `percent_scrolled` |
| `engaged_time` | 30, 60, 120, 300 s of active time on one page | `engaged_seconds` |
| `article_read` | A blog post's end was reached after 30 s or more | `engaged_seconds` |
| `case_study_read` | Same, on a case study | `engaged_seconds` |
| `select_content` | A case study, blog post, service or project card | `content_type`, `item_id`, `link_url` |
| `before_after_use` | The before/after slider was moved (once per page) | |
| `faq_open` | An FAQ question was opened | `faq_question` |
| `nav_click` | A link in the header menu or footer | `link_url` |
| `cta_click` | Any other button-styled link | `link_url` |
| `button_click` | Any other button | |
| `menu_open` | The phone/tablet menu was opened | |
| `theme_switch` | Light/dark switch | `theme` |
| `outbound_click` | A link to another site | `link_url`, `link_domain`, `link_type` (`social` / `other`) |
| `text_copy` | Text was copied (only the kind is sent) | `copy_type` (`email`, `phone`, `text`, `long_text`) |

## Site health

| Event | When | Extra parameters |
|---|---|---|
| `page_not_found` | The 404 page was shown | `page_referrer` |
| `web_vitals` | Real visitors' LCP, INP, CLS, FCP, TTFB | `metric_name`, `metric_value` (ms; CLS × 1000), `metric_rating` |
| `exception` | A script error on the page (max 3 per page) | `description` |

## Custom dimensions to register in GA4 (Admin > Custom definitions)

Event scope: `page_type`, `content_id`, `cta_location`, `cta_text`, `link_type`, `link_domain`,
`package`, `faq_question`, `percent_scrolled`, `engaged_seconds`, `metric_name`, `metric_rating`,
`copy_type`, `lead_source`, `theme`. User scope: `theme_pref`.
Custom metric: `metric_value` (standard unit).

## UTM links

Use lower case, words joined with `_`:

| Where the link is | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| LinkedIn post | `linkedin` | `social` | the post topic, e.g. `wp_seo_checklist` |
| LinkedIn profile | `linkedin` | `profile` | `profile` |
| WhatsApp message | `whatsapp` | `message` | e.g. `followup_jan` |
| Email signature | `email` | `signature` | `signature` |
| PerfPilot to portfolio | `perfpilot` | `referral` | where the link is, e.g. `report_footer` |

The portfolio's own links to PerfPilot already use `utm_source=saifali-webdev&utm_medium=<placement>`.

## Testing

Open any page with `?ga_debug=1`: the events show in GA4 Admin > DebugView, and in the browser
console as `[ga4] event_name {...}`. `?ga_debug=0` turns it off.

## Changes on 29 Dec 2026 (simpler visitor journey)

- Home hero second button "Test my site speed" now scrolls to the test box on the same page, so it sends `cta_click` (`link_url: /#speed-test`). The box's own button still sends `speed_test_click` (`cta_location: speed_test_box`).
- Footer main button is now "Book a free audit" to `/free-audit/` (`audit_cta_click`), not a direct Calendly link (`book_call_click`). Direct Calendly links remain only as the calendar's fallback button.
- "Show more" boxes on the home page (more case studies; experience, education and skills) send `button_click` with their label, not `faq_open`.
- Free audit page: the calendar now sits under the heading. On a direct visit it starts loading on the first scroll, tap, key or mouse move; after an in-site link it starts at once.

## Cookie consent (Consent Mode v2, since 29 Dec 2026)

`public/consent.js` shows the cookie banner; `components/Analytics.tsx` sets the defaults before GA4 starts.

- EEA, UK and Switzerland: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` start **denied**. Everywhere else they start granted.
- A saved choice (localStorage `cookie_consent`, 12 months) overrides the default on every page.
- While denied, GA4 still gets cookieless pings for every event above (modelled counts, no user detail).
- `cookie_consent` event: sent when the visitor presses Accept or Reject (`consent_choice`: `granted` / `denied`). Banner buttons and the footer "cookie settings" button are left out of `button_click`.
- Any element with `data-consent-open` reopens the banner (footer, /privacy/).
