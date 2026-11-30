import { HeroVisual } from "@/components/hero-visual";
import { SiteHeader } from "@/components/site-header";

const principles = [
  {
    index: "01",
    title: "A place to belong.",
    copy: "Good communities are built from familiar names, unexpected conversations, and the feeling that you are part of something.",
    symbol: "orbit",
  },
  {
    index: "02",
    title: "One identity. Everywhere.",
    copy: "Your presence should travel with you. The people you meet and the identity you build deserve a home beyond a single session.",
    symbol: "signal",
  },
  {
    index: "03",
    title: "Made by its people.",
    copy: "The best spaces keep changing. Members shape the culture, staff keep it healthy, and every voice has room to matter.",
    symbol: "nodes",
  },
];

function PrincipleSymbol({ kind }: { kind: string }) {
  if (kind === "orbit") {
    return (
      <div className="symbol-orbit" aria-hidden="true">
        <i />
        <i />
        <b />
      </div>
    );
  }
  if (kind === "signal") {
    return (
      <div className="symbol-signal" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
      </div>
    );
  }
  return (
    <div className="symbol-nodes" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <b />
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="hero-shell" id="home">
        <HeroVisual />
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-meta hero-meta-top">
          <span className="meta-line" />
          <span>01 / THE MINEVIA PROJECT</span>
        </div>

        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-pulse" />
            <span>MORE THAN A PLACE TO PLAY</span>
          </div>

          <h1>
            FIND YOUR
            <br />
            <em>OWN WORLD.</em>
          </h1>

          <p className="hero-description">
            A different kind of community. Built around the people who make
            every moment worth coming back for.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#vision">
              <span>DISCOVER MINEVIA</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 16 16 4M6 4h10v10" />
              </svg>
            </a>
            <a className="button-quiet" href="#community">
              <span>GET TO KNOW US</span>
              <span className="quiet-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-side-label">
          <span>AN OPEN WORLD / A SHARED SPACE</span>
          <i />
        </div>

        <div className="hero-bottom">
          <div className="hero-bottom-left">
            <span className="bottom-index">MV—001</span>
            <span className="bottom-copy">A COMMUNITY IN CONSTANT MOTION.</span>
          </div>
          <a className="scroll-cue" href="#vision">
            <span>SCROLL TO EXPLORE</span>
            <i><b /></i>
          </a>
          <div className="hero-bottom-right">
            <span>INTERACTIVE ENVIRONMENT</span>
            <span className="bottom-coordinates">00° 00′ / 00° 00′</span>
          </div>
        </div>

        <div className="hero-crosshair" aria-hidden="true">
          <span />
          <span />
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              PEOPLE MAKE THE PLACE <i>✳</i> FIND YOUR OWN WORLD <i>✳</i> STAY A LITTLE LONGER <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="vision-section" id="vision">
        <div className="section-index">
          <span>02 / THE IDEA</span>
          <span>BUILT AROUND PEOPLE</span>
        </div>

        <div className="vision-main">
          <div className="vision-heading">
            <p className="section-kicker">THE WORLD IS ONLY THE BEGINNING</p>
            <h2>
              It&apos;s not
              <br />
              where you go.
              <br />
              It&apos;s <span>who&apos;s there.</span>
            </h2>
          </div>

          <div className="vision-aside">
            <div className="aside-mark">
              <img src="/minevia-mark.svg" alt="" />
            </div>
            <p>
              Minevia is being shaped into a home for the people behind the
              usernames — a place for identity, conversation, shared moments,
              and everything that makes a community feel like yours.
            </p>
            <a href="#community" className="text-link">
              THE NEXT CHAPTER <span>↗</span>
            </a>
          </div>
        </div>

        <div className="vision-footer">
          <span>NO TWO STORIES ARE THE SAME.</span>
          <span>THAT&apos;S THE POINT.</span>
        </div>
      </section>

      <section className="principles-section" id="community">
        <div className="section-index">
          <span>03 / WHAT MAKES IT</span>
          <span>THREE SIDES OF THE SAME WORLD</span>
        </div>

        <div className="principles-heading">
          <h2>
            A world worth
            <br />
            <span>being part of.</span>
          </h2>
          <p>
            The details matter. The people matter more. This is the foundation
            we&apos;re building on.
          </p>
        </div>

        <div className="principles-grid">
          {principles.map((item) => (
            <article className="principle-card" key={item.index}>
              <div className="principle-top">
                <span>{item.index} / 03</span>
                <span>THE MINEVIA PRINCIPLES</span>
              </div>
              <div className="principle-art">
                <PrincipleSymbol kind={item.symbol} />
              </div>
              <div className="principle-bottom">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="final-section">
        <div className="final-orbit" aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className="final-content">
          <p className="section-kicker">04 / YOUR PLACE IN IT</p>
          <h2>
            COME FIND
            <br />
            <span>YOUR PEOPLE.</span>
          </h2>
          <p>
            The next chapter of Minevia starts with the community that makes it
            what it is.
          </p>
          <a className="button-light" href="#home">
            <span>BACK TO THE BEGINNING</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 16V4M4 10l6-6 6 6" />
            </svg>
          </a>
        </div>
        <div className="final-footer">
          <span>MINEVIA — AN OPEN INVITATION</span>
          <span>MAKE YOURSELF AT HOME.</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <img src="/minevia-mark.svg" alt="" width="30" height="30" />
          <span>MINEVIA</span>
        </a>
        <span className="footer-note">A PLACE TO CONNECT. ROOM TO BECOME.</span>
        <a className="back-top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
        <span className="footer-copy">© {new Date().getFullYear()} MINEVIA</span>
      </footer>
    </main>
  );
}
