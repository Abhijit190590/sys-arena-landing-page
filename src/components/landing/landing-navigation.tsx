"use client";

import { useState } from "react";
import { Navbar } from "@/components/landing/navbar";
import {
  ScrollUrlSync,
  type TrackedSectionId,
} from "@/components/landing/scroll-url-sync";
import type { Content } from "@/lib/content/schema";

const NAVBAR_HREF_BY_SECTION = {
  home: "/#home",
  about: "/#about",
  freelance: "/#freelance",
  team: "/#team",
  contact: "/#contact",
} as const;

export function LandingNavigation({ nav }: { nav: Content["nav"] }) {
  const [activeSectionId, setActiveSectionId] = useState<TrackedSectionId | null>(null);
  const activeHref =
    activeSectionId && activeSectionId in NAVBAR_HREF_BY_SECTION
      ? NAVBAR_HREF_BY_SECTION[
          activeSectionId as keyof typeof NAVBAR_HREF_BY_SECTION
        ]
      : null;

  return (
    <>
      <Navbar
        nav={nav}
        activeHref={activeHref}
        onNavigate={(href) => {
          const id = href.split("#")[1];
          if (id) setActiveSectionId(id as TrackedSectionId);
        }}
      />
      <ScrollUrlSync onActiveSection={setActiveSectionId} />
    </>
  );
}
