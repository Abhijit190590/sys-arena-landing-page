"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Logo with three orbiting rings in 3D. On desktop it turns slightly towards the pointer. */
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--hx", `${(x * 28).toFixed(1)}deg`);
        el.style.setProperty("--hy", `${(-y * 22).toFixed(1)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="scene3d relative size-40 sm:size-48" aria-hidden="true">
      <div className="scene3d-stage">
        <div className="absolute inset-6 rounded-full bg-violet/30 blur-2xl" />
        <div className="scene3d-ring" data-ring="a" style={{ ["--tx" as string]: "72deg", ["--ty" as string]: "0deg" }} />
        <div className="scene3d-ring" data-ring="b" style={{ ["--tx" as string]: "72deg", ["--ty" as string]: "60deg" }} />
        <div className="scene3d-ring" data-ring="c" style={{ ["--tx" as string]: "72deg", ["--ty" as string]: "-60deg" }} />
        <div className="scene3d-float absolute inset-0 grid place-items-center" style={{ transformStyle: "preserve-3d" }}>
          <Image
            src="/logo-mark.png"
            alt=""
            width={228}
            height={256}
            priority
            sizes="(min-width: 640px) 104px, 88px"
            className="w-[5.5rem] drop-shadow-[0_0_28px_rgb(124_58_237_/_0.6)] sm:w-26"
          />
        </div>
      </div>
    </div>
  );
}
