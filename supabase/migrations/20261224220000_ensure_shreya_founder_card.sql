-- Ensure Shreya exists exactly once in Founders, even when the CMS row lacked her.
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
          when current_member.e->>'name' in ('Shreya Samantha', 'Shreya Samanta') then
            jsonb_set(
              jsonb_set(
                jsonb_set(
                  jsonb_set(
                    jsonb_set(
                      jsonb_set(current_member.e, '{name}', '"Shreya Samantha"'::jsonb, true),
                      '{role}', '"HR (Human Resources)"'::jsonb, true
                    ),
                    '{group}', '"Founders"'::jsonb, true
                  ),
                  '{photo}', '"/profile-picture/shreya-samanta.jpeg"'::jsonb, true
                ),
                '{bio}',
                to_jsonb($shreya$Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.$shreya$::text),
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
      where current_member.e->>'name' not in ('Shreya Samantha', 'Shreya Samanta')
         or current_member.ord = (
           select min(shreya.ord)
           from jsonb_array_elements(team_content.data->'members')
             with ordinality as shreya(e, ord)
           where shreya.e->>'name' in ('Shreya Samantha', 'Shreya Samanta')
         )

      union all

      select
        jsonb_build_object(
          'name', 'Shreya Samantha',
          'role', 'HR (Human Resources)',
          'group', 'Founders',
          'photo', '/profile-picture/shreya-samanta.jpeg',
          'link', '',
          'bio', 'Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.',
          'visible', true
        ),
        coalesce(jsonb_array_length(team_content.data->'members'), 0) + 1
      where not exists (
        select 1
        from jsonb_array_elements(team_content.data->'members') as existing(e)
        where existing.e->>'name' in ('Shreya Samantha', 'Shreya Samanta')
      )
    ) as members_with_shreya
  ),
  true
)
where team_content.key = 'team'
  and jsonb_typeof(team_content.data->'members') = 'array';
