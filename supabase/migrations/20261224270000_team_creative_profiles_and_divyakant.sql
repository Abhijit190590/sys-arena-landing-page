-- Refresh the requested creative profiles and Divyakant's Tech profile without replacing photos.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case e->>'name'
              when 'Sonali' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'P. Sonali Patra', 'role', 'Photographer | Visual Storyteller', 'group', 'Media', 'bio', 'Capturing moments that people can feel through every frame.', 'link', 'https://www.instagram.com/phiotographor/')
              when 'P. Sonali Patra' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'P. Sonali Patra', 'role', 'Photographer | Visual Storyteller', 'group', 'Media', 'bio', 'Capturing moments that people can feel through every frame.', 'link', 'https://www.instagram.com/phiotographor/')
              when 'Santanu Das' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Shantanu Das', 'role', 'Visual Creator | Videographer & Photographer', 'group', 'Media', 'bio', 'Capturing moments, emotions and stories through creative visuals.', 'link', 'https://www.instagram.com/capturedbySantanu/')
              when 'Shantanu Das' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Shantanu Das', 'role', 'Visual Creator | Videographer & Photographer', 'group', 'Media', 'bio', 'Capturing moments, emotions and stories through creative visuals.', 'link', 'https://www.instagram.com/capturedbySantanu/')
              when 'Priyanshu' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Priyanshu Rath', 'role', 'Photo Editor | Creative Visual Artist', 'group', 'Editor', 'bio', 'Turning raw moments into eye-catching visuals through creative photo and video editing.', 'link', 'https://www.instagram.com/legend__2x_134/')
              when 'Priyanshu Rath' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Priyanshu Rath', 'role', 'Photo Editor | Creative Visual Artist', 'group', 'Editor', 'bio', 'Turning raw moments into eye-catching visuals through creative photo and video editing.', 'link', 'https://www.instagram.com/legend__2x_134/')
              when 'Kshitiz' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Kshitiz Kumar Chandel', 'role', 'Anchor | Event Host', 'group', 'Anchors', 'photo', coalesce(nullif(e->>'photo', ''), '/profile-picture/kshitiz-kumar.jpg'), 'bio', 'Hosting events, engaging audiences and making every stage memorable.', 'link', 'https://www.instagram.com/i.kshitiz__/')
              when 'Kshitiz Kumar' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Kshitiz Kumar Chandel', 'role', 'Anchor | Event Host', 'group', 'Anchors', 'photo', coalesce(nullif(e->>'photo', ''), '/profile-picture/kshitiz-kumar.jpg'), 'bio', 'Hosting events, engaging audiences and making every stage memorable.', 'link', 'https://www.instagram.com/i.kshitiz__/')
              when 'Kshitiz Kumar Chandel' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Kshitiz Kumar Chandel', 'role', 'Anchor | Event Host', 'group', 'Anchors', 'photo', coalesce(nullif(e->>'photo', ''), '/profile-picture/kshitiz-kumar.jpg'), 'bio', 'Hosting events, engaging audiences and making every stage memorable.', 'link', 'https://www.instagram.com/i.kshitiz__/')
              when 'Priya Mohapatra' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Priya Mahapatra', 'role', 'Professional Anchor | Public Speaker', 'group', 'Anchors', 'photo', coalesce(nullif(e->>'photo', ''), '/profile-picture/priya-mohapatra.jpg'), 'bio', 'Creating memorable moments through event hosting and confident stage presentation.', 'link', 'https://www.instagram.com/priya_mahapatra_18/')
              when 'Priya Mahapatra' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Priya Mahapatra', 'role', 'Professional Anchor | Public Speaker', 'group', 'Anchors', 'photo', coalesce(nullif(e->>'photo', ''), '/profile-picture/priya-mohapatra.jpg'), 'bio', 'Creating memorable moments through event hosting and confident stage presentation.', 'link', 'https://www.instagram.com/priya_mahapatra_18/')
              when 'Dibyakant Pradhan' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Divyakant Pradhan', 'role', 'Frontend & SEO Management', 'group', 'Tech', 'bio', 'Contributing to frontend management, SEO optimization and website quality assurance. Focused on testing, improving performance and ensuring a smooth user experience.', 'link', 'https://www.linkedin.com/in/dibyakant-pradhan-27b625457')
              when 'Divyakant Pradhan' then
                (e - 'name' - 'role' - 'group' - 'bio' - 'link') ||
                jsonb_build_object('name', 'Divyakant Pradhan', 'role', 'Frontend & SEO Management', 'group', 'Tech', 'bio', 'Contributing to frontend management, SEO optimization and website quality assurance. Focused on testing, improving performance and ensuring a smooth user experience.', 'link', 'https://www.linkedin.com/in/dibyakant-pradhan-27b625457')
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
    where e->>'name' in (
      'Sonali', 'P. Sonali Patra', 'Santanu Das', 'Shantanu Das',
      'Priyanshu', 'Priyanshu Rath', 'Kshitiz', 'Kshitiz Kumar',
      'Kshitiz Kumar Chandel', 'Priya Mohapatra', 'Priya Mahapatra',
      'Dibyakant Pradhan', 'Divyakant Pradhan'
    )
  );
