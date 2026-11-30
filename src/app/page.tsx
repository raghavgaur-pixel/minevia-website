import { HeroVisual } from "@/components/hero-visual";
import { HorizontalExperience } from "@/components/horizontal-experience";
import { ScrambleText } from "@/components/scramble-text";
import { SiteHeader } from "@/components/site-header";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 10h12M10 4.5 15.5 10 10 15.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <HorizontalExperience panelCount={4}>
        <section className="horizontal-panel hero-panel" id="home" aria-label="Minevia introduction">
          <HeroVisual />
          <div className="hero-gradient" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A COMMUNITY BUILT TOGETHER</p>
            <h1>
              Find your
              <br />
              <em><ScrambleText value="own world.">own world.</ScrambleText></em>
            </h1>
            <p className="hero-description">
              A shared world. Good people. Stories worth coming back for.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="/forums">
                Explore the community <Arrow />
              </a>
              <a className="button-quiet" href="#vision">Discover Minevia</a>
            </div>
          </div>
          <div className="hero-footer">
            <span>01 <i /> 04</span>
            <span>SCROLL TO EXPLORE <b>↓</b></span>
          </div>
        </section>

        <section className="horizontal-panel vision-panel" id="vision" aria-label="About Minevia">
          <div className="vision-grid">
            <div className="vision-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> THE IDEA</p>
              <h2>More than<br />a place to <span>play.</span></h2>
              <p className="section-description">
                The best worlds are shaped by the people in them. Minevia brings
                players together to build, explore and make something that feels
                like their own.
              </p>
              <a className="text-link" href="/forums">Meet the community <Arrow /></a>
            </div>
            <div className="feature-stack" aria-label="What makes Minevia">
              <article className="feature-row">
                <span className="feature-number">01</span>
                <div><h3>Play together</h3><p>Make every session better with people who get it.</p></div>
                <span className="feature-mark">↗</span>
              </article>
              <article className="feature-row">
                <span className="feature-number">02</span>
                <div><h3>Make it yours</h3><p>Build, create and leave your mark on the world.</p></div>
                <span className="feature-mark">↗</span>
              </article>
              <article className="feature-row">
                <span className="feature-number">03</span>
                <div><h3>Stay connected</h3><p>Keep the conversations going, in and out of game.</p></div>
                <span className="feature-mark">↗</span>
              </article>
            </div>
          </div>
          <div className="panel-index"><span>02</span><span>THE MINEVIA IDEA</span></div>
        </section>

        <section className="horizontal-panel community-panel" id="community" aria-label="Minevia forums">
          <div className="community-layout">
            <div className="community-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY, OFF THE GAME</p>
              <h2>The next<br />conversation<br /><span>starts here.</span></h2>
              <p className="section-description">
                Find updates, share what you’re working on, ask for help and
                shape what Minevia becomes.
              </p>
              <a className="button-primary button-dark" href="/forums">
                Visit the forums <Arrow />
              </a>
            </div>
            <div className="forum-links" aria-label="Forum spaces">
              <a href="/forums?category=announcements"><span>01</span><strong>Announcements</strong><Arrow /></a>
              <a href="/forums?category=community"><span>02</span><strong>Community</strong><Arrow /></a>
              <a href="/forums?category=guides"><span>03</span><strong>Guides &amp; support</strong><Arrow /></a>
              <a href="/forums?category=feedback"><span>04</span><strong>Ideas &amp; feedback</strong><Arrow /></a>
            </div>
          </div>
          <div className="panel-index"><span>03</span><span>THE FORUMS</span></div>
        </section>

        <section className="horizontal-panel final-panel" id="join" aria-label="Join Minevia">
          <div className="final-art" aria-hidden="true">
            <div className="final-orbit final-orbit-a" />
            <div className="final-orbit final-orbit-b" />
            <div className="final-orbit final-orbit-c" />
            <div className="final-red-core" />
          </div>
          <div className="final-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THERE’S ROOM FOR YOU</p>
            <h2>Come for<br />the world.<br /><span>Stay for the people.</span></h2>
            <a className="button-primary button-final" href="/forums">
              Find your place <Arrow />
            </a>
          </div>
          <footer className="site-footer">
            <a className="footer-brand" href="#home">MINEVIA<span>®</span></a>
            <span>A WORLD MADE BETTER TOGETHER.</span>
            <a href="/forums">COMMUNITY ↗</a>
          </footer>
          <div className="panel-index"><span>04</span><span>YOUR NEXT CHAPTER</span></div>
        </section>
      </HorizontalExperience>
    </main>
  );
}
