"use client";

import { useRef, useState, type HTMLAttributes, type ReactNode } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}—=+*^?#";

type ScrambleTextProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  value: string;
};

export function ScrambleText({
  children,
  value,
  className = "",
  ...props
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(value);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  function scramble() {
    if (timer.current) clearInterval(timer.current);

    let frame = 0;
    const duration = 18;
    const revealAt = value.split("").map((_, index) =>
      Math.floor((index / Math.max(1, value.length - 1)) * (duration - 4)),
    );

    timer.current = setInterval(() => {
      frame += 1;
      const next = value
        .split("")
        .map((character, index) => {
          if (character === " " || character === "\n") return character;
          if (frame >= (revealAt[index] ?? 0) + 4) return character;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame >= duration) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setDisplay(value);
      }
    }, 24);
  }

  return (
    <span
      className={"scramble-text " + className}
      onPointerEnter={scramble}
      data-cursor-text="true"
      aria-label={value}
      {...props}
    >
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{children}</span>
    </span>
  );
}
