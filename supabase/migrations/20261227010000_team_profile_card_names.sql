-- Use the requested full anchor names in existing CMS content.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' = 'Kshitiz Kumar' then
                jsonb_set(e, '{name}', '"Kshitiz Kumar Chandel"'::jsonb)
              when e->>'name' = 'Priya Mohapatra' then
                jsonb_set(e, '{name}', '"Priya Mahapatra"'::jsonb)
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
    where e->>'name' in ('Kshitiz Kumar', 'Priya Mohapatra')
  );
