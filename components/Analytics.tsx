import { site } from "@/content/site";

// Google Analytics 4. Loads only when site.ga4Id is set in content/site.ts.
// Visitor events (clicks, leads, scroll, reading, Calendly, errors ...) are sent by
// public/track.js; the list of every event is in TRACKING.md.
//
// Testing: add ?ga_debug=1 to any address to send this visit's events to GA4 DebugView
// (and log them in the console). ?ga_debug=0 turns it off.
// The visitor's light or dark choice is kept as the user property theme_pref.
export default function Analytics() {
  const id = site.ga4Id;
  if (!/^G-[A-Z0-9]+$/.test(id)) return null;
  const boot = [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
    "var dbg=false;try{var q=new URLSearchParams(location.search).get('ga_debug');if(q==='1')sessionStorage.setItem('ga_debug','1');if(q==='0')sessionStorage.removeItem('ga_debug');dbg=sessionStorage.getItem('ga_debug')==='1'}catch(e){}",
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
    </>
  );
}
