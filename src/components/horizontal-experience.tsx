"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type HorizontalExperienceProps = {
  children: ReactNode;
  panelCount: number;
};

export function HorizontalExperience({
  children,
  panelCount,
}: HorizontalExperienceProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActivePanel = () => {
      const width = track.clientWidth || window.innerWidth;
      const next = Math.round(track.scrollLeft / width);
      setActivePanel(Math.max(0, Math.min(panelCount - 1, next)));
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      event.preventDefault();
      track.scrollLeft += event.deltaY * 1.12;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.isContentEditable ||
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) {
        return;
      }

      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goToPanel(activePanel + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goToPanel(activePanel - 1);
      }
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    track.addEventListener("scroll", updateActivePanel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      track.removeEventListener("wheel", handleWheel);
      track.removeEventListener("scroll", updateActivePanel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePanel, panelCount]);

  function goToPanel(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const safeIndex = Math.max(0, Math.min(panelCount - 1, index));
    track.scrollTo({
      left: safeIndex * track.clientWidth,
      behavior: "smooth",
    });
  }

  return (
    <div className="horizontal-experience">
      <div
        className="horizontal-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Minevia introduction. Scroll horizontally to explore."
      >
        {children}
      </div>

      <div className="stage-controls" aria-label="Homepage sections">
        <button
          className="stage-arrow"
          type="button"
          aria-label="Previous section"
          onClick={() => goToPanel(activePanel - 1)}
          disabled={activePanel === 0}
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="stage-indicators">
          {Array.from({ length: panelCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === activePanel ? "stage-indicator is-active" : "stage-indicator"}
              aria-label={"Go to section " + (index + 1)}
              aria-current={index === activePanel ? "step" : undefined}
              onClick={() => goToPanel(index)}
            />
          ))}
        </div>
        <button
          className="stage-arrow"
          type="button"
          aria-label="Next section"
          onClick={() => goToPanel(activePanel + 1)}
          disabled={activePanel === panelCount - 1}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
