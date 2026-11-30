"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type HorizontalExperienceProps = {
  children: ReactNode;
  panelCount: number;
};

export function HorizontalExperience({
  children,
  panelCount,
}: HorizontalExperienceProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef<number | null>(null);
  const [activePanel, setActivePanel] = useState(0);

  const syncPanel = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth || window.innerWidth;
    const next = Math.max(0, Math.min(panelCount - 1, Math.round(track.scrollLeft / width)));
    activeRef.current = next;
    setActivePanel(next);
  }, [panelCount]);

  const goToPanel = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const safeIndex = Math.max(0, Math.min(panelCount - 1, index));
    activeRef.current = safeIndex;
    setActivePanel(safeIndex);
    track.scrollTo({
      left: safeIndex * track.clientWidth,
      behavior: "smooth",
    });
  }, [panelCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let scrollFrame = 0;

    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        syncPanel();
        scrollFrame = 0;
      });
    };

    const onWheel = (event: WheelEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !track.contains(target)) return;
      if (target.closest("a, button, input, textarea, select, [data-native-scroll]")) return;

      // Horizontal trackpad gestures are already handled by the native scroller.
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.15) return;
      if (Math.abs(event.deltaY) < 6) return;

      event.preventDefault();
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      goToPanel(activeRef.current + (event.deltaY > 0 ? 1 : -1));

      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false;
        wheelTimerRef.current = null;
      }, 720);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.isContentEditable ||
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) return;

      if (["ArrowRight", "PageDown", " "].includes(event.key)) {
        if (event.key === " " && target?.tagName === "BUTTON") return;
        event.preventDefault();
        goToPanel(activeRef.current + 1);
      } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goToPanel(activeRef.current - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goToPanel(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goToPanel(panelCount - 1);
      }
    };

    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      const panel = Array.from(track.querySelectorAll<HTMLElement>(".horizontal-panel")).findIndex(
        (element) => element.id === id,
      );
      if (panel >= 0) goToPanel(panel);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    // Capture on window so the Three.js canvas cannot swallow the wheel gesture.
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onScroll);

    const initialHash = window.location.hash;
    if (initialHash) window.requestAnimationFrame(onHashChange);

    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (wheelTimerRef.current !== null) window.clearTimeout(wheelTimerRef.current);
    };
  }, [goToPanel, panelCount, syncPanel]);

  return (
    <div className="horizontal-experience">
      <div
        className="horizontal-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Minevia introduction. Scroll or swipe horizontally to explore."
      >
        {children}
      </div>

      <div className="stage-controls" aria-label="Page sections">
        <button
          className="stage-arrow"
          type="button"
          aria-label="Previous section"
          onClick={() => goToPanel(activePanel - 1)}
          disabled={activePanel === 0}
        >
          ←
        </button>
        <div className="stage-progress" aria-hidden="true">
          <span style={{ transform: "scaleX(" + ((activePanel + 1) / panelCount) + ")" }} />
        </div>
        <span className="stage-count">{String(activePanel + 1).padStart(2, "0")} / {String(panelCount).padStart(2, "0")}</span>
        <button
          className="stage-arrow"
          type="button"
          aria-label="Next section"
          onClick={() => goToPanel(activePanel + 1)}
          disabled={activePanel === panelCount - 1}
        >
          →
        </button>
      </div>
    </div>
  );
}
