"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [textTarget, setTextTarget] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let frame = 0;
    let x = -100;
    let y = -100;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
        frame = 0;
      });
    };

    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactiveTarget = target?.closest("a, button, [role='button'], input, select, textarea");
      const textTarget = target?.closest("[data-cursor-text]");

      setInteractive(Boolean(interactiveTarget));
      setTextTarget(Boolean(textTarget));
    };

    const leave = () => {
      setInteractive(false);
      setTextTarget(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", leave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", leave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={[
        "custom-cursor",
        interactive ? "is-interactive" : "",
        textTarget ? "is-text" : "",
      ].join(" ")}
      aria-hidden="true"
    >
      <span className="cursor-core" />
      <span className="cursor-ring" />
    </div>
  );
}
