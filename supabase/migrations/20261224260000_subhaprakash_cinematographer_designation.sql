-- Update only Subhaprakash Das's Media designation.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' = 'Subhaprakash Das' then
                jsonb_set(e, '{role}', '"Videographer & Cinematographer"'::jsonb, true)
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
    where e->>'name' = 'Subhaprakash Das'
  );
