-- Official SYS-Arena Instagram profile.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(data, '{instagramUrl}', '"https://www.instagram.com/sys_arena_community/"'),
    updated_at = now()
where key = 'site'
  and coalesce(data->>'instagramUrl', '') = '';
