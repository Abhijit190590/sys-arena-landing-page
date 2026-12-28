"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function SmokeCursor() {
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    const root = document.documentElement;
    root.classList.remove("smoke-cursor-enabled");
    if (!cursor || !trail) return;

    const particles = Array.from(trail.querySelectorAll<HTMLSpanElement>(".smoke-cursor-particle"));
    let frame = 0;
    let x = 0;
    let y = 0;
    let previousX: number | null = null;
    let previousY: number | null = null;
    let lastTrailAt = 0;
    let nextParticle = 0;

    const hide = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      cursor.dataset.visible = "false";
      root.classList.remove("smoke-cursor-enabled");
      previousX = null;
      previousY = null;
    };

    const emitParticle = (dx: number) => {
      const now = performance.now();
      if (now - lastTrailAt < 55) return;

      for (let offset = 0; offset < particles.length; offset += 1) {
        const index = (nextParticle + offset) % particles.length;
        const particle = particles[index];
        if (particle.dataset.active === "true") continue;

        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.setProperty("--smoke-drift-x", `${Math.max(-7, Math.min(7, -dx * 0.12))}px`);
        particle.dataset.active = "true";
        nextParticle = (index + 1) % particles.length;
        lastTrailAt = now;
        return;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!hover.matches) {
        hide();
        return;
      }
      if (event.pointerType !== "mouse") return;

      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']")) {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        cursor.dataset.visible = "true";
        root.classList.add("smoke-cursor-enabled");

        if (previousX !== null && !reducedMotion.matches) {
          const dx = x - previousX;
          const dy = y - (previousY ?? y);
          if (Math.abs(dx) + Math.abs(dy) >= 7) emitParticle(dx);
        }
        previousX = x;
        previousY = y;
      });
    };

    const onPointerLeave = () => hide();
    const onHoverChange = () => {
      if (!hover.matches) hide();
    };
    const onReducedMotionChange = () => {
      if (reducedMotion.matches) {
        particles.forEach((particle) => {
          particle.dataset.active = "false";
        });
      }
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target instanceof HTMLSpanElement) event.target.dataset.active = "false";
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    hover.addEventListener("change", onHoverChange);
    reducedMotion.addEventListener("change", onReducedMotionChange);
    trail.addEventListener("animationend", onAnimationEnd);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      hover.removeEventListener("change", onHoverChange);
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      trail.removeEventListener("animationend", onAnimationEnd);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("smoke-cursor-enabled");
    };
  }, [portalRoot]);

  if (!portalRoot) return null;

  return createPortal(
    <>
      <div
        ref={cursorRef}
        className="smoke-cursor"
        aria-hidden="true"
        data-visible="false"
      >
        <span className="smoke-cursor-core" />
      </div>
      <div ref={trailRef} className="smoke-cursor-trail" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className="smoke-cursor-particle" data-active="false" />
        ))}
      </div>
    </>,
    portalRoot,
  );
}
