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
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual-glow" />
      <HeroScene />
      <div className="visual-index">
        <span>OBJECT / 001</span>
        <span>FORM IN MOTION</span>
      </div>
    </div>
  );
}
