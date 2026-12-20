-- Update only the two requested Media designations.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' in ('Subhaprakash Das', 'Shantanu Das') then
                jsonb_set(e, '{role}', '"Videographer"'::jsonb, true)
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
    where e->>'name' in ('Subhaprakash Das', 'Shantanu Das')
  );
