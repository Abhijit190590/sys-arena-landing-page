import { ArrowUpRight, CalendarDays, MapPin, Timer, Users } from "lucide-react";
import { Countdown } from "@/components/landing/countdown";
import { EventSteps } from "@/components/landing/event-steps";
import { LiveBadge } from "@/components/landing/live-badge";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import type { Content } from "@/lib/content/schema";
import { SectionHeading, SectionLabel } from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";
import { getUpcomingEvents } from "@/lib/events";
import { formatEventDate, GAME_LABELS, isClosingSoon, isRegistrationClosed, placesLabel } from "@/lib/landing-data";

export async function UpcomingEvents({ events: copy }: { events: Content["events"] }) {
  const events = await getUpcomingEvents();

  return (
    <section id="events" aria-labelledby="events-title" className="border-y border-line bg-deep px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="events-title"
          label={copy.label}
          title={<RichTitle value={copy.title} />}
          intro={copy.intro}
        />
        {events.length === 0 ? (
          <p className="text-muted">{copy.empty}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-3">
            {events.map((e) => (
              <li key={e.id}>
                <Reveal className="h-full">
                  <Card className="relative flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <SectionLabel>{GAME_LABELS[e.game]}</SectionLabel>
                      {isClosingSoon(e.closesAt) ? <LiveBadge>Closing soon</LiveBadge> : null}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold">
                      <a href={e.href} className="rounded after:absolute after:inset-0 after:rounded-2xl">
                        {e.title}
                      </a>
                    </h3>
                    <dl className="mt-4 grid gap-2 text-sm text-muted">
                      <div className="flex items-center gap-2">
                        <dt className="sr-only">Date</dt>
                        <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                        <dd>{formatEventDate(e.startsAt)} IST</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <dt className="sr-only">Mode</dt>
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        <dd>{e.mode}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <dt className="sr-only">Seats left</dt>
                        <Users className="size-4 shrink-0" aria-hidden="true" />
                        <dd>{placesLabel(e.seatsLeft, e.unit)}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <dt className="sr-only">Registration closes</dt>
                        <Timer className="size-4 shrink-0" aria-hidden="true" />
                        <dd>
                          <Countdown
                            to={e.closesAt}
                            prefix="Registration closes in "
                            fallback={`Registration closes ${formatEventDate(e.closesAt)} IST`}
                            done="Registration closed"
                          />
                        </dd>
                      </div>
                    </dl>
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-lavender">
                      {isRegistrationClosed(e.closesAt) ? "View event" : "View and register"}{" "}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
        <EventSteps events={copy} />
      </div>
    </section>
  );
}
