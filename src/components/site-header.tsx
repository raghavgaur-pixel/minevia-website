"use client";

import { useState } from "react";

type SiteHeaderProps = {
  variant?: "overlay" | "solid";
};

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#vision" },
  { label: "Forums", href: "/forums" },
];

export function SiteHeader({ variant = "overlay" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={"site-header " + (variant === "solid" ? "site-header--solid" : "")}>
      <a className="brand" href="/" aria-label="Minevia home" onClick={() => setMenuOpen(false)}>
        <img src="/minevia-mark.svg" alt="" width="32" height="32" />
        <span>MINEVIA</span>
      </a>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
        ))}
      </nav>
      <a className="header-cta" href="/forums">Join the community <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
    </header>
  );
}
