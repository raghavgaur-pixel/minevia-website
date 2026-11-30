import { HeroVisual } from "@/components/hero-visual";
import { SiteHeader } from "@/components/site-header";

const pillars = [
  {
    number: "01",
    label: "PEOPLE FIRST",
    title: "Find your people.",
    description:
      "A community is more than a list of usernames. It is the conversations, creators, and familiar names that make a place feel alive.",
    art: "art-constellation",
  },
  {
    number: "02",
    label: "ONE IDENTITY",
    title: "Bring your whole self.",
    description:
      "Your presence should go beyond a single session. Keep the people, connections, and parts of your identity that matter in one place.",
    art: "art-orbit",
  },
  {
    number: "03",
    label: "BUILT TOGETHER",
    title: "Make it mean something.",
    description:
      "From important updates to member conversations, give the community a voice and the tools to keep it healthy.",
    art: "art-grid",
  },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero-shell" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-halo" aria-hidden="true" />
        <HeroVisual />

        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            <span>INDEPENDENT BY DESIGN</span>
            <span className="eyebrow-divider">/</span>
            <span>BUILT AROUND PEOPLE</span>
          </div>

          <h1 className="hero-title">
            <span>MAKE</span>
            <span className="hero-title-second">
              <span>YOUR</span>
              <span className="hero-title-outline">MARK.</span>
            </span>
          </h1>

          <p className="hero-description">
            An independent space to connect, create, and shape the communities
            you care about.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#vision">
              <span>DISCOVER MINEVIA</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 16 16 4M6 4h10v10" />
              </svg>
            </a>
            <a className="button-text" href="#community">
              GET TO KNOW US <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-side-note">
          <span className="side-note-line" />
          <span>LESS NOISE. MORE MEANING.</span>
        </div>

        <div className="hero-bottom">
          <div className="hero-bottom-note">
            <span className="micro-label">A DIFFERENT KIND OF PLACE</span>
            <span>Made for the moments between the moments.</span>
          </div>
          <a className="scroll-cue" href="#vision">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-cue-line" />
          </a>
          <span className="hero-coordinate">MV / 001 — THE BEGINNING</span>
        </div>
      </section>

      <section className="vision-section section-wrap" id="vision">
        <div className="section-topline">
          <span>01 — THE VISION</span>
          <span>A PLACE TO COME BACK TO</span>
        </div>

        <div className="vision-layout">
          <h2 className="vision-title">
            The best part
            <br />
            of any world is
            <br />
            <span>who you share it with.</span>
          </h2>
          <div className="vision-copy">
            <span className="copy-index">A NOTE ON MINEVIA</span>
            <p>
              We believe the people make the place. Minevia is being shaped as
              a home for the friendships, conversations, and shared experiences
              that make a community worth being part of.
            </p>
            <a href="#experience" className="inline-link">
              WHAT WE BELIEVE <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="vision-rule">
          <span />
          <span className="vision-rule-label">BUILT FOR PEOPLE, NOT JUST PROFILES</span>
        </div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <div className="section-topline">
          <span>02 — THE EXPERIENCE</span>
          <span>THREE THINGS THAT MATTER</span>
        </div>

        <div className="experience-heading">
          <h2>
            A better kind
            <br />
            of <span>connected.</span>
          </h2>
          <p>
            Not another feed to keep up with. A considered space for the things
            that actually bring people together.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <article className="pillar-card" key={pillar.number}>
              <div className="pillar-card-top">
                <span>{pillar.number} / 03</span>
                <span>{pillar.label}</span>
              </div>
              <div className={"pillar-art " + pillar.art} aria-hidden="true">
                {pillar.art === "art-constellation" && (
                  <>
                    <i className="constellation-line line-one" />
                    <i className="constellation-line line-two" />
                    <i className="constellation-line line-three" />
                    <i className="constellation-dot dot-one" />
                    <i className="constellation-dot dot-two" />
                    <i className="constellation-dot dot-three" />
                    <i className="constellation-dot dot-four" />
                    <i className="constellation-dot dot-five" />
                  </>
                )}
                {pillar.art === "art-orbit" && (
                  <>
                    <i className="orbit-ring orbit-ring-one" />
                    <i className="orbit-ring orbit-ring-two" />
                    <i className="orbit-core" />
                  </>
                )}
                {pillar.art === "art-grid" && (
                  <>
                    <i className="grid-shape grid-shape-one" />
                    <i className="grid-shape grid-shape-two" />
                    <i className="grid-shape grid-shape-three" />
                  </>
                )}
              </div>
              <div className="pillar-card-bottom">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section" id="community">
        <div className="community-inner">
          <div className="community-orbit" aria-hidden="true">
            <span className="community-orbit-ring ring-a" />
            <span className="community-orbit-ring ring-b" />
            <span className="community-orbit-ring ring-c" />
            <span className="community-orbit-core" />
          </div>
          <div className="community-content">
            <div className="eyebrow">
              <span className="eyebrow-mark" />
              <span>03 — THE COMMUNITY</span>
            </div>
            <h2>
              THERE'S
              <br />
              ROOM FOR
              <br />
              <span>YOU HERE.</span>
            </h2>
            <p>
              The next chapter of Minevia is being built around its people.
              Come be part of what it becomes.
            </p>
            <a className="button-light" href="#home">
              <span>BACK TO THE TOP</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 16V4M4 10l6-6 6 6" />
              </svg>
            </a>
          </div>
          <div className="community-foot">
            <span>MAKE YOUR MARK.</span>
            <span>MINEVIA — AN OPEN INVITATION</span>
          </div>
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
