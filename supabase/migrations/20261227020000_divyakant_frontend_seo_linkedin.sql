-- Update Divyakant Pradhan's existing Tech profile.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'group' = 'Tech'
                and e->>'name' in ('Dibyakant Pradhan', 'Divyakant Pradhan') then
                jsonb_set(
                  jsonb_set(
                    jsonb_set(e, '{name}', '"Divyakant Pradhan"'::jsonb),
                    '{role}', '"Frontend & SEO Management"'::jsonb
                  ),
                  '{bio}',
                  to_jsonb($profile$Frontend & SEO Management
Contributing to frontend management, SEO optimization and website quality assurance. Focused on testing, improving performance and ensuring a smooth user experience.$profile$::text)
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
    where e->>'group' = 'Tech'
      and e->>'name' in ('Dibyakant Pradhan', 'Divyakant Pradhan')
  );
