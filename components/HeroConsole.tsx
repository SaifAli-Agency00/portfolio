// Hero illustration: a small website mock. A cursor clicks its contact actions and the
// tracking events appear in the console below. Bugs crawl onto the page and you can click
// them to fix them. All the motion is driven by public/fx.js, so this stays server-rendered.
export default function HeroConsole() {
  return (
    <div className="console" data-tilt>
      <div className="console-browser">
        <div className="console-bar">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <p aria-hidden="true">your-business.com</p>
          <p className="game-score" aria-live="polite">
            Bugs fixed <b data-score>0</b>
          </p>
        </div>
        <div className="console-page" data-game>
          <div className="mock-nav" aria-hidden="true">
            <i className="mock-logo" />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-hero" aria-hidden="true">
            <i className="mock-h1" />
            <i className="mock-h1 short" />
            <i className="mock-p" />
          </div>
          <div className="mock-grid" aria-hidden="true">
            <div className="mock-form" data-act="form">
              <i />
              <i />
              <b>Send enquiry</b>
            </div>
            <div className="mock-contacts">
              <b className="chip-wa" data-act="whatsapp">WhatsApp</b>
              <b data-act="call">Call us</b>
              <b data-act="email">Email</b>
            </div>
          </div>
          <div className="bug-layer" data-bugs />
          <svg className="mock-cursor" width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">
            <path d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.6 L8.6 12 L15 12 Z" />
          </svg>
        </div>
        <p className="game-hint">Mini game: click the bugs to fix them</p>
      </div>
      <div className="console-log" aria-hidden="true">
        <p className="console-title">dataLayer</p>
        <ol data-log />
      </div>
    </div>
  );
}
