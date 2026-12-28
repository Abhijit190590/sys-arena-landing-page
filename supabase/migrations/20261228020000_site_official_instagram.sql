-- Keep the site's official Instagram link current for existing CMS installations.
update public.cms_content
set data = jsonb_set(
      data,
      '{instagramUrl}',
      to_jsonb('https://www.instagram.com/sys_arena_community/'::text),
      true
    ),
    updated_at = now()
where key = 'site'
  and data->>'instagramUrl' is distinct from 'https://www.instagram.com/sys_arena_community/';
