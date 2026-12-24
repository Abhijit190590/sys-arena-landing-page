"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/landing/logo";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Freelance", href: "/#freelance" },
  { label: "Games", href: "/#games" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const EVENTS_NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Freelance", href: "/#freelance" },
  { label: "Games", href: "/#games" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const ROUTE_ACTIVE_HREFS: Readonly<Record<string, string>> = {
  "/freelance/final-year-projects": "/#freelance",
  "/freelance/landing-pages": "/#freelance",
  "/freelance/web-apps": "/#freelance",
};

export function Navbar({ nav, variant = "home" }: { nav: Content["nav"]; variant?: "home" | "events" | "subpage" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const links = variant === "home" ? NAV_LINKS : EVENTS_NAV_LINKS;
  const pathname = usePathname();
  const activeHref =
    variant === "subpage" ? ROUTE_ACTIVE_HREFS[pathname] ?? null : active;

  useEffect(() => {
    let frame = 0;
    let resizeFrame = 0;
    // Resolve the sections once instead of re-querying the DOM on every scroll frame.
    const sections =
      variant === "home"
        ? links.flatMap((link) => {
            const sectionId = link.href.split("#")[1];
            if (!sectionId) return [];
            const section = document.getElementById(sectionId);
            return section ? [{ href: link.href, section }] : [];
          })
        : [];

    const update = () => {
      setScrolled((current) => {
        const next = window.scrollY > 8;
        return current === next ? current : next;
      });
      // Reading progress, set directly on the bar so scrolling never re-renders the menu.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty(
        "transform",
        `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`,
      );

      if (sections.length === 0) return;
      const marker = window.innerHeight * 0.35;
      let current = sections[0]?.href ?? "/#home";
      for (const { href, section } of sections) {
        if (section.getBoundingClientRect().top > marker) break;
        current = href;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]?.href ?? current;
      }
      setActive((previous) => previous === current ? previous : current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
    };
  }, [links, variant]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-line bg-page/95 shadow-nav"
          : "border-line/70 bg-page/85",
      )}
    >
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-royal via-rose to-gold"
      />
      {/* Three grid columns keep the desktop links centered independently of the side content. */}
      <nav
        aria-label="Main"
        className="grid h-14 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-6 sm:h-16 sm:px-10 lg:px-12 xl:px-16 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4"
      >
        <Logo />
        <ul className="hidden items-center justify-self-center gap-4 md:flex lg:gap-6">
          {links.map((l) => (
            <li key={`${l.href}-${l.label}`}>
              <a
                href={l.href}
                aria-current={activeHref === l.href ? "true" : undefined}
                className={cn(
                  "relative rounded py-1 text-sm font-medium transition-colors hover:text-lavender",
                  activeHref === l.href
                    ? "text-fg after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-gold"
                    : "text-muted",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-self-end gap-2">
          <a
            href={nav.cta.href}
            className={cn(
              buttonVariants(),
              "hidden min-h-10 md:inline-flex",
            )}
          >
            {nav.cta.label}
          </a>
          <button
            type="button"
            className="inline-grid size-11 place-items-center rounded-xl bg-surface/60 transition-colors hover:bg-elevated md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-elevated px-5 pb-5 sm:px-8 md:hidden"
        >
          <ul>
            {links.map((l) => (
              <li key={`${l.href}-${l.label}`}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={activeHref === l.href ? "true" : undefined}
                  className={cn(
                    "relative block border-b border-line py-3.5 text-base font-medium",
                    activeHref === l.href
                      ? "text-fg after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-gold"
                      : "text-muted",
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={nav.cta.href}
            className={cn(buttonVariants(), "mt-4 w-full")}
          >
            {nav.cta.label}
          </a>
        </div>
      ) : null}
    </header>
  );
}
