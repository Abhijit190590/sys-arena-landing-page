import { ContentIcon } from "@/components/landing/content-icon";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionHeading } from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";
import type { Content } from "@/lib/content/schema";

export function Services({ services }: { services: Content["services"] }) {
  return (
    <section id="services" aria-labelledby="services-title" className="px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="services-title"
          label={services.label}
          title={<RichTitle value={services.title} />}
          intro={services.intro}
        />
        <div className="grid gap-14">
          {services.groups.map((group, gi) => (
            <div key={gi}>
              <div className="mb-5 flex items-center gap-4">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">{group.name}</h3>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map(({ icon, title, text, tag }, i) => (
                  <li key={i}>
                    <Reveal className="h-full">
                      <Card className="h-full">
                        <div className="grid size-12 place-items-center rounded-xl border border-lavender/30 bg-violet/15 text-lavender">
                          <ContentIcon name={icon} className="size-6" />
                        </div>
                        <h4 className="mt-5 font-heading text-xl font-semibold">{title}</h4>
                        <p className="mt-2 text-muted">{text}</p>
                        {tag ? (
                          <span className="mt-4 inline-block rounded-lg border border-cyan/30 bg-cyan/10 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-cyan">
                            {tag}
                          </span>
                        ) : null}
                      </Card>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
