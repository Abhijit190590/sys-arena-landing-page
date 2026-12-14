export type Game = "cod" | "bgmi" | "free_fire" | "valorant" | "other";

export const GAME_LABELS: Record<Game, string> = {
  cod: "COD",
  bgmi: "BGMI",
  free_fire: "Free Fire",
  valorant: "Valorant",
  other: "Tech & other",
};

export type LandingEvent = {
  id: string;
  game: Game;
  title: string;
  startsAt: string;
  mode: "Online" | "On-ground";
  /** Null when the event has no seat limit or the count isn't available. */
  seatsLeft: number | null;
  /** What a place is: a seat (solo/general) or a team slot (squad tournaments). */
  unit: "seat" | "team";
  closesAt: string;
  href: string;
};

// TODO(events): sample data, shown only when Supabase is not configured. Connect the real project (see README).
export const SAMPLE_EVENTS: LandingEvent[] = [
  { id: "s1", game: "bgmi", title: "Sample: BGMI daily squad match", startsAt: "2026-12-20T18:00:00+05:30", mode: "Online", seatsLeft: 40, unit: "team", closesAt: "2026-12-20T16:00:00+05:30", href: "https://event.sys-arena.co.in" },
  { id: "s2", game: "valorant", title: "Sample: Valorant tournament", startsAt: "2026-12-27T18:00:00+05:30", mode: "Online", seatsLeft: 12, unit: "team", closesAt: "2026-12-26T18:00:00+05:30", href: "https://event.sys-arena.co.in" },
  { id: "s3", game: "other", title: "Sample: College hackathon", startsAt: "2027-01-10T10:00:00+05:30", mode: "On-ground", seatsLeft: 60, unit: "seat", closesAt: "2027-01-08T18:00:00+05:30", href: "https://event.sys-arena.co.in" },
];

/** Which game an event is for, from its title or category. */
export function gameFromText(text: string): Game {
  const t = text.toLowerCase();
  // No word boundary after "bgmi": titles like "bgmi2.0" are common.
  if (/\bbgmi|battlegrounds/.test(t)) return "bgmi";
  if (/free\s*fire/.test(t)) return "free_fire";
  if (/valorant/.test(t)) return "valorant";
  if (/\bcod\b|call of duty/.test(t)) return "cod";
  return "other";
}

export function formatEventDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

/** "Open entry", "Full", "1 seat left" or "23 team slots left". */
export function placesLabel(seatsLeft: number | null, unit: LandingEvent["unit"]): string {
  if (seatsLeft === null) return "Open entry";
  if (seatsLeft === 0) return "Full";
  const noun = unit === "team" ? "team slot" : "seat";
  return `${seatsLeft} ${noun}${seatsLeft === 1 ? "" : "s"} left`;
}

/** True once the registration deadline has passed. */
export function isRegistrationClosed(closesAt: string, now = Date.now()): boolean {
  return new Date(closesAt).getTime() <= now;
}

/** Badge for an event card: registrations closing within 24 hours, or nothing. */
export function isClosingSoon(closesAt: string, now = Date.now()): boolean {
  const left = new Date(closesAt).getTime() - now;
  return left > 0 && left <= 24 * 3600_000;
}
