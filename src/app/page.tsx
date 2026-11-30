import { CustomCursor } from "@/components/custom-cursor";
import { HeroVisual } from "@/components/hero-visual";
import { HorizontalExperience } from "@/components/horizontal-experience";
import { ScrambleText } from "@/components/scramble-text";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <HorizontalExperience panelCount={4}>
        <section className="hero-shell horizontal-panel" id="home" aria-label="Minevia introduction">
          <HeroVisual />
          <div className="hero-veil" aria-hidden="true" />
          <div className="hero-copy">
            <h1>
              <ScrambleText value="FIND YOUR">FIND YOUR</ScrambleText>
              <br />
              <em><ScrambleText value="OWN WORLD.">OWN WORLD.</ScrambleText></em>
            </h1>
            <p className="hero-description">
              A different kind of community. Built around the people who make
              every moment worth coming back for.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="/forums">
                <span>ENTER THE COMMUNITY</span>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 16 16 4M6 4h10v10" />
                </svg>
              </a>
              <span className="hero-action-note">SCROLL OR DRAG TO EXPLORE</span>
            </div>
          </div>
        </section>

        <section className="vision-panel horizontal-panel" id="vision" aria-label="The Minevia vision">
          <div className="vision-orbit-art" aria-hidden="true">
            <div className="vision-orbit vision-orbit-one" />
            <div className="vision-orbit vision-orbit-two" />
            <div className="vision-orbit vision-orbit-three" />
            <div className="vision-orbit-core" />
            <div className="vision-orbit-shadow" />
          </div>
          <div className="vision-panel-copy">
            <p className="panel-eyebrow">A WORLD IS ONLY THE BEGINNING</p>
            <h2>
              <ScrambleText value="IT'S NOT">IT&apos;S NOT</ScrambleText>
              <br />
              <ScrambleText value="WHERE YOU GO.">WHERE YOU GO.</ScrambleText>
              <br />
              <span><ScrambleText value="IT'S WHO'S THERE.">IT&apos;S WHO&apos;S THERE.</ScrambleText></span>
            </h2>
            <p className="vision-panel-description">
              The best part of any world is the people you share it with.
              Minevia is a home for the friendships, stories and moments that
              make a community feel like yours.
            </p>
          </div>
          <a className="panel-next-link" href="#community">
            <span>KEEP EXPLORING</span>
            <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className="community-panel horizontal-panel" id="community" aria-label="Minevia community">
          <div className="community-panel-art" aria-hidden="true">
            <div className="community-orbit community-orbit-a" />
            <div className="community-orbit community-orbit-b" />
            <div className="community-orbit community-orbit-c" />
            <div className="community-orbit-point" />
          </div>
          <div className="community-panel-copy">
            <p className="panel-eyebrow">THE COMMUNITY IS THE POINT</p>
            <h2>
              <ScrambleText value="THE STORY">THE STORY</ScrambleText>
              <br />
              <span><ScrambleText value="CONTINUES HERE.">CONTINUES HERE.</ScrambleText></span>
            </h2>
            <p>
              Announcements, discussions, guides and the voices that shape
              Minevia. Step into the forums and make yourself part of it.
            </p>
            <a className="button-primary" href="/forums">
              <span>EXPLORE THE FORUMS</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 16 16 4M6 4h10v10" />
              </svg>
            </a>
          </div>

          <div className="community-categories">
            <a href="/forums?category=announcements">
              <span>Announcements</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="/forums?category=community">
              <span>Community</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="/forums?category=guides">
              <span>Guides & support</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="final-panel horizontal-panel" aria-label="Join Minevia">
          <div className="final-panel-art" aria-hidden="true">
            <div className="final-ring final-ring-one" />
            <div className="final-ring final-ring-two" />
            <div className="final-ring final-ring-three" />
            <div className="final-core" />
          </div>
          <div className="final-panel-copy">
            <p className="panel-eyebrow">YOUR PLACE IN IT</p>
            <h2>
              <ScrambleText value="COME FIND">COME FIND</ScrambleText>
              <br />
              <span><ScrambleText value="YOUR PEOPLE.">YOUR PEOPLE.</ScrambleText></span>
            </h2>
            <a className="button-dark" href="/forums">
              <span>STEP INSIDE</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a className="final-home-link" href="#home">BACK TO THE BEGINNING ↑</a>
        </section>
      </HorizontalExperience>
      <CustomCursor />
    </main>
  );
}
