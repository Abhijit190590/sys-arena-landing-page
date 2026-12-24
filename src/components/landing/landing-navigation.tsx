"use client";

import { useState } from "react";
import { Navbar } from "@/components/landing/navbar";
import { ScrollUrlSync } from "@/components/landing/scroll-url-sync";
import type { Content } from "@/lib/content/schema";

export function LandingNavigation({ nav }: { nav: Content["nav"] }) {
  const [activeHref, setActiveHref] = useState<string | null>(null);

  return (
    <>
      <Navbar nav={nav} activeHref={activeHref} onNavigate={setActiveHref} />
      <ScrollUrlSync onActiveSection={setActiveHref} />
    </>
  );
}
