import { MemberAvatar } from "@/components/landing/member-avatar";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading, SectionLabel } from "@/components/landing/section-heading";
import { RichTitle } from "@/components/landing/rich-title";
import type { Content } from "@/lib/content/schema";
import { visibleMembers, type Member } from "@/lib/team";

function NameAndLink({ member, className }: { member: Member; className: string }) {
  return (
    <h4 className={className}>
      {member.link ? (
        <a href={member.link} target="_blank" rel="noopener noreferrer" className="rounded hover:text-lavender">
          {member.name}
        </a>
      ) : (
        member.name
      )}
    </h4>
  );
}

export function Team({ team }: { team: Content["team"] }) {
  const members = visibleMembers(team);
  const featured = team.groups.filter((g) => g.featured);
  const crews = team.groups.filter((g) => !g.featured);

  return (
    <section id="team" aria-labelledby="team-title" className="px-4 py-20 sm:px-6 lg:px-8 sm:py-28">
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
              <h3 className="sr-only">{group.name}</h3>
              <ul className="grid gap-5 md:grid-cols-3">
                {people.map((m, i) => (
                  <li key={i}>
                    <Reveal className="h-full">
                      <div className="spotlight tilt relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center transition-shadow hover:shadow-glow">
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-violet/25 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="relative flex flex-col items-center">
                          <MemberAvatar member={m} size="lg" />
                          <NameAndLink member={m} className="mt-5 font-heading text-xl font-semibold" />
                          {m.role ? <p className="mt-1 text-lavender">{m.role}</p> : null}
                        </div>
                      </div>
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
            if (people.length === 0) return null;
            return (
              <div key={group.name}>
                <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold">{group.name}</h3>
                  {group.blurb ? <SectionLabel>{group.blurb}</SectionLabel> : null}
                  <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {people.map((m, i) => (
                    <li key={i}>
                      <Reveal className="h-full">
                        <div className="spotlight tilt relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-4 transition-shadow hover:shadow-glow">
                          <MemberAvatar member={m} size="md" />
                          <div className="min-w-0">
                            <NameAndLink member={m} className="font-heading text-lg font-semibold" />
                            {m.role ? <p className="text-sm text-muted">{m.role}</p> : null}
                          </div>
                        </div>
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
