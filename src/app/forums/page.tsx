"use client";

import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { ScrambleText } from "@/components/scramble-text";

const categories = [
  { id: "all", label: "Everything", detail: "All community spaces" },
  { id: "announcements", label: "Announcements", detail: "Official updates" },
  { id: "community", label: "Community", detail: "Open conversations" },
  { id: "guides", label: "Guides", detail: "Knowledge shared" },
  { id: "support", label: "Support", detail: "Questions and help" },
  { id: "feedback", label: "Feedback", detail: "Ideas for Minevia" },
] as const;

type CategoryId = (typeof categories)[number]["id"];

export default function ForumsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"latest" | "active">("latest");
  const [composerOpen, setComposerOpen] = useState(false);

  const visibleCategories = useMemo(
    () => categories.filter((category) => category.id !== "all"),
    [],
  );

  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    if (categories.some((category) => category.id === requestedCategory)) {
      setActiveCategory(requestedCategory as CategoryId);
    }
  }, []);

  return (
    <main className="forum-page">
      <SiteHeader variant="solid" />

      <div className="forum-wrap">
        <section className="forum-heading">
          <div className="forum-heading-copy">
            <span className="forum-overline">THE MINEVIA COMMUNITY</span>
            <h1>
              <ScrambleText value="THE FORUMS">THE FORUMS</ScrambleText>
              <span>.</span>
            </h1>
            <p>A place for the conversations that make this community yours.</p>
          </div>
          <button
            className="forum-create-button"
            type="button"
            onClick={() => setComposerOpen(true)}
          >
            <span>Start a discussion</span>
            <span aria-hidden="true">↗</span>
          </button>
        </section>

        <div className="forum-layout">
          <aside className="forum-sidebar">
            <div className="forum-sidebar-title">SPACES</div>
            <nav className="forum-categories" aria-label="Forum categories">
              {categories.map((category) => (
                <button
                  className={
                    activeCategory === category.id
                      ? "forum-category is-active"
                      : "forum-category"
                  }
                  type="button"
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={activeCategory === category.id}
                >
                  <span>{category.label}</span>
                  <span className="forum-category-count">0</span>
                </button>
              ))}
            </nav>

            <div className="forum-guidelines">
              <span className="guidelines-mark">M.</span>
              <h2>Good conversations start with respect.</h2>
              <p>Keep it thoughtful. Keep it welcoming. Make room for everyone.</p>
            </div>
          </aside>

          <section className="forum-feed" aria-label="Discussions">
            <div className="forum-feed-toolbar">
              <div className="forum-feed-title">
                <span className="forum-current-category">
                  {categories.find((category) => category.id === activeCategory)?.label}
                </span>
                <span className="forum-thread-total">0 discussions</span>
              </div>
              <div className="forum-feed-actions">
                <label className="forum-search">
                  <span className="sr-only">Search discussions</span>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="8.8" cy="8.8" r="5.8" />
                    <path d="m13.2 13.2 4 4" />
                  </svg>
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search discussions"
                  />
                </label>
                <div className="forum-sort" aria-label="Sort discussions">
                  <button
                    type="button"
                    className={sort === "latest" ? "is-active" : ""}
                    onClick={() => setSort("latest")}
                  >
                    Latest
                  </button>
                  <button
                    type="button"
                    className={sort === "active" ? "is-active" : ""}
                    onClick={() => setSort("active")}
                  >
                    Active
                  </button>
                </div>
              </div>
            </div>

            <div className="forum-empty-state">
              <div className="empty-orbit" aria-hidden="true">
                <span />
                <span />
                <b />
              </div>
              <span className="forum-empty-eyebrow">
                {hasQuery ? "NOTHING MATCHED" : "A NEW SPACE, WAITING"}
              </span>
              <h2>
                {hasQuery ? (
                  <ScrambleText value="No results yet">No results yet</ScrambleText>
                ) : (
                  <ScrambleText value="Start the conversation.">
                    Start the conversation.
                  </ScrambleText>
                )}
              </h2>
              <p>
                {hasQuery
                  ? "Try another search or choose a different space."
                  : "Discussions will live here once member accounts and publishing are connected. No made-up activity, just room for the real community."}
              </p>
              {!hasQuery && (
                <button
                  className="forum-empty-action"
                  type="button"
                  onClick={() => setComposerOpen(true)}
                >
                  See how posting will work <span aria-hidden="true">↗</span>
                </button>
              )}
            </div>

            <div className="forum-feed-footer">
              <span>Showing 0 of 0 discussions</span>
              <span>{sort === "latest" ? "Newest first" : "Most active first"}</span>
            </div>
          </section>
        </div>

        <section className="forum-spaces-mobile">
          <div className="forum-sidebar-title">BROWSE SPACES</div>
          <div className="forum-mobile-categories">
            {visibleCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={activeCategory === category.id ? "is-active" : ""}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {composerOpen && (
        <div
          className="forum-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setComposerOpen(false);
          }}
        >
          <section
            className="forum-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="forum-modal-title"
          >
            <button
              className="forum-modal-close"
              type="button"
              onClick={() => setComposerOpen(false)}
              aria-label="Close dialog"
            >
              ×
            </button>
            <span className="forum-overline">MEMBER POSTING</span>
            <h2 id="forum-modal-title">Your voice belongs here.</h2>
            <p>
              Thread creation will be enabled with Minevia accounts, verified
              player identities, and category permissions. The forum is being
              built around real members—not anonymous placeholder posts.
            </p>
            <button
              type="button"
              className="forum-create-button"
              onClick={() => setComposerOpen(false)}
            >
              Got it <span aria-hidden="true">↗</span>
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
