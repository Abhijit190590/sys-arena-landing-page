import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";
import type { Content } from "@/lib/content/schema";

export function WhyUs({ why }: { why: Content["why"] }) {
  return (
    <section id="why" aria-labelledby="why-title" className="px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="mx-auto max-w-site">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <SectionLabel>{why.label}</SectionLabel>
          <h2 id="why-title" className="mt-3 text-3xl font-bold sm:text-4xl">
            <RichTitle value={why.title} />
          </h2>
          {why.intro ? <p className="mt-4 text-lg text-muted">{why.intro}</p> : null}
        </Reveal>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((r, i) => (
            <li key={i}>
              <Reveal className="h-full">
                <Card className="h-full">
                  <span className="font-mono text-sm tracking-widest text-cyan">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.text}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
