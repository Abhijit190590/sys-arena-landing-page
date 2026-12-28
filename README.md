# sys-arena.co.in landing page

Next.js App Router, TypeScript, Tailwind v4 (theme tokens in `src/app/globals.css`), deployed on Vercel.
The event platform lives at event.sys-arena.co.in (the "System dd" repo) and shares the same Supabase project.

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint && pnpm typecheck && pnpm test
pnpm build
pnpm start
```

Search for `TODO(` to find what still needs real content.

## Setup

1. **Keys:** copy `.env.example` to `.env.local` and set the three Supabase values
   (Supabase → Project Settings → API Keys). Add them to Vercel → Settings → Environment Variables.
   For project inquiry email delivery, also set `RESEND_API_KEY`, `EMAIL_FROM`, and `ADMIN_EMAIL`.
   Use a sender verified with Resend. Keep `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY`
   server-only; never commit them.
2. **Database:** both sites share one Supabase project. Apply any pending migrations from
   `supabase/migrations` to that project in order before deploying. Copy the migration files into
   the platform repo (`System dd/supabase/migrations`) so its history stays synchronized.

## Content

Page text lives in the `cms_content` table (one row per section) and falls back to the built-in copy in
`src/lib/content/defaults*.ts` when a row is missing or invalid. Sections added later (such as the
FAQ and "What is SYS-Arena?") show from the built-in copy until a row is added for them; the
table's `key` check lists the allowed blocks, so a new block needs a migration that adds its key first.

## Royal Midnight theme

Colours are shared CSS variables in `src/app/globals.css`. The contrast test checks the palette's
body and accent text against page, section, and card surfaces for WCAG AA.

## Production deployment

The project is configured for Vercel and requires Node.js 22 or later with pnpm 9.15.9
(`packageManager` is pinned in `package.json`). Set `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`,
and `ADMIN_EMAIL` in the deployment environment. Keep the service-role and Resend API keys
server-only. Use `pnpm install --frozen-lockfile` and `pnpm build` for deployment, and run the
checks above before deploying.
