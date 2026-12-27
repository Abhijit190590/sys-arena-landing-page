import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function CtaBand({ cta }: { cta: Content["cta"] }) {
  return (
    <section id="cta" aria-labelledby="cta-title" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <Reveal className="relative mx-auto mt-8 flex min-h-[360px] max-w-site flex-col items-center justify-center overflow-hidden rounded-3xl border border-line bg-linear-to-br from-deep via-forest to-emerald px-6 py-14 text-center shadow-[0_24px_70px_rgb(7_16_15/0.42)] sm:mt-12 sm:px-12 sm:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-ocean-jade/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 right-[-8%] size-80 rounded-full bg-antique-champagne/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative w-full">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl">
            <RichTitle value={cta.title} />
          </h2>
          {cta.intro ? <p className="mx-auto mt-4 max-w-lg text-lg text-muted">{cta.intro}</p> : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={cta.primary.href}
              className={cn(
                buttonVariants(),
                "min-h-12 border border-emerald/25 bg-emerald px-7 text-base text-button-fg shadow-[0_12px_32px_rgb(23_107_104/0.18)] hover:-translate-y-0.5 hover:bg-emerald hover:text-button-fg hover:brightness-105 active:translate-y-0 active:bg-emerald motion-reduce:transform-none",
              )}
            >
              {cta.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={cta.secondary.href} className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-7 text-base")}>
              {cta.secondary.label}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
