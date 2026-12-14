import "server-only";
import { cache } from "react";
import { gameFromText, SAMPLE_EVENTS, type LandingEvent } from "@/lib/landing-data";
import { SITE } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSupabase } from "@/lib/supabase";

// Columns of the live event site's "events" table (event.sys-arena.co.in).
type EventRow = {
  id: string;
  slug: string;
  title: string;
  date: string;
  event_date: string | null;
  location: string | null;
  capacity: number | null;
  status: string;
  category: string | null;
  event_type: string | null;
  registration_deadline: string | null;
};

const HIDDEN_STATUSES = ["draft", "cancelled", "completed", "archived"];

/**
 * Next three upcoming events from the live event site. Sample data is used only when
 * Supabase is not configured; a configured site never shows made-up events.
 */
export const getUpcomingEvents = cache(async (): Promise<LandingEvent[]> => {
  const supabase = getSupabase();
  if (!supabase) return SAMPLE_EVENTS;

  const { data, error } = await supabase
    .from("events")
    .select("id, slug, title, date, event_date, location, capacity, status, category, event_type, registration_deadline")
    .not("status", "in", `(${HIDDEN_STATUSES.join(",")})`)
    .gt("date", new Date().toISOString())
    .order("date")
    .limit(3);

  if (error) {
    console.error("Could not load events:", error.message);
    return [];
  }

  // Seats are counted server-side with the service role, reading only a count (never attendee details).
  const admin = createAdminClient();

  return Promise.all(
    (data as EventRow[]).map(async (row): Promise<LandingEvent> => {
      const { seatsLeft, unit } = admin ? await countPlaces(admin, row) : { seatsLeft: null, unit: "seat" as const };
      const startsAt = row.event_date ?? row.date;
      return {
        id: row.id,
        game: gameFromText(`${row.title} ${row.category ?? ""}`),
        title: row.title,
        startsAt,
        closesAt: row.registration_deadline ?? startsAt,
        mode: !row.location || /online/i.test(row.location) ? "Online" : "On-ground",
        seatsLeft,
        unit,
        href: `${SITE.eventsUrl}/e/${encodeURIComponent(row.slug)}`,
      };
    }),
  );
});

type Admin = NonNullable<ReturnType<typeof createAdminClient>>;

/**
 * Places left, counted the way the event site counts them: tournaments by team entries against
 * max_teams (cancelled entries don't count), other events by registrations against capacity.
 * Only counts are read, never attendee details.
 */
async function countPlaces(admin: Admin, row: EventRow): Promise<Pick<LandingEvent, "seatsLeft" | "unit">> {
  if (row.event_type === "gaming") {
    const { data: t } = await admin
      .from("game_tournaments")
      .select("max_teams, team_size")
      .eq("event_id", row.id)
      .maybeSingle<{ max_teams: number | null; team_size: number | null }>();
    if (t?.max_teams) {
      const { count } = await admin
        .from("team_registrations")
        .select("id", { count: "exact", head: true })
        .eq("event_id", row.id)
        .neq("status", "cancelled");
      return {
        seatsLeft: count === null ? null : Math.max(0, t.max_teams - count),
        unit: (t.team_size ?? 1) > 1 ? "team" : "seat",
      };
    }
  }
  if (row.capacity === null) return { seatsLeft: null, unit: "seat" };
  const { count } = await admin
    .from("registrations")
    .select("id", { count: "exact", head: true })
    .eq("event_id", row.id)
    .is("cancelled_at", null);
  return { seatsLeft: count === null ? null : Math.max(0, row.capacity - count), unit: "seat" };
}
