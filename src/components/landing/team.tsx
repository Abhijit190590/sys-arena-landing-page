"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InstagramIcon } from "@/components/landing/instagram-icon";
import { SOCIAL_ICONS } from "@/components/landing/social-icons";
import { MemberAvatar } from "@/components/landing/member-avatar";
import { Reveal } from "@/components/landing/reveal";
import {
  SectionHeading,
  SectionLabel,
} from "@/components/landing/section-heading";
import { RichTitle } from "@/components/landing/rich-title";
import type { Content } from "@/lib/content/schema";
import {
  ABHISHEK_CFO_NOTE,
  ABHIJIT_FOUNDER_NOTE,
  initials,
  memberPhoto,
  PRATIKHYA_BACKEND_BIO,
  visibleMembers,
  type Member,
} from "@/lib/team";

const TECH_LINKEDIN_PROFILES: Record<string, string> = {
  "Nikita Maharana": "https://www.linkedin.com/in/nikita-maharana-750580361/",
  "Subham Choudhury": "https://www.linkedin.com/in/subham-choudhury-31451738b",
  "Pratikhya Sahoo": "https://www.linkedin.com/in/pratikhya-9982b0321",
  "Divyakant Pradhan": "https://www.linkedin.com/in/dibyakant-pradhan-27b625457",
};

function NameAndLink({
  member,
  className,
}: {
  member: Member;
  className: string;
}) {
  return (
    <h4 className={className}>
      {member.link ? (
        <a
          href={member.link}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded hover:text-lavender"
        >
          {member.name}
        </a>
      ) : (
        member.name
      )}
    </h4>
  );
}

