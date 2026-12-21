-- Move Shreya Samantha to Founders and update the supplied team profiles.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select coalesce(
          jsonb_agg(
            case
              when e->>'name' in ('Shreya Samanta', 'Shreya Samantha') then
                jsonb_set(
                  jsonb_set(
                    jsonb_set(
                      jsonb_set(
                        jsonb_set(e, '{name}', '"Shreya Samantha"'::jsonb),
                        '{role}', '"HR"'::jsonb
                      ),
                      '{group}', '"Founders"'::jsonb
                    ),
                    '{photo}', '"/profile-picture/shreya-samanta.jpeg"'::jsonb
                  ),
                  '{bio}',
                  to_jsonb($shreya$Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.$shreya$::text)
                )
              when e->>'name' = 'Abhishek Das' then
                jsonb_set(
                  e,
                  '{bio}',
                  to_jsonb($abhishek$CFO – SYS-ARENA
Financial Management: Oversees society finances, budgeting and expense planning.
Development & Technology: Contributes to building systems and technical solutions that support SYS-ARENA.
Sponsorship & Planning: Supports sponsorship initiatives, event planning and resource management.
Team Coordination: Steps into multiple roles, supporting technology, coordination and operational requirements.
Event Operations: Ensures events are well-organized, efficient and delivered within planned timelines and budgets.
Team Growth: Helps create opportunities for members to learn, lead and contribute to meaningful initiatives.
Turning ideas into organised action and lasting impact.
— Abhisek Das$abhishek$::text)
                )
              when e->>'name' = 'Pratikhya Sahoo' then
                jsonb_set(
                  jsonb_set(e, '{role}', '"Backend Developer"'::jsonb),
                  '{bio}',
                  to_jsonb($pratikhya$Backend Developer
Backend Development: Developed and maintained backend services and application functionality.
API Development & Integration: Built and integrated APIs to enable seamless communication between application components.
Database Management: Managed databases, data operations and information handling.
Debugging & Maintenance: Identified and resolved backend issues to ensure reliable functionality.
Performance Optimization: Improved backend efficiency, reliability and application performance.
Building reliable systems behind every experience.
— Pratikhya Sahoo$pratikhya$::text)
                )
              when e->>'name' in ('Subhaprakash Das', 'Shantanu Das') then
                jsonb_set(e, '{role}', '"Videographer"'::jsonb)
              else e
            end
            order by ord
          ),
          '[]'::jsonb
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team'
  and exists (
    select 1
    from jsonb_array_elements(data->'members') as t(e)
    where e->>'name' in (
      'Shreya Samanta',
      'Shreya Samantha',
      'Abhishek Das',
      'Pratikhya Sahoo',
      'Subhaprakash Das',
      'Shantanu Das'
    )
  );
