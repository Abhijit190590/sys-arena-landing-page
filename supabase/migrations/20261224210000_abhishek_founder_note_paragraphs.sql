-- Replace Abhishek's responsibility list with his first-person Founder note.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' = 'Abhishek Das' then
                jsonb_set(
                  e,
                  '{bio}',
                  to_jsonb($note$Hey, I'm Abhisek Das, CFO of SYS-Arena! 👋

I handle the finance and development for our society, and I'm also the person who jumps in to fill any role the team needs — whether it's planning, tech, coordination, or last-minute problem-solving.

My job is simple: make sure our ideas turn into real, well-organised events. From budgeting and sponsorships to building the systems behind the scenes, I make sure everything runs smooth, on time, and on budget.

For me, SYS-Arena is not just about events — it's about giving our team a platform to learn, lead, and create something legendary together.$note$::text),
                  true
                )
              else e
            end
            order by ord
          ),
          '[]'::jsonb
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      ),
      true
    ),
    updated_at = now()
where key = 'team'
  and exists (
    select 1
    from jsonb_array_elements(data->'members') as t(e)
    where e->>'name' = 'Abhishek Das'
  );
