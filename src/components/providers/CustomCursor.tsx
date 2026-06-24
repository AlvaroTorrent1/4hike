"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) return;
    const frame = window.requestAnimationFrame(() => setVisible(true));

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor='expand']"));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[9999] hidden md:block"
      style={{ left: pos.x, top: pos.y, transform: "translate(-50%,-50%)" }}
    >
      <div
        className="rounded-full border border-ink transition-all duration-200 ease-out"
        style={{
          width: hovering ? 40 : 8,
          height: hovering ? 40 : 8,
          background: hovering ? "transparent" : "#111",
          opacity: hovering ? 0.3 : 1,
        }}
      />
    </div>
  );
}
