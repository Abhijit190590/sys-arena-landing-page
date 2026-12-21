-- Keep Shreya in Founders and refresh Subham's Tech profile.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' in ('Shreya Samanta', 'Shreya Samantha') then
                jsonb_set(
                  jsonb_set(
                    jsonb_set(
                      jsonb_set(
                        jsonb_set(e, '{name}', '"Shreya Samantha"'::jsonb, true),
                        '{role}', '"HR (Human Resources)"'::jsonb, true
                      ),
                      '{group}', '"Founders"'::jsonb, true
                    ),
                    '{photo}', '"/profile-picture/shreya-samanta.jpeg"'::jsonb, true
                  ),
                  '{bio}',
                  to_jsonb($shreya$Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.$shreya$::text),
                  true
                )
              when e->>'name' = 'Subham Choudhury' then
                jsonb_set(
                  jsonb_set(
                    e,
                    '{role}',
                    '"UI/UX Developer & Database Manager"'::jsonb,
                    true
                  ),
                  '{bio}',
                  to_jsonb($subham$UI/UX Developer & Database Manager
UI/UX Design: Designed intuitive, modern, and responsive user interfaces.
Frontend Development: Developed and optimized reusable frontend components.
Database Management: Managed Supabase databases and ensured data integrity.
Database Security: Implemented secure access controls and database policies.
Workflow Optimization: Enhanced event management, tournament, and registration workflows.
Quality Assurance: Performed testing, debugging, and performance improvements.$subham$::text),
                  true
                )
              else e
            end
            order by ord
          ),
          '[]'::jsonb
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
        where e->>'name' not in ('Shreya Samanta', 'Shreya Samantha')
           or ord = (
             select min(shreya.ord)
             from jsonb_array_elements(data->'members') with ordinality as shreya(e, ord)
             where shreya.e->>'name' in ('Shreya Samanta', 'Shreya Samantha')
           )
      )
    ),
    updated_at = now()
where key = 'team'
  and exists (
    select 1
    from jsonb_array_elements(data->'members') as t(e)
    where e->>'name' in ('Shreya Samanta', 'Shreya Samantha', 'Subham Choudhury')
  );
