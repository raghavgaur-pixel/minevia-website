"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(
  () => import("./hero-scene").then((module) => module.HeroScene),
  {
    ssr: false,
    loading: () => <div className="scene-fallback" aria-hidden="true" />,
  },
);

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Interactive monochrome architectural world">
      <div className="scene-atmosphere" aria-hidden="true" />
      <HeroScene />
    </div>
  );
}
