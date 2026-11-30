"use client";

import { useState } from "react";

const links = [
  { label: "The vision", href: "#vision" },
  { label: "The experience", href: "#experience" },
  { label: "Community", href: "#community" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Minevia home" onClick={closeMenu}>
        <img src="/minevia-mark.svg" alt="" width="34" height="34" />
        <span>MINEVIA</span>
      </a>

      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className="mobile-nav-cta" href="#community" onClick={closeMenu}>
          Explore Minevia <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <a className="header-cta" href="#community">
        <span>Explore Minevia</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 16 16 4M6 4h10v10" />
        </svg>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
