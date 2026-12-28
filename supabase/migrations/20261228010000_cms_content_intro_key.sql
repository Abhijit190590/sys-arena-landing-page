-- The content schema and seed include an intro block; permit it on existing installations too.
alter table public.cms_content
  drop constraint if exists cms_content_key_check;

alter table public.cms_content
  add constraint cms_content_key_check check (key in (
    'site', 'layout', 'nav', 'hero', 'intro', 'marquee', 'services', 'events', 'games',
    'why', 'partners', 'about', 'team', 'cta', 'contact', 'footer'
  ));
