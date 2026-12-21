-- Add the Founder & CEO note to Abhijit Dehury's card. Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when e->>'name' = 'Abhijit Dehury' and e->>'role' = 'Founder & CEO'
              then jsonb_set(
                e,
                '{bio}',
                to_jsonb($founder_note$A vision built into reality.

“I love building software and turning ideas into something people can actually use.

SYS-ARENA began with a simple vision: creating a platform where gamers, tech enthusiasts and young students are taken seriously, valued fairly and given a genuine stage to showcase their potential.

Today, as Founder & CEO, I continue to build that vision — often writing code late at night, because that's where I'm happiest.

Everyone deserves a stage where they belong.”

— Abhijit$founder_note$::text)
              )
            else e
          end
          order by ord
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team'
  and exists (
    select 1
    from jsonb_array_elements(data->'members') as t(e)
    where e->>'name' = 'Abhijit Dehury'
      and e->>'role' = 'Founder & CEO'
      and e->>'bio' is distinct from $founder_note$A vision built into reality.

“I love building software and turning ideas into something people can actually use.

SYS-ARENA began with a simple vision: creating a platform where gamers, tech enthusiasts and young students are taken seriously, valued fairly and given a genuine stage to showcase their potential.

Today, as Founder & CEO, I continue to build that vision — often writing code late at night, because that's where I'm happiest.

Everyone deserves a stage where they belong.”

— Abhijit$founder_note$;
