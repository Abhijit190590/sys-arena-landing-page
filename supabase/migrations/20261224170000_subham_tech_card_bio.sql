update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when member->>'name' = 'Subham Choudhury' and member->>'group' = 'Tech' then
              jsonb_set(
                member,
                '{bio}',
                to_jsonb(E'UI/UX Developer & Database Manager\nUI/UX: Modern, intuitive, responsive\nFrontend: Reusable, optimized components\nDatabase: Supabase, data integrity\nSecurity: Access controls, policies\nWorkflows: Events, tournaments, signups\nQA: Testing, debugging, performance gains'::text),
                true
              )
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
    where member->>'name' = 'Subham Choudhury'
      and member->>'group' = 'Tech'
  );
