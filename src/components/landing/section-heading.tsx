import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
      {children}
    </span>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  id,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  id: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <SectionLabel>{label}</SectionLabel>
      <h2 id={id} className="mt-3 text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lg text-muted">{intro}</p> : null}
    </div>
  );
}
