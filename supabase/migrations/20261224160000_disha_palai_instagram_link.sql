update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when member->>'name' = 'Disha Palai' then
              jsonb_set(member, '{link}', to_jsonb('https://www.instagram.com/donnaa.______?dmpr=emU5c253ZHg1cHBv'::text), true)
            else member
          end
          order by ord
        )
        from jsonb_array_elements(data->'members') with ordinality as t(member, ord)
      )
    ),
    updated_at = now()
where key = 'team'
  and exists (
    select 1
    from jsonb_array_elements(data->'members') as t(member)
    where member->>'name' = 'Disha Palai'
  );
