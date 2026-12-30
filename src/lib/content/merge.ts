import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import {
  BLOCK_KEYS,
  SECTION_IDS,
  type BlockKey,
  type Content,
} from "@/lib/content/schema";
import { schemas } from "@/lib/content/schema.server";
import { OFFICIAL_INSTAGRAM_URL } from "@/lib/social";

export type BlockRow = { key: string; data: unknown };
type Sections = Content["layout"]["sections"];

function ensureNavigationTargets(nav: Content["nav"]): Content["nav"] {
  const links = nav.links
    .filter((link) => {
      return (
        !["Events", "Explore Events"].includes(link.label) &&
        link.href !== "/events" &&
        link.href !== "#events"
      );
    })
    .map((link) => {
      if (
        link.label === "Services" ||
        link.href === "#freelance" ||
        link.href === "/#freelance"
      ) {
        return { ...link, label: "Freelance", href: "/#freelance" };
      }
      if (
        ["Games", "Games We Run"].includes(link.label) ||
        link.href === "#games" ||
        link.href === "/#games"
      ) {
        return { ...link, label: "Games", href: "/#games" };
      }
      return link;
    })
    .filter((link) => link.label !== "Games");
  const freelanceIndex = links.findIndex((link) => link.href === "/#freelance");
  const gamesIndex = freelanceIndex < 0 ? links.length : freelanceIndex + 1;
  if (links.length >= 8)
    links.splice(Math.max(gamesIndex, links.length - 1), 1);
  links.splice(gamesIndex, 0, {
    label: "Games",
    href: "/#games",
  });

  return {
    ...nav,
    links,
    cta: { label: "Events", href: "https://event.sys-arena.co.in/events" },
  };
}

function ensureHeroTargets(hero: Content["hero"]): Content["hero"] {
  return {
    ...hero,
    intro:
      "Where Technology Meets Competitive Gaming. Tech fests, esports, hackathons, workshops, seminars, webinars and daily online games from Odisha, open to everyone.",
    primary: {
      ...hero.primary,
      label: "Discover Events",
      href: "https://event.sys-arena.co.in",
    },
    secondary: {
      ...hero.secondary,
      label: "Explore Esports",
      href: "https://event.sys-arena.co.in/esports",
    },
    facts: [
      { icon: "gamepad", text: "Daily Games: 6–10 PM IST" },
      { icon: "wifi", text: "Online & On-Ground" },
    ],
  };
}

function ensureFooterTargets(footer: Content["footer"]): Content["footer"] {
  return {
    ...footer,
    columns: footer.columns.map((column) => ({
      ...column,
      links: column.links.map((link) => {
        const label = link.label.trim().toLowerCase();
        if (label === "what we do") return { ...link, href: "#freelance" };
        if (label === "upcoming events") return { ...link, href: "/events" };
        return link;
      }),
    })),
  };
}

const SHREYA_NAMES = new Set(["Shreya Samantha", "Shreya Samanta"]);
const UPDATED_PROFILE_ALIASES: Record<string, string[]> = {
  "Abhijit Sahoo": [],
  "P. Sonali Patra": ["Sonali"],
  "Shantanu Das": ["Santanu Das"],
  "Priyanshu Rath": ["Priyanshu"],
  "Kshitiz Kumar Chandel": ["Kshitiz Kumar", "Kshitiz"],
  "Priya Mahapatra": ["Priya Mohapatra"],
  "Divyakant Pradhan": ["Dibyakant Pradhan"],
  "Subhaprakash Das": ["Anil Kumar"],
  "Amit Mohanty": [],
};

const MEMBER_NAME_ALIASES: Record<string, string> = {
  "Kshitiz Kumar": "Kshitiz Kumar Chandel",
  "Priya Mohapatra": "Priya Mahapatra",
  Sonali: "P. Sonali Patra",
  "Santanu Das": "Shantanu Das",
  Priyanshu: "Priyanshu Rath",
  Kshitiz: "Kshitiz Kumar Chandel",
  "Dibyakant Pradhan": "Divyakant Pradhan",
  "Anil Kumar": "Subhaprakash Das",
  "Subha Prakash": "Subhaprakash Das",
};

function ensureMemberNames(team: Content["team"]): Content["team"] {
  const canonicalNames = new Set(Object.values(MEMBER_NAME_ALIASES));
  const existingCanonicalNames = new Set(
    team.members
      .filter((member) => !MEMBER_NAME_ALIASES[member.name])
      .map((member) => member.name)
      .filter((name) => canonicalNames.has(name)),
  );
  const seenCanonicalNames = new Set<string>();
  let changed = false;
  const members = team.members.flatMap((member) => {
    const canonicalName = MEMBER_NAME_ALIASES[member.name] ?? member.name;
    if (!canonicalNames.has(canonicalName)) return [member];
    if (
      MEMBER_NAME_ALIASES[member.name] &&
      existingCanonicalNames.has(canonicalName)
    ) {
      changed = true;
      return [];
    }
    if (seenCanonicalNames.has(canonicalName)) {
      changed = true;
      return [];
    }
    seenCanonicalNames.add(canonicalName);
    if (canonicalName === member.name) return [member];
    changed = true;
    return [{ ...member, name: canonicalName }];
  });

  return changed ? { ...team, members } : team;
}

