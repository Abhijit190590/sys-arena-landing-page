import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COD_ART = {
  src: "/games/cod-mobile.webp",
  alt: "A competitor focused on a large screen in a dramatic esports arena",
  position: "center 42%",
};

const GAME_ART: Record<string, { src: string; alt: string; position: string }> = {
  "COD Mobile": COD_ART,
  COD: COD_ART,
  BGMI: {
    src: "/games/bgmi.webp",
    alt: "Hands gripping a game controller during a competitive match",
    position: "center 58%",
  },
  "Free Fire": {
    src: "/games/free-fire.webp",
    alt: "A crowd gathered under cinematic lights at a live gaming event",
    position: "center 50%",
  },
  Valorant: {
    src: "/games/valorant.webp",
    alt: "A team collaborating around computers in a competitive tech setting",
    position: "center 44%",
  },
};

const ACCENTS: Record<Content["games"]["items"][number]["accent"], { wash: string; text: string }> = {
  violet: { wash: "from-violet/25", text: "text-lavender" },
  cyan: { wash: "from-cyan/20", text: "text-cyan" },
  fuchsia: { wash: "from-fuchsia/25", text: "text-fuchsia" },
  indigo: { wash: "from-indigo/20", text: "text-lavender" },
};

export function Games({ games }: { games: Content["games"] }) {
  return (
    <section id="games" aria-labelledby="games-title" className="px-4 py-14 sm:px-6 lg:px-8 sm:py-16">
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="games-title"
          label={games.label}
          title={<RichTitle value={games.title} />}
          intro={games.intro}
        />
        <div className="mb-5 flex justify-end">
          <Link
            href="https://event.sys-arena.co.in/events"
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-cyan transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Explore Events
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {games.items.map((game) => {
            const art = GAME_ART[game.name];
            const accent = ACCENTS[game.accent];
            if (!art) throw new Error(`Missing game artwork for "${game.name}".`);

            return (
              <li key={game.name}>
                <Reveal>
                  <article className="spotlight tilt group relative mx-auto h-[360px] w-full max-w-[320px] overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_18px_48px_rgb(0_0_0/0.28)] transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_24px_58px_rgb(0_0_0/0.4)] motion-reduce:transform-none motion-reduce:transition-none sm:h-[400px] lg:h-[430px]">
                    <Image
                      src={art.src}
                      alt={art.alt}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 88vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                      style={{ objectPosition: art.position }}
                    />
                    <div className={`absolute inset-0 bg-linear-to-br ${accent.wash} via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-75`} aria-hidden="true" />
                    <div className="absolute inset-0 bg-linear-to-t from-deep via-deep/35 to-deep/5 transition-colors duration-500 group-hover:from-deep/95" aria-hidden="true" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                      <span className="mb-3 block h-px w-10 bg-gold/80 transition-[width] duration-500 group-hover:w-16" aria-hidden="true" />
                      <h3 className="font-heading text-2xl font-bold leading-tight text-fg sm:text-3xl">{game.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{game.full}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex justify-center">
          <Link
            href="https://event.sys-arena.co.in/events"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-12 px-6 text-base hover:-translate-y-0.5 hover:border-gold/55 hover:bg-gold/10",
            )}
          >
            See Upcoming Events
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
