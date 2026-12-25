"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ContentIcon } from "@/components/landing/content-icon";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(
  () =>
    import("@/components/landing/hero-scene").then(
      (module) => module.HeroScene,
    ),
  {
    ssr: false,
    loading: () => <HeroFallback />,
  },
);

function HeroFallback() {
  return (
    <div
      className="scene3d relative aspect-square w-72 max-w-full sm:w-[360px] lg:w-[440px]"
      role="img"
      aria-label="SYS-ARENA logo"
    >
      <div className="hero-orbits" aria-hidden="true">
        <span className="hero-orbit hero-orbit--horizontal" />
        <span className="hero-orbit hero-orbit--diagonal-a" />
        <span className="hero-orbit hero-orbit--diagonal-b" />
      </div>
      <Image
        src="/logo-mark.png"
        alt=""
        width={256}
        height={256}
        priority
        className="hero-logo-fallback"
        aria-hidden="true"
      />
    </div>
  );
}

export function Hero({ hero }: { hero: Content["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (
      !ref.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = gsap.context(() => {
      const reveal = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
      gsap.set(reveal, { y: 18, opacity: 0 });
      gsap.to(reveal, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
      });
      gsap.fromTo(
        "[data-hero-logo]",
        { opacity: 0, scale: 0.92, x: 24 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 1,
          delay: 0.12,
          ease: "power3.out",
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      aria-labelledby="hero-title"
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-deep sm:min-h-[calc(100svh-4rem)]"
    >
      <div
        className="bg-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex max-w-site flex-col px-4 py-8 sm:px-6 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:px-8 lg:py-5">
        <div className="grid flex-1 items-center gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)]">
          <div className="max-w-2xl lg:-translate-y-5">
            <h1
              id="hero-title"
              data-hero-reveal
              className="mt-2 max-w-full whitespace-nowrap text-[clamp(2.6rem,6vw,4.75rem)] font-bold leading-[1.04]"
            >
              <RichTitle value="*SYS-ARENA*" />
            </h1>
            <h2
              data-hero-reveal
              className="mt-2 text-[clamp(1rem,2.2vw,1.5rem)] font-semibold leading-snug text-gradient"
            >
              Where Technology Meets Competitive Gaming
            </h2>
            <p
              data-hero-reveal
              className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base"
            >
              {hero.intro.replace(
                "Where Technology Meets Competitive Gaming. ",
                "",
              )}
            </p>
            <div
              data-hero-reveal
              className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Link
                href={hero.primary.href}
                className={cn(
                  buttonVariants(),
                  "min-h-12 px-7 text-base hover:-translate-y-0.5 hover:shadow-glow motion-reduce:transform-none motion-reduce:transition-none",
                )}
              >
                {hero.primary.label}
              </Link>
              <Link
                href={hero.secondary.href}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "min-h-12 px-7 text-base hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-lavender/10 hover:text-fg motion-reduce:transform-none motion-reduce:transition-none",
                )}
              >
                {hero.secondary.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul
              data-hero-reveal
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
            >
              {hero.facts.map((f) => (
                <li key={f.text} className="flex items-center gap-2">
                  <ContentIcon name={f.icon} className="size-4 text-cyan" />
                  {f.text}
                </li>
              ))}
            </ul>
          </div>
          <div
            data-hero-logo
            className="relative flex items-center justify-center"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setSceneReady(true);
            }}
            onPointerDown={(event) => {
              if (event.pointerType === "touch") setSceneReady(true);
            }}
          >
            <div className="transition-transform duration-300 ease-out hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none">
              {sceneReady ? <HeroScene /> : <HeroFallback />}
            </div>
          </div>
        </div>
        <ul
          data-hero-reveal
          aria-label="What we cover"
          className="flex flex-wrap justify-center gap-2 pb-1 pt-3 lg:pb-2"
        >
          {hero.chips.map((c) => (
            <li
              key={c}
              className="rounded-lg border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
