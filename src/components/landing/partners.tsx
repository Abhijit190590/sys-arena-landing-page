import { ContentIcon } from "@/components/landing/content-icon";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionHeading } from "@/components/landing/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function Partners({ partners }: { partners: Content["partners"] }) {
  return (
    <section aria-labelledby="partners-title" className="border-y border-line bg-deep px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
      <div className="mx-auto max-w-site">
        <SectionHeading id="partners-title" label={partners.label} title={<RichTitle value={partners.title} />} />
        <div className="grid gap-5 md:grid-cols-2">
          {partners.offers.map(({ icon, title, points }, i) => (
            <Reveal key={i} className="h-full">
              <Card className="flex h-full items-start gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lavender/30 bg-violet/15 text-lavender">
                  <ContentIcon name={icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <ul className="mt-2 grid gap-2 text-sm text-muted">
                  {points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <a href={partners.cta.href} className={cn(buttonVariants(), "mt-6 min-h-12 px-6")}>
          {partners.cta.label}
        </a>
      </div>
    </section>
  );
}
