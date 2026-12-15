"use client";

import { useEffect } from "react";

const MAX_TILT = 7; // degrees

/**
 * One listener for the whole page. It tells the card under the mouse where the pointer is
 * (for the glow) and tilts `.tilt` cards in 3D towards it.
 */
export function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let tilted: HTMLElement | null = null;

    const resetTilt = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = e.target as Element | null;
        const el = target?.closest<HTMLElement>(".spotlight");
        const card = target?.closest<HTMLElement>(".tilt");
        if (card !== tilted) resetTilt();
        if (el) {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        if (card && !reduce.matches) {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--rx", `${(-py * MAX_TILT * 2).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${(px * MAX_TILT * 2).toFixed(2)}deg`);
          tilted = card;
        }
      });
    };
    const onLeave = () => resetTilt();

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      resetTilt();
    };
  }, []);
  return null;
}
