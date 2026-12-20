-- Refresh the two requested Tech profiles in CMS, adding a card only if it is missing.
-- Safe to run more than once.
update public.cms_content as team_content
set data = jsonb_set(
  team_content.data,
  '{members}',
  (
    select jsonb_agg(member order by ord)
    from (
      select
        case
          when current_member.e->>'name' in ('Subham Choudhury', 'Shubham Choudhury') then
            jsonb_set(
              jsonb_set(
                jsonb_set(
                  jsonb_set(
                    jsonb_set(
                      jsonb_set(current_member.e, '{name}', '"Subham Choudhury"'::jsonb, true),
                      '{role}', '"UI/UX Developer & Database Manager"'::jsonb, true
                    ),
                    '{group}', '"Tech"'::jsonb, true
                  ),
                  '{photo}',
                  to_jsonb(coalesce(nullif(current_member.e->>'photo', ''), '/profile-picture/shubham-choudhury.jpeg')),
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
              ),
              '{visible}',
              'true'::jsonb,
              true
            )
          when current_member.e->>'name' = 'Nikita Maharana' then
            jsonb_set(
              jsonb_set(
                jsonb_set(
                  jsonb_set(
                    jsonb_set(
                      jsonb_set(current_member.e, '{name}', '"Nikita Maharana"'::jsonb, true),
                      '{role}', '"Frontend & Backend Manager"'::jsonb, true
                    ),
                    '{group}', '"Tech"'::jsonb, true
                  ),
                  '{photo}',
                  to_jsonb(coalesce(nullif(current_member.e->>'photo', ''), '/nikita-maharana.jpeg')),
                  true
                ),
                '{bio}',
                to_jsonb($nikita$Frontend & Backend Manager
Frontend Development: Developed responsive, modern, and interactive user interfaces.
UI/UX Implementation: Translated design concepts into functional and user-friendly web experiences.
Backend Development: Worked on server-side functionality, API integration, and application logic.
Database Management: Worked with database integration and data handling for application functionality.
System Integration: Coordinated frontend and backend integration to ensure seamless application performance.
Performance Optimization: Improved website responsiveness, functionality, and overall user experience.$nikita$::text),
                true
              ),
              '{visible}',
              'true'::jsonb,
              true
            )
          else current_member.e
        end as member,
        current_member.ord
      from jsonb_array_elements(team_content.data->'members')
        with ordinality as current_member(e, ord)
      where (
        current_member.e->>'name' not in ('Subham Choudhury', 'Shubham Choudhury')
        or current_member.ord = (
          select min(subham.ord)
          from jsonb_array_elements(team_content.data->'members')
            with ordinality as subham(e, ord)
          where subham.e->>'name' in ('Subham Choudhury', 'Shubham Choudhury')
        )
      )
        and (
          current_member.e->>'name' <> 'Nikita Maharana'
          or current_member.ord = (
            select min(nikita.ord)
            from jsonb_array_elements(team_content.data->'members')
              with ordinality as nikita(e, ord)
            where nikita.e->>'name' = 'Nikita Maharana'
          )
        )

      union all

      select
        jsonb_build_object(
          'name', 'Subham Choudhury',
          'role', 'UI/UX Developer & Database Manager',
          'group', 'Tech',
          'photo', '/profile-picture/shubham-choudhury.jpeg',
          'link', '',
          'bio', $subham$UI/UX Developer & Database Manager
UI/UX Design: Designed intuitive, modern, and responsive user interfaces.
Frontend Development: Developed and optimized reusable frontend components.
Database Management: Managed Supabase databases and ensured data integrity.
Database Security: Implemented secure access controls and database policies.
Workflow Optimization: Enhanced event management, tournament, and registration workflows.
Quality Assurance: Performed testing, debugging, and performance improvements.$subham$,
          'visible', true
        ),
        coalesce(jsonb_array_length(team_content.data->'members'), 0) + 1
      where not exists (
        select 1
        from jsonb_array_elements(team_content.data->'members') as existing(e)
        where existing.e->>'name' in ('Subham Choudhury', 'Shubham Choudhury')
      )

      union all

      select
        jsonb_build_object(
          'name', 'Nikita Maharana',
          'role', 'Frontend & Backend Manager',
          'group', 'Tech',
          'photo', '/nikita-maharana.jpeg',
          'link', '',
          'bio', $nikita$Frontend & Backend Manager
Frontend Development: Developed responsive, modern, and interactive user interfaces.
UI/UX Implementation: Translated design concepts into functional and user-friendly web experiences.
Backend Development: Worked on server-side functionality, API integration, and application logic.
Database Management: Worked with database integration and data handling for application functionality.
System Integration: Coordinated frontend and backend integration to ensure seamless application performance.
Performance Optimization: Improved website responsiveness, functionality, and overall user experience.$nikita$,
          'visible', true
        ),
        coalesce(jsonb_array_length(team_content.data->'members'), 0) + 2
      where not exists (
        select 1
        from jsonb_array_elements(team_content.data->'members') as existing(e)
        where existing.e->>'name' = 'Nikita Maharana'
      )
    ) as members_with_profiles
  ),
  true
),
updated_at = now()
where team_content.key = 'team'
  and jsonb_typeof(team_content.data->'members') = 'array';
