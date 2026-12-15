import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ContentIcon } from "@/components/landing/content-icon";
import { Countdown } from "@/components/landing/countdown";
import { LiveBadge } from "@/components/landing/live-badge";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { formatEventDate, type LandingEvent } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

/** `next` is the next open event from the event site, or undefined when nothing is open. */
export function Hero({ hero, next }: { hero: Content["hero"]; next?: LandingEvent }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-deep">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-violet/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-20 size-[28rem] rounded-full bg-cyan/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Centered stack, aligned like the event.sys-arena.co.in hero. */}
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="relative grid size-28 place-items-center sm:size-32" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-line" />
          <div className="absolute inset-4 rounded-full bg-violet/25 blur-xl" />
          <div className="absolute inset-0 rounded-full border-t border-cyan/60 motion-safe:animate-[spin_14s_linear_infinite]" />
          <Image
            src="/logo-mark.png"
            alt=""
            width={228}
            height={256}
            priority
            sizes="(min-width: 640px) 80px, 64px"
            className="relative w-16 drop-shadow-[0_0_24px_rgb(124_58_237_/_0.55)] sm:w-20"
          />
        </div>
        {/* Only claim "registrations open" when an event really is open. */}
        {next && hero.badge ? <div className="mt-6"><LiveBadge>{hero.badge}</LiveBadge></div> : null}
        <h1 id="hero-title" className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
          <RichTitle value={hero.title} />
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">{hero.intro}</p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href={hero.primary.href} className={cn(buttonVariants(), "min-h-12 px-7 text-base")}>
            {hero.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href={hero.secondary.href} className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-7 text-base")}>
            {hero.secondary.label}
          </a>
        </div>
        {next ? (
          <a
            href={next.href}
            className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-surface/70 py-1.5 pl-1.5 pr-4 text-sm backdrop-blur transition-colors hover:border-lavender/50"
          >
            <span className="rounded-full bg-violet/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-lavender">
              Next up
            </span>
            <span className="min-w-0 truncate font-medium">{next.title}</span>
            <span className="shrink-0 text-muted">
              starts{" "}
              <span className="font-mono text-fg">
                <Countdown to={next.startsAt} prefix="in " fallback={`on ${formatEventDate(next.startsAt)}`} done="now" />
              </span>
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        ) : null}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted">
          {hero.facts.map((f) => (
            <li key={f.text} className="flex items-center gap-2">
              <ContentIcon name={f.icon} className="size-4 text-cyan" />
              {f.text}
            </li>
          ))}
        </ul>
        <ul aria-label="What we cover" className="mt-6 flex flex-wrap justify-center gap-2">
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
