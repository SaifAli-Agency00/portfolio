import { site } from "@/content/site";

// Google Analytics 4. Loads only when site.ga4Id is set in content/site.ts.
// Lead events (book_call_click, generate_lead, email_click) are sent by public/fx.js.
export default function Analytics() {
  const id = site.ga4Id;
  if (!/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`,
        }}
      />
    </>
  );
}
