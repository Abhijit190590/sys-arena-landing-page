"use client";

import { ArrowRight, Check, Clock3 } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { ProjectInquiryModalProvider, useProjectInquiryModal } from "@/components/landing/project-inquiry-modal";
import { SectionLabel } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";

type OfferSlug = "final-year-projects" | "landing-pages" | "web-apps";

const OFFERS: Record<
  OfferSlug,
  {
    label: string;
    title: string;
    description: string;
    details: string[];
    comingSoon?: boolean;
  }
> = {
  "final-year-projects": {
    label: "FINAL YEAR PROJECTS",
    title: "Build Your Final Year Project With Us.",
    description:
      "Our team can help shape and build a final-year project around your academic requirements, project brief and timeline.",
    details: [
      "Discuss your project idea and academic requirements",
      "Plan a focused scope for your digital project",
      "Build a polished experience that is clear and easy to present",
    ],
  },
  "landing-pages": {
    label: "LANDING PAGES",
    title: "Give Your Idea a Clear Place to Land.",
    description:
      "Beautiful, responsive and conversion-focused landing pages for startups, products, events and personal brands.",
    details: [
      "Responsive layouts for desktop and mobile",
      "Clear content hierarchy and focused calls to action",
      "A look and feel tailored to your product, event or brand",
    ],
  },
  "web-apps": {
    label: "WEB APPLICATIONS",
    title: "Web App Development Is Coming Soon.",
    description:
      "Interactive web applications, dashboards and custom digital solutions are on our roadmap. We are not accepting web-app projects yet.",
    details: [],
    comingSoon: true,
  },
};

export function FreelanceOfferPage({
  content,
  offer,
}: {
  content: Content;
  offer: OfferSlug;
}) {
  return (
    <ProjectInquiryModalProvider>
      <OfferPageContent content={content} offer={offer} />
    </ProjectInquiryModalProvider>
  );
}

function OfferPageContent({ content, offer }: { content: Content; offer: OfferSlug }) {
  const { openProjectInquiry } = useProjectInquiryModal();
  const details = OFFERS[offer];

  return (
    <>
      <Navbar nav={content.nav} variant="subpage" />
      <main>
        <section
          aria-labelledby="freelance-offer-title"
          className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
          <div
            className="pointer-events-none absolute -right-36 top-12 -z-10 size-[34rem] rounded-full bg-cyan/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-[30rem] rounded-full bg-gold/8 blur-3xl"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-site">
            <Link
              href="/#freelance"
              className="inline-flex items-center gap-2 rounded text-sm font-medium text-muted transition-colors hover:text-cyan"
            >
              <ArrowRight className="size-4 rotate-180" aria-hidden="true" />
              Back to Freelance Project Hub
            </Link>

            <div className="mt-10 grid items-start gap-10 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <SectionLabel>{details.label}</SectionLabel>
                <h1
                  id="freelance-offer-title"
                  className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.08] text-fg sm:text-5xl lg:text-6xl"
                >
                  {details.title}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                  {details.description}
                </p>
                {details.comingSoon ? (
                  <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold/35 bg-gold/10 px-4 py-2.5">
                    <Clock3 className="size-4 text-gold" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-gold">
                      COMING SOON
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openProjectInquiry}
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 font-semibold text-button-fg transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
                  >
                    Start Your Project <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <aside className="relative overflow-hidden rounded-3xl border border-line bg-surface/75 p-6 shadow-[0_24px_70px_rgb(0_0_0/0.24)] backdrop-blur-md sm:p-8">
                <div
                  className="pointer-events-none absolute -right-12 -top-14 size-48 rounded-full bg-cyan/10 blur-3xl"
                  aria-hidden="true"
                />
                <SectionLabel>{details.comingSoon ? "ON THE ROADMAP" : "HOW WE CAN HELP"}</SectionLabel>
                {details.comingSoon ? (
                  <div className="relative mt-5 border-y border-gold/20 py-8">
                    <p className="font-heading text-3xl font-semibold text-fg sm:text-4xl">
                      COMING SOON
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      This service is still in development. There is no waitlist or registration form yet.
                    </p>
                  </div>
                ) : (
                  <ul className="relative mt-6 grid gap-4">
                    {details.details.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-muted">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href="/#freelance"
                  className="relative mt-8 inline-flex items-center gap-2 rounded text-sm font-semibold text-cyan transition-colors hover:text-gold"
                >
                  Explore the Project Hub <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer footer={content.footer} site={content.site} variant="subpage" />
    </>
  );
}
