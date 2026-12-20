import Image from "next/image";
import type { ReactNode } from "react";
import { ContentIcon } from "@/components/landing/content-icon";
import { CountUp } from "@/components/landing/count-up";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";
import { visibleMembers } from "@/lib/team";

export function About({ about, team }: { about: Content["about"]; team: Content["team"] }) {
  // Real counts from the team list, never typed by hand.
  const members = visibleMembers(team);
  const facts: { value: ReactNode; label: string }[] = [
    { value: <CountUp value={members.length} />, label: "Team members" },
    { value: <CountUp value={new Set(members.map((m) => m.group)).size} />, label: "Teams" },
    ...(about.founded ? [{ value: about.founded, label: "Founded" }] : []),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-20 sm:px-6 lg:px-8 sm:py-28">
      <div className="mx-auto grid max-w-site items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionLabel>{about.label}</SectionLabel>
          <h2 id="about-title" className="mt-3 text-3xl font-bold sm:text-4xl">
            <RichTitle value={about.title} />
          </h2>
          <p className="mt-5 text-lg text-muted">{about.body}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.pillars.map(({ icon, title, text }, i) => (
              <li key={i}>
                <ContentIcon name={icon} className="size-6 text-lavender" />
                <p className="mt-2 font-heading font-semibold">{title}</p>
                <p className="text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-deep">
            <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <Image
              src="/brand/logo-full.webp"
              alt={about.imageAlt}
              width={800}
              height={800}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="relative mx-auto aspect-[4/3] w-full object-cover"
            />
            <dl
              className="relative grid border-t border-line"
              style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, 1fr))` }}
            >
              {facts.map((f) => (
                <div key={f.label} className="border-line p-4 text-center not-last:border-r sm:p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{f.label}</dt>
                  <dd className="text-gradient mt-1 font-heading text-2xl font-bold sm:text-3xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