function FounderCard({ member, groupBlurb }: { member: Member; groupBlurb: string }) {
  const isAbhijitFounder = member.name === "Abhijit Dehury" && member.role === "Founder & CEO";
  const isAbhijitSahoo = member.name === "Abhijit Sahoo";
  const isAbhishekFounder = member.name === "Abhishek Das";
  const [flipped, setFlipped] = useState(false);
  const [focusTarget, setFocusTarget] = useState<"front" | "back" | null>(null);
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const photo = memberPhoto(member);
  const LinkedinIcon = SOCIAL_ICONS.linkedin;
  const founderNote = isAbhijitFounder
    ? (member.bio || ABHIJIT_FOUNDER_NOTE).split("\n\n")
    : [];
  const abhijitSahooNote = isAbhijitSahoo ? (member.bio ?? "").split("\n\n") : [];
  const abhishekNote = isAbhishekFounder
    ? (member.bio || ABHISHEK_CFO_NOTE).split("\n\n")
    : [];
  const founderNoteBody = founderNote.slice(1, -2);
  const founderNoteClosing = founderNote[founderNote.length - 2];
  const founderNoteSignature = founderNote[founderNote.length - 1];

  useEffect(() => {
    if (!focusTarget) return;
    (focusTarget === "back" ? backButtonRef.current : frontButtonRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const handleFlip = (next: boolean, keyboardActivation: boolean) => {
    setFlipped(next);
    if (keyboardActivation) setFocusTarget(next ? "back" : "front");
  };

  return (
    <article
      className="group relative h-[390px] rounded-3xl [perspective:1200px] shadow-[0_0_18px_rgb(240_245_241/0.06),0_10px_28px_rgb(155_217_204/0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0_0_22px_rgb(240_245_241/0.1),0_12px_34px_rgb(155_217_204/0.14)] motion-reduce:transform-none motion-reduce:transition-none sm:h-[500px]"
    >
      <div
        className="relative h-full w-full rounded-3xl transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <button
          ref={frontButtonRef}
          type="button"
          onClick={(event) => handleFlip(true, event.detail === 0 || window.matchMedia("(pointer: coarse)").matches)}
          aria-label={`View details for ${member.name}`}
          tabIndex={flipped ? -1 : 0}
          aria-hidden={flipped}
          className="absolute inset-0 flex w-full flex-col overflow-hidden rounded-3xl border border-line glass-surface text-left shadow-[8px_10px_22px_rgb(0_0_0/0.18)] [backface-visibility:hidden]"
        >
          <span className="relative block aspect-square w-full shrink-0 overflow-hidden bg-deep">
            {photo ? (
              <Image
                src={photo}
                alt={`Portrait of ${member.name}`}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className={`transition-transform duration-500 motion-reduce:transition-none ${
                  member.name === "Abhijit Sahoo"
                    ? "object-cover object-[center_20%]"
                    : "object-cover object-center"
                }`}
              />
            ) : (
              <span className="grid h-full place-items-center bg-linear-to-br from-violet/20 via-surface to-cyan/10 font-heading text-5xl font-bold text-fg">
                {initials(member.name)}
              </span>
            )}
            <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/40 via-transparent to-transparent" aria-hidden="true" />
          </span>
          <span className="flex min-h-0 flex-1 flex-col items-center p-3 pb-4 text-center sm:p-6 sm:pb-8">
            <span className="max-w-full break-words font-heading text-lg font-semibold sm:text-2xl">{member.name}</span>
            {member.role ? <span className="mt-1 text-center text-sm font-medium text-lavender sm:text-base">{member.role}</span> : null}
            {isAbhijitFounder ? (
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">SYS-ARENA</span>
            ) : null}
            <span className="mt-auto pt-3 text-center font-mono text-[10px] uppercase tracking-wider text-lavender">
              {isAbhijitFounder ? "Click or tap to discover his story" : "Click or tap to view profile"}
            </span>
          </span>
        </button>
        <div
          aria-hidden={!flipped}
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-3xl glass-surface p-3 sm:p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] ${
            flipped ? "" : "pointer-events-none"
          }`}
        >
          <button
            ref={backButtonRef}
            type="button"
            onClick={(event) => handleFlip(false, event.detail === 0 || window.matchMedia("(pointer: coarse)").matches)}
            tabIndex={flipped ? 0 : -1}
            aria-label={`Show portrait for ${member.name}`}
            className="flex min-h-0 flex-1 flex-col text-left"
          >
            <span className="font-heading text-xl font-semibold sm:text-2xl">{member.name}</span>
            {member.role ? <span className="mt-1 font-medium text-lavender">{member.role}</span> : null}
            {isAbhijitFounder ? (
              <span
                data-founder-note
                className="mt-3 min-h-0 flex-1 overflow-hidden text-[11px] leading-[16px] text-muted sm:text-xs sm:leading-[18px]"
              >
                <span className="mb-1 block font-heading text-base font-semibold leading-tight text-fg">
                  {founderNote[0]}
                </span>
                {founderNoteBody.map((paragraph, index) => (
                  <span key={index} className="mb-1 block last:mb-0">{paragraph}</span>
                ))}
                <span className="mt-1 block font-medium text-fg">{founderNoteClosing}</span>
                <span className="mt-1 block font-mono text-[10px] tracking-wider text-lavender">
                  {founderNoteSignature}
                </span>
              </span>
            ) : isAbhijitSahoo ? (
              <span className="mt-3 min-h-0 flex-1 overflow-hidden text-[10px] leading-[14px] text-muted sm:text-[11px] sm:leading-[15px]">
                {abhijitSahooNote.map((paragraph, index) => (
                  <span key={index} className="mb-2 block last:mb-0">
                    {paragraph}
                  </span>
                ))}
              </span>
            ) : isAbhishekFounder ? (
              <span className="mt-3 min-h-0 flex-1 overflow-hidden text-[10px] leading-[14px] text-muted sm:text-[11px] sm:leading-[15px]">
                {abhishekNote.map((paragraph, index) => (
                  <span key={index} className="mb-2 block last:mb-0">
                    {paragraph}
                  </span>
                ))}
              </span>
            ) : (
              <span className="mt-4 text-sm leading-6 text-muted">
                {member.bio || groupBlurb}
              </span>
            )}
            <span className="mt-auto pt-3 font-mono text-[10px] uppercase tracking-wider text-lavender">
              Tap or click to return
            </span>
          </button>
          {member.link ? (
            <a
              href={member.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} professional profile`}
              tabIndex={flipped ? 0 : -1}
              className="mt-3 inline-grid size-9 place-items-center rounded-full bg-elevated/70 text-muted transition-colors hover:bg-elevated hover:text-lavender"
            >
              <LinkedinIcon className="size-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function TechCard({
  member,
  flipped,
  onFlip,
  onActivate,
}: {
  member: Member;
  flipped: boolean;
  onFlip: () => void;
  onActivate: () => void;
}) {
  const bio = member.name === "Pratikhya Sahoo" ? PRATIKHYA_BACKEND_BIO : member.bio ?? "";
  const bioLines = bio.split("\n");
  const backTitle = bioLines[0];
  const hasPratikhyaOutro = member.name === "Pratikhya Sahoo";
  const responsibilities = bioLines.slice(1, hasPratikhyaOutro ? -2 : undefined).filter(Boolean);
  const tagline = hasPratikhyaOutro ? bioLines[bioLines.length - 2] : "";
  const signature = hasPratikhyaOutro ? bioLines[bioLines.length - 1] : "";
  const linkedinUrl = TECH_LINKEDIN_PROFILES[member.name];

  const card = (
    <button
      type="button"
      onClick={onFlip}
      onPointerEnter={onActivate}
      onFocus={onActivate}
      aria-label={`${flipped ? "Show profile summary for" : "View details for"} ${member.name}`}
      aria-pressed={flipped}
      className="group relative mx-auto h-56 w-full max-w-[360px] rounded-2xl text-left [perspective:1200px] shadow-[0_0_18px_rgb(240_245_241/0.06),0_10px_28px_rgb(155_217_204/0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0_0_22px_rgb(240_245_241/0.1),0_12px_34px_rgb(155_217_204/0.14)] focus-visible:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span
        className="relative block h-full w-full rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <span className="absolute inset-0 flex items-center gap-3 overflow-hidden rounded-2xl border border-line glass-surface p-3 shadow-[8px_10px_22px_rgb(0_0_0/0.18)] [backface-visibility:hidden] transition-[border-color,box-shadow] group-hover:border-lavender/40 group-hover:shadow-[12px_16px_28px_rgb(0_0_0/0.24)]">
          <MemberAvatar member={member} size="md" />
          <span className="min-w-0">
            <span className="block break-words font-heading text-base font-semibold leading-tight">{member.name}</span>
            {member.role ? <span className="mt-1 block break-words text-sm font-semibold text-lavender">{member.role}</span> : null}
            <span className="mt-2 block font-mono text-[9px] uppercase tracking-wider text-lavender">Click to view profile</span>
          </span>
        </span>
        <span className={`absolute inset-0 flex flex-col justify-center overflow-hidden rounded-2xl border border-lavender/40 glass-surface ${responsibilities.length > 0 ? "p-1.5" : "p-4"} shadow-[12px_16px_28px_rgb(0_0_0/0.24)] [backface-visibility:hidden] [transform:rotateY(180deg)]`}>
          <span className={`font-heading ${responsibilities.length > 0 ? "text-base leading-5" : "text-lg"} font-semibold`}>{member.name}</span>
          {responsibilities.length > 0 ? (
            <>
              <span className="mt-0.5 text-[11px] font-semibold leading-[13px] text-lavender">
                {backTitle}
              </span>
              <ul className="mt-1 shrink-0 list-disc space-y-0.5 pl-3 text-[9px] leading-[13px] text-muted sm:text-[10px] sm:leading-[13px]">
                {responsibilities.map((responsibility) => {
                  const [label, ...details] = responsibility.split(":");
                  return (
                    <li key={responsibility}>
                      {details.length > 0 ? (
                        <>
                          <span className="font-semibold text-fg">{label}:</span>
                          {details.join(":")}
                        </>
                      ) : (
                        responsibility
                      )}
                    </li>
                  );
                })}
              </ul>
              {hasPratikhyaOutro ? (
                <>
                  <span className="mt-1 block text-[9px] font-medium leading-[12px] text-fg">{tagline}</span>
                  <span className="mt-1 block font-mono text-[8px] leading-[11px] text-lavender">{signature}</span>
                </>
              ) : null}
            </>
          ) : (
            <>
              {member.role ? <span className="mt-1 text-base font-semibold text-lavender">{member.role}</span> : null}
              <span className="mt-3 text-sm leading-6 text-muted">
                {member.bio || "Part of the SYS-Arena Tech Team."}
              </span>
            </>
          )}
        </span>
      </span>
    </button>
  );

  if (!linkedinUrl) return card;

  const LinkedinIcon = SOCIAL_ICONS.linkedin;
  return (
    <div     className="relative mx-auto h-56 w-full max-w-[360px]">
      {card}
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
        aria-hidden={flipped}
        tabIndex={flipped ? -1 : 0}
        onClick={(event) => event.stopPropagation()}
        className={`tech-linkedin-link group/link absolute left-3 top-1/2 z-20 grid size-[4.5rem] -translate-y-1/2 place-items-center rounded-full cursor-pointer transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender ${
          flipped ? "pointer-events-none opacity-0" : "opacity-0 hover:opacity-100"
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-deep/45 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
        />
        <LinkedinIcon
          aria-hidden="true"
          className="relative size-5 text-lavender opacity-0 transition-opacity duration-200 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
        />
      </a>
    </div>
  );
}

/**
 * Placeholder for a profile whose photograph, name and designation are still pending.
 * Same card sizing as the crew cards (Anchors and friends); never shows invented details.
 */
function PendingMemberCard({ role }: { role: string }) {
  return (
    <div className="spotlight tilt relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-dashed border-line glass-surface p-4">
      <span
        aria-hidden="true"
        className="grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-linear-to-br from-violet/25 via-surface to-cyan/15 text-lavender"
      >
        <UserRound className="size-7" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h4 className="font-heading text-lg font-semibold">{role}</h4>
        <p className="text-sm text-muted">Photograph and details coming soon.</p>
      </div>
    </div>
  );
}

function instagramHandle(url: string): string | null {
  try {
    const slug = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
    return slug ? `@${slug}` : null;
  } catch {
    return null;
  }
}

/**
 * Card for Brand Ambassadors. Reuses the existing crew-card layout and MemberAvatar
 * presentation (Anchors / Media / Editor), with the Instagram handle as a clickable link.
 * The `link` field holds the full Instagram profile URL; the handle is derived from it.
 */
function AmbassadorCard({ member }: { member: Member }) {
  const instagramUrl = member.link || null;
  const handle = instagramUrl ? instagramHandle(instagramUrl) : null;

  return (
    <div className="spotlight tilt relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line glass-surface p-4 transition-shadow hover:shadow-glow">
      <MemberAvatar member={member} size="md" />
      <div className="min-w-0 flex-1">
        <h4 className="break-words font-heading text-lg font-semibold leading-tight">
          {member.name}
        </h4>
        {member.role ? (
          <p className="mt-0.5 text-sm text-muted">{member.role}</p>
        ) : null}
        {instagramUrl && handle ? (
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on Instagram (${handle}) (opens in a new tab)`}
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-elevated/70 px-2.5 py-1 font-mono text-xs font-medium text-lavender transition-colors hover:bg-elevated hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
          >
            <InstagramIcon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{handle}</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}

function CrewProfileFlipCard({ member }: { member: Member }) {
  const [flipped, setFlipped] = useState(false);
  const [focusTarget, setFocusTarget] = useState<"front" | "back" | null>(null);
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const handle = member.link ? instagramHandle(member.link) : null;

  useEffect(() => {
    if (!focusTarget) return;
    (focusTarget === "back" ? backButtonRef.current : frontButtonRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const handleFlip = (next: boolean, keyboardActivation: boolean) => {
    setFlipped(next);
    if (keyboardActivation) setFocusTarget(next ? "back" : "front");
  };

  return (
    <article className="relative h-[112px] w-full [perspective:1200px]">
      <div
        className="relative h-full w-full rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <button
          ref={frontButtonRef}
          type="button"
          onClick={(event) => handleFlip(true, event.detail === 0 || window.matchMedia("(pointer: coarse)").matches)}
          aria-label={`View details for ${member.name}`}
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
          className="absolute inset-0 flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-line glass-surface p-4 text-left shadow-[8px_10px_22px_rgb(0_0_0/0.18)] [backface-visibility:hidden]"
        >
          <MemberAvatar member={member} size="md" />
          <span className="min-w-0">
            <span className="block break-words font-heading text-lg font-semibold leading-tight">{member.name}</span>
            {member.role ? <span className="mt-0.5 block break-words text-sm text-muted">{member.role}</span> : null}
            {member.name === "Anil Kumar" ? (
              <span className="mt-1 block text-[9px] leading-[11px] text-muted">
                Visual storyteller behind the lens.
              </span>
            ) : null}
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-lavender">Click to view profile</span>
          </span>
        </button>
        <div
          aria-hidden={!flipped}
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-lavender/40 glass-surface ${
            member.name === "Anil Kumar" ? "p-2.5 max-[360px]:p-1" : "p-2.5"
          } shadow-[12px_16px_28px_rgb(0_0_0/0.24)] [backface-visibility:hidden] [transform:rotateY(180deg)] ${
            flipped ? "" : "pointer-events-none"
          }`}
        >
          <button
            ref={backButtonRef}
            type="button"
            onClick={(event) => handleFlip(false, event.detail === 0 || window.matchMedia("(pointer: coarse)").matches)}
            aria-label={`Show front of ${member.name}'s profile card`}
            tabIndex={flipped ? 0 : -1}
            className="min-h-0 flex-1 text-left"
          >
            <span className="block break-words font-heading text-sm font-semibold leading-tight">{member.name}</span>
            {member.role ? <span className="mt-0.5 block text-[10px] font-semibold leading-3 text-lavender">{member.role}</span> : null}
            {member.bio ? <span className="mt-1 block text-[9px] leading-[11px] text-muted">{member.bio}</span> : null}
          </button>
          <span className="flex items-center justify-between gap-2 pt-1">
            <span className="font-mono text-[8px] uppercase tracking-wider text-lavender">Tap to return</span>
            {member.link && handle ? (
              <a
                href={member.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on Instagram (${handle}) (opens in a new tab)`}
                tabIndex={flipped ? 0 : -1}
                onClick={(event) => event.stopPropagation()}
                className="inline-flex min-w-0 items-center gap-1 rounded bg-elevated/70 px-1.5 py-0.5 font-mono text-[9px] leading-3 text-lavender transition-colors hover:bg-elevated hover:text-fg"
              >
                <InstagramIcon className="size-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{handle}</span>
              </a>
            ) : null}
          </span>
        </div>
      </div>
    </article>
  );
}


export function Team({ team }: { team: Content["team"] }) {
  const [flippedTechMember, setFlippedTechMember] = useState<string | null>(null);
  const members = visibleMembers(team);
  const featured = team.groups.filter((g) => g.featured);
  const crews = team.groups.filter((g) => !g.featured);

  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="px-4 py-20 sm:px-6 lg:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="team-title"
          label={team.label}
          title={<RichTitle value={team.title} />}
          intro={team.intro.replaceAll("{count}", String(members.length))}
        />

        {featured.map((group) => {
          const people = members.filter((m) => m.group === group.name);
          if (people.length === 0) return null;
          return (
            <div key={group.name} className="mb-14 last:mb-0">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <SectionLabel>Founders and leadership</SectionLabel>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">
                    {group.name}
                  </h3>
                </div>
                {group.blurb ? (
                  <p className="hidden max-w-sm text-right text-sm text-muted sm:block">
                    {group.blurb}
                  </p>
                ) : null}
              </div>
              <ul className="grid justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {people.map((m, i) => (
                  <li key={i} className="w-full max-w-[260px] sm:max-w-[320px] xl:max-w-[300px]">
                    <Reveal className="h-full">
                      <FounderCard member={m} groupBlurb={group.blurb} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div className="grid gap-12">
          {crews.map((group) => {
            const people = members.filter((m) => m.group === group.name);
            // Pending profiles (Brand Ambassadors) render placeholders instead of fabricated members.
            const pending = people.length === 0 ? group.pendingSlots : 0;
            if (people.length === 0 && pending === 0) return null;
            return (
              <div key={group.name}>
                <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold">{group.name}</h3>
                  {group.blurb ? (
                    <SectionLabel>{group.blurb}</SectionLabel>
                  ) : null}
                  <span
                    className="hidden h-px flex-1 bg-line sm:block"
                    aria-hidden="true"
                  />
                </div>
                <ul
                  className={`grid gap-4 sm:grid-cols-2 ${
                    group.name === "Tech" ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  }`}
                >
                  {people.map((m, i) => (
                    <li key={i}>
                      <Reveal className="h-full">
                        {group.name === "Tech" ? (
                          <TechCard
                            member={m}
                            flipped={flippedTechMember === m.name}
                            onFlip={() => setFlippedTechMember((current) => current === m.name ? null : m.name)}
                            onActivate={() => setFlippedTechMember((current) => current === m.name ? current : null)}
                          />
                        ) : ["Anil Kumar", "P. Sonali Patra", "Shantanu Das", "Priyanshu Rath", "Kshitiz Kumar Chandel", "Priya Mahapatra"].includes(m.name) ? (
                          <CrewProfileFlipCard member={m} />
                        ) : group.name === "Brand Ambassadors" ? (
                          <AmbassadorCard member={m} />
                        ) : (
                          <div className="spotlight tilt relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line glass-surface p-4 transition-shadow hover:shadow-glow">
                            <MemberAvatar member={m} size="md" />
                            <div className="min-w-0">
                              <NameAndLink
                                member={m}
                                className="font-heading text-lg font-semibold"
                              />
                              {m.role ? (
                                <p className="text-sm text-muted">{m.role}</p>
                              ) : null}
                            </div>
                          </div>
                        )}
                      </Reveal>
                    </li>
                  ))}
                  {Array.from({ length: pending }).map((_, i) => (
                    <li key={`pending-${i}`} aria-hidden="true">
                      <Reveal className="h-full">
                        <PendingMemberCard role={group.name === "Brand Ambassadors" ? "Brand Ambassador" : group.name} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
