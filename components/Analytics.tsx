import { site } from "@/content/site";

// Google Analytics 4. Loads only when site.ga4Id is set in content/site.ts.
// Visitor events (clicks, leads, scroll, reading, Calendly, errors ...) are sent by
// public/track.js; the list of every event is in TRACKING.md.
//
// Testing: add ?ga_debug=1 to any address to send this visit's events to GA4 DebugView
// (and log them in the console). ?ga_debug=0 turns it off.
// The visitor's light or dark choice is kept as the user property theme_pref.
// Cookie choice: public/consent.js shows the banner and saves the answer in localStorage
// (key cookie_consent, kept 12 months); the boot script below reads it before GA4 starts.
// Where a cookie choice is needed before analytics may use cookies (EEA, UK, Switzerland).
const consentRegions = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

export default function Analytics() {
  const id = site.ga4Id;
  if (!/^G-[A-Z0-9]+$/.test(id)) return null;
  const boot = [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
    "var dbg=false;try{var q=new URLSearchParams(location.search).get('ga_debug');if(q==='1')sessionStorage.setItem('ga_debug','1');if(q==='0')sessionStorage.removeItem('ga_debug');dbg=sessionStorage.getItem('ga_debug')==='1'}catch(e){}",
    // Consent Mode v2. Visitors in the EEA, UK and Switzerland start with analytics and ads
    // storage off until they press Accept on the cookie banner (public/consent.js). Everywhere
    // else it starts on and turns off if they press Reject. A saved choice wins everywhere.
    `gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',region:${JSON.stringify(consentRegions)}});`,
    "gtag('consent','default',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});",
    "try{var cc=JSON.parse(localStorage.getItem('cookie_consent')||'null');if(cc&&(cc.c==='granted'||cc.c==='denied')&&Date.now()-cc.t<31536e6){gtag('consent','update',{analytics_storage:cc.c,ad_storage:cc.c,ad_user_data:cc.c,ad_personalization:cc.c})}}catch(e){}",
    "gtag('js',new Date());",
    "gtag('set','user_properties',{theme_pref:document.documentElement.dataset.theme||'light'});",
    "if(dbg)gtag('set',{debug_mode:true});",
    `gtag('config','${id}',dbg?{debug_mode:true}:{});`,
  ].join("");
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <script src="/track.js" defer />
      <script src="/consent.js" defer />
    </>
  );
}