// Keep this required Founder card visible when a valid but stale CMS row omits it.
function ensureShreyaFounder(team: Content["team"]): Content["team"] {
  const defaultShreya = DEFAULT_CONTENT.team.members.find(
    (member) => member.name === "Shreya Samantha",
  );
  if (!defaultShreya) return team;

  const existing = team.members.filter((member) =>
    SHREYA_NAMES.has(member.name),
  );
  if (
    existing.length === 1 &&
    existing[0].name === defaultShreya.name &&
    existing[0].role === defaultShreya.role &&
    existing[0].group === "Founders" &&
    existing[0].photo &&
    existing[0].bio === defaultShreya.bio &&
    existing[0].visible
  ) {
    return team;
  }

  const member = existing[0]
    ? {
        ...defaultShreya,
        ...existing[0],
        name: defaultShreya.name,
        role: defaultShreya.role,
        group: "Founders",
        photo: existing[0].photo || defaultShreya.photo,
        bio: defaultShreya.bio,
        visible: true,
      }
    : defaultShreya;

  return {
    ...team,
    members: [
      ...team.members.filter((candidate) => !SHREYA_NAMES.has(candidate.name)),
      member,
    ],
  };
}

function ensureTechProfile(
  team: Content["team"],
  name: string,
  aliases: string[] = [],
  afterName?: string,
): Content["team"] {
  const defaultProfile = DEFAULT_CONTENT.team.members.find(
    (member) => member.name === name,
  );
  if (!defaultProfile) return team;

  const names = new Set([name, ...aliases]);
  const existing = team.members.filter((member) => names.has(member.name));
  const profileIndex = team.members.findIndex((member) => names.has(member.name));
  const anchorIndex = afterName
    ? team.members.findIndex((member) => member.name === afterName)
    : -1;
  if (
    existing.length === 1 &&
    existing[0].name === defaultProfile.name &&
    existing[0].role === defaultProfile.role &&
    existing[0].group === "Tech" &&
    existing[0].photo &&
    existing[0].link === defaultProfile.link &&
    existing[0].bio === defaultProfile.bio &&
    existing[0].visible &&
    (!afterName || profileIndex === anchorIndex + 1)
  ) {
    return team;
  }

  const profile = existing[0]
    ? {
        ...defaultProfile,
        ...existing[0],
        name: defaultProfile.name,
        role: defaultProfile.role,
        group: "Tech",
        photo: existing[0].photo || defaultProfile.photo,
        link: existing[0].link || defaultProfile.link,
        bio: defaultProfile.bio,
        visible: true,
      }
    : defaultProfile;
  const firstExistingIndex = existing[0]
    ? team.members.indexOf(existing[0])
    : team.members.length;
  const members = team.members.filter((member) => !names.has(member.name));
  let insertAt = team.members
    .slice(0, firstExistingIndex)
    .filter((member) => !names.has(member.name)).length;
  if (afterName) {
    const remainingAnchorIndex = members.findIndex(
      (member) => member.name === afterName,
    );
    if (remainingAnchorIndex >= 0) insertAt = remainingAnchorIndex + 1;
  }

  return {
    ...team,
    members: [
      ...members.slice(0, insertAt),
      profile,
      ...members.slice(insertAt),
    ],
  };
}

function ensureRole(team: Content["team"], name: string): Content["team"] {
  const role = DEFAULT_CONTENT.team.members.find(
    (member) => member.name === name,
  )?.role;
  if (
    !role ||
    team.members.every((member) => member.name !== name || member.role === role)
  ) {
    return team;
  }

  return {
    ...team,
    members: team.members.map((member) =>
      member.name === name ? { ...member, role } : member,
    ),
  };
}

function ensureDishaInstagramLink(team: Content["team"]): Content["team"] {
  const link = DEFAULT_CONTENT.team.members.find(
    (member) => member.name === "Disha Palai",
  )?.link;
  if (
    !link ||
    team.members.every(
      (member) => member.name !== "Disha Palai" || member.link === link,
    )
  ) {
    return team;
  }

  return {
    ...team,
    members: team.members.map((member) =>
      member.name === "Disha Palai" ? { ...member, link } : member,
    ),
  };
}

