"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [textTarget, setTextTarget] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");
    let frame = 0;
    let x = -100;
    let y = -100;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      x = event.clientX;
      y = event.clientY;

      const target = document.elementFromPoint(x, y) as HTMLElement | null;
      setInteractive(Boolean(target?.closest("a, button, [role='button'], input, select, textarea")));
      setTextTarget(Boolean(target?.closest("[data-cursor-text]")));

      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
        frame = 0;
      });
    };

    const leave = () => {
      cursor.style.opacity = "0";
      setInteractive(false);
      setTextTarget(false);
    };

    const enter = () => {
      cursor.style.opacity = "1";
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    window.addEventListener("pointerenter", enter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerenter", enter);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={cursorRef} className={["custom-cursor", interactive ? "is-interactive" : "", textTarget ? "is-text" : ""].join(" ")} aria-hidden="true">
      <span className="cursor-core" />
      <span className="cursor-ring" />
    </div>
  );
}
