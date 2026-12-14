"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/landing/logo";
import { ThemeToggle } from "@/components/landing/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function Navbar({ nav }: { nav: Content["nav"] }) {
  const NAV_LINKS = nav.links;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Reading progress, set directly on the bar so scrolling never re-renders the menu.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the link of the section in the middle of the screen.
    const sections = NAV_LINKS.filter((l) => /^#[\w-]+$/.test(l.href)).map((l) => document.querySelector<HTMLElement>(l.href)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [NAV_LINKS]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "border-line bg-page/90 shadow-nav" : "border-transparent bg-page/40",
      )}
    >
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-lavender via-fuchsia to-cyan"
      />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={`${l.href}-${l.label}`}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={cn(
                  "relative rounded py-1 text-sm font-medium transition-colors hover:text-fg",
                  active === l.href
                    ? "text-fg after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-linear-to-r after:from-lavender after:to-cyan"
                    : "text-muted",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={nav.cta.href} className={cn(buttonVariants(), "hidden min-h-10 md:inline-flex")}>
            {nav.cta.label}
          </a>
          <button
            type="button"
            className="inline-grid size-11 place-items-center rounded-xl border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-page px-5 pb-5 md:hidden">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={`${l.href}-${l.label}`}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3.5 text-base font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={nav.cta.href} className={cn(buttonVariants(), "mt-4 w-full")}>
            {nav.cta.label}
          </a>
        </div>
      ) : null}
    </header>
  );
}
