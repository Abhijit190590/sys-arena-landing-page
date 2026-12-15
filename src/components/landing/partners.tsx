import { Check } from "lucide-react";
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
    <section aria-labelledby="partners-title" className="border-y border-line bg-deep px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="mx-auto max-w-site">
        <SectionHeading id="partners-title" label={partners.label} title={<RichTitle value={partners.title} />} />
        <div className="grid gap-5 md:grid-cols-2">
          {partners.offers.map(({ icon, title, points }, i) => (
            <Reveal key={i} className="h-full">
              <Card className="h-full p-8">
                <ContentIcon name={icon} className="size-8 text-lavender" />
                <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
                <ul className="mt-5 grid gap-3">
                  {points.map((p, j) => (
                    <li key={j} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
        <a href={partners.cta.href} className={cn(buttonVariants(), "mt-10 min-h-12 px-6")}>
          {partners.cta.label}
        </a>
      </div>
    </section>
  );
}
