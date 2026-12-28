"use client";

import type { MouseEvent, ReactNode } from "react";

export function FooterHashLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (!document.getElementById(href.slice(1))) return;

    event.preventDefault();
    if (window.location.hash !== href) {
      window.history.pushState(window.history.state, "", href);
    }
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
