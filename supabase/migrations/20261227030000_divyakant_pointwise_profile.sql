-- Expand Divyakant Pradhan's Tech profile into concise, labeled points.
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
                and e->>'name' = 'Divyakant Pradhan' then
                jsonb_set(
                  e,
                  '{bio}',
                  to_jsonb($profile$Frontend & SEO Management
Frontend Management: Contributes to frontend management and ongoing website improvements.
SEO Optimization: Works on website SEO to improve its visibility in search.
Website Quality Assurance: Supports quality checks across the website.
Testing: Tests site functionality and helps identify issues.
Performance Improvement: Focuses on improving site performance.
User Experience: Works to ensure visitors have a smooth experience.$profile$::text)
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
      and e->>'name' = 'Divyakant Pradhan'
  );
