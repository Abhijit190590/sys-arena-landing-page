"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/landing/logo";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Freelance", href: "/#freelance" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const EVENTS_NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Freelance", href: "/#freelance" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const ROUTE_ACTIVE_HREFS: Readonly<Record<string, string>> = {
  "/freelance/final-year-projects": "/#freelance",
  "/freelance/landing-pages": "/#freelance",
  "/freelance/web-apps": "/#freelance",
};

export function Navbar({
  nav,
  variant = "home",
  activeHref: activeHrefProp,
  onNavigate,
}: {
  nav: Content["nav"];
  variant?: "home" | "events" | "subpage";
  activeHref?: string | null;
  onNavigate?: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = variant === "home" ? NAV_LINKS : EVENTS_NAV_LINKS;
  const pathname = usePathname();
  const activeHref =
    variant === "subpage" ? ROUTE_ACTIVE_HREFS[pathname] ?? null : activeHrefProp;

  useEffect(() => {
    let frame = 0;
    let resizeFrame = 0;
    const update = () => {
      setScrolled((current) => {
        const next = window.scrollY > 8;
        return current === next ? current : next;
      });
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
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-site rounded-2xl backdrop-blur-md transition-[background-color] duration-300",
        scrolled
          ? "bg-page/90"
          : "bg-page/72",
      )}
    >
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
                onClick={() => onNavigate?.(l.href)}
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
                  onClick={() => {
                    onNavigate?.(l.href);
                    setOpen(false);
                  }}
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