function ensureUpdatedProfiles(team: Content["team"]): Content["team"] {
  let members = team.members;
  let changed = false;

  for (const name of Object.keys(UPDATED_PROFILE_ALIASES)) {
    const profile = DEFAULT_CONTENT.team.members.find(
      (member) => member.name === name,
    );
    if (!profile) continue;

    const names = new Set([name, ...UPDATED_PROFILE_ALIASES[name]]);
    const existing = members.filter((member) => names.has(member.name));
    const current = existing[0];
    const updated = {
      ...current,
      ...profile,
      photo: current?.photo || profile.photo,
    };
    const firstExistingIndex = current
      ? members.indexOf(current)
      : members.length;
    const retainedBefore = members
      .slice(0, firstExistingIndex)
      .filter((member) => !names.has(member.name));
    const retainedAfter = members
      .slice(firstExistingIndex)
      .filter((member) => !names.has(member.name));

    if (
      existing.length !== 1 ||
      current?.name !== updated.name ||
      current?.role !== updated.role ||
      current?.group !== updated.group ||
      current?.bio !== updated.bio ||
      current?.link !== updated.link ||
      current?.visible !== updated.visible ||
      current?.photo !== updated.photo
    ) {
      changed = true;
    }

    members = [...retainedBefore, updated, ...retainedAfter];
  }

  return changed ? { ...team, members } : team;
}

/**
 * Sections the navigation maps to. A layout saved while one of them was hidden (or a stale
 * database row from before a section was added) must never make the navbar point at nothing,
 * so these are always rendered; optional blocks stay fully CMS-controlled.
 */
export const ALWAYS_VISIBLE_SECTIONS = [
  "hero",
  "marquee",
  "about",
  "games",
  "offers",
  "services",
  "events",
  "why",
  "team",
  "contact",
] as const;

export function sectionIsVisible(section: Sections[number]): boolean {
  return (
    section.visible ||
    (ALWAYS_VISIBLE_SECTIONS as readonly string[]).includes(section.id)
  );
}

/**
 * Sort sections into the canonical page order defined by SECTION_IDS.
 * This runs at render time so a stale or hand-edited database layout row
 * can never reorder About Us, Services or Events away from their correct slots.
 */
export function orderSectionsCanonically(sections: Sections): Sections {
  return [...sections].sort(
    (a, b) => SECTION_IDS.indexOf(a.id) - SECTION_IDS.indexOf(b.id),
  );
}

/**
 * A layout saved before a section existed doesn't list it. New sections go in at their default
 * place (straight after the section that comes before them by default) with default visibility.
 */
export function placeNewSections(saved: Sections): Sections {
  const out = [...saved];
  SECTION_IDS.forEach((id, i) => {
    if (out.some((s) => s.id === id)) return;
    const before = SECTION_IDS.slice(0, i)
      .reverse()
      .find((p) => out.some((s) => s.id === p));
    const at = before ? out.findIndex((s) => s.id === before) + 1 : 0;
    const defaultVisibility =
      DEFAULT_CONTENT.layout.sections.find((section) => section.id === id)
        ?.visible ?? true;
    out.splice(at, 0, { id, visible: defaultVisibility });
  });
  return out;
}

/**
 * Database rows on top of the built-in content. Each block is checked on its own: a missing or
 * invalid block falls back to its built-in version, so one bad edit can never break the rest of
 * the page. `invalid` lists rows that exist but failed their check.
 */
export function mergeContent(rows: BlockRow[]): {
  content: Content;
  fallbacks: BlockKey[];
  invalid: BlockKey[];
} {
  const byKey = new Map(rows.map((r) => [r.key, r.data]));
  const content = { ...DEFAULT_CONTENT } as Record<BlockKey, unknown>;
  const fallbacks: BlockKey[] = [];
  const invalid: BlockKey[] = [];

  for (const key of BLOCK_KEYS) {
    if (!byKey.has(key)) {
      fallbacks.push(key);
      continue;
    }
    const parsed = schemas[key].safeParse(byKey.get(key));
    if (parsed.success) content[key] = parsed.data;
    else {
      fallbacks.push(key);
      invalid.push(key);
    }
  }
  const merged = content as Content;
  merged.nav = ensureNavigationTargets(merged.nav);
  merged.hero = ensureHeroTargets(merged.hero);
  merged.site = { ...merged.site, instagramUrl: OFFICIAL_INSTAGRAM_URL };
  merged.footer = ensureFooterTargets(merged.footer);
  merged.services = { ...merged.services, label: "FREELANCE" };
  merged.team = ensureMemberNames(merged.team);
  merged.team = ensureShreyaFounder(merged.team);
  merged.team = ensureTechProfile(merged.team, "Subham Choudhury", [
    "Shubham Choudhury",
  ]);
  merged.team = ensureTechProfile(merged.team, "Nikita Maharana");
  merged.team = ensureTechProfile(
    merged.team,
    "Naresh Mahapatra",
    [],
    "Nikita Maharana",
  );
  merged.team = ensureTechProfile(merged.team, "Divyakant Pradhan", [
    "Dibyakant Pradhan",
  ]);
  merged.team = ensureRole(merged.team, "Pratikhya Sahoo");
  merged.team = ensureRole(merged.team, "Subhaprakash Das");
  merged.team = ensureRole(merged.team, "Shantanu Das");
  merged.team = ensureDishaInstagramLink(merged.team);
  merged.team = ensureUpdatedProfiles(merged.team);
  merged.layout = { sections: placeNewSections(merged.layout.sections) };
  return { content: merged, fallbacks, invalid };
}
