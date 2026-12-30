"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import { useEffect, useRef } from "react";
import { ContentIcon } from "@/components/landing/content-icon";
import { RichTitle } from "@/components/landing/rich-title";
import {
  SectionHeading,
  SectionLabel,
} from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  ProjectInquiryModalProvider,
  useProjectInquiryModal,
} from "@/components/landing/project-inquiry-modal";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const CLIENT_DESCRIPTION =
  "From final-year projects to landing pages for products, events and personal brands, share your requirements and let our team bring your idea to life.";

const FREELANCER_DESCRIPTION =
  "We're building opportunities for developers, designers and creative minds to collaborate, gain experience and work on exciting client projects.";

export function Services({ services }: { services: Content["services"] }) {
  return (
    <ProjectInquiryModalProvider>
      <ServicesContent services={services} />
    </ProjectInquiryModalProvider>
  );
}

function ServicesContent({ services }: { services: Content["services"] }) {
  const { openProjectInquiry } = useProjectInquiryModal();
  const sectionRef = useRef<HTMLElement>(null);
  const offers =
    services.groups.find(
      (group) => group.name === "Freelance & Digital Solutions",
    )?.items ?? [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let active = true;
    let media:
      | ReturnType<(typeof import("gsap"))["gsap"]["matchMedia"]>
      | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ gsap }, { ScrollTrigger }]) => {
            if (!active) return;
            gsap.registerPlugin(ScrollTrigger);
            media = gsap.matchMedia();
            media.add("(prefers-reduced-motion: no-preference)", () => {
              const panels = gsap.utils.toArray<HTMLElement>(
                "[data-hub-panel]",
                section,
              );
              gsap.fromTo(
                panels,
                { autoAlpha: 0, y: 24 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.75,
                  stagger: 0.13,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: section,
                    start: "top 76%",
                    toggleActions: "play none none reset",
                  },
                },
              );
            });
          },
        );
      },
      { rootMargin: "200px" },
    );
    observer.observe(section);

    return () => {
      active = false;
      observer.disconnect();
      media?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="freelance"
      aria-labelledby="services-title"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="services-title"
          label={services.label}
          title={<RichTitle value={services.title} />}
          intro={services.intro}
        />
        <div className="grid items-stretch gap-5 lg:grid-cols-[1.25fr_0.85fr]">
          <Card
            data-hub-panel
            className="h-full border-cyan/20 bg-surface/75 p-5 shadow-[0_24px_70px_rgb(0_0_0/0.2)] sm:p-7 lg:p-8"
          >
            <SectionLabel>For Clients</SectionLabel>
            <h3 className="mt-3 font-heading text-2xl font-semibold leading-tight text-fg sm:text-3xl">
              Have a Project in Mind?
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              {CLIENT_DESCRIPTION}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {offers.map(({ icon, title, text, tag, href }) => (
                <li key={title}>
                  <article className="group/offer relative flex h-full min-h-44 flex-col rounded-lg border border-line bg-page/45 p-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-surface/90 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold/25 bg-cyan/10 text-cyan transition-colors group-hover/offer:border-gold/50">
                        <ContentIcon name={icon} className="size-5" />
                      </span>
                      {tag ? (
                        <span className="rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-gold">
                          {tag}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="mt-4 font-heading text-lg font-semibold leading-snug text-fg">
                      {title}
                    </h4>
                    <p className="mt-2 flex-1 text-xs leading-5 text-muted sm:text-sm">
                      {text}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded text-xs font-semibold text-cyan transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                      >
                        Explore{" "}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={openProjectInquiry}
              className={cn(
                buttonVariants(),
                "mt-6 min-h-12 w-full gap-2 px-6 hover:-translate-y-0.5 hover:shadow-glow sm:w-fit",
              )}
            >
              Start Your Project{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </Card>

          <Card
            data-hub-panel
            className="relative flex h-full min-h-105 flex-col overflow-hidden border-gold/20 bg-deep p-6 sm:p-8"
          >
            <div className="relative flex items-center justify-between gap-4">
              <SectionLabel>For Freelancers</SectionLabel>
              <span className="grid size-10 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <Clock3 className="size-4" aria-hidden="true" />
              </span>
            </div>
            <h3 className="relative mt-3 max-w-sm font-heading text-2xl font-semibold leading-tight text-fg sm:text-3xl">
              Want to Work on Real Projects?
            </h3>
            <p className="relative mt-4 text-sm leading-6 text-muted sm:text-base">
              {FREELANCER_DESCRIPTION}
            </p>

            <div className="relative mt-8 flex min-h-28 items-center gap-4 overflow-hidden rounded-lg border border-gold/20 bg-page/45 px-5 py-4">
              <span
                className="h-10 w-px shrink-0 bg-gold/40"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-gold">
                  THE NEXT CHAPTER
                </p>
                <p className="mt-1 font-heading text-2xl font-semibold tracking-wide text-fg sm:text-3xl">
                  COMING SOON
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled
              className="relative mt-auto min-h-12 w-full cursor-not-allowed rounded-xl border border-line bg-surface/70 px-6 font-semibold text-muted opacity-80 sm:mt-8"
              aria-label="Freelancer onboarding is coming soon"
            >
              Coming Soon
            </button>
          </Card>
        </div>
      </div>
    </section>
  );
}
