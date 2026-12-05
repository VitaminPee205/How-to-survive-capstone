# Security Policy

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report security issues privately using one of these channels:

1. **GitHub Private Vulnerability Reporting:** Use the **Security → Advisories → Report a vulnerability** button on this repository (once public).
2. **Email:** Send details to [cpidor72@gmail.com](mailto:cpidor72@gmail.com) with the subject `Security Report: Capstone Survival Guide`, including steps to reproduce and potential impact.

## Security Model Notes

- **MDX Rendering:** `next-mdx-remote` runs with `blockJS: true` and only renders trusted, repository-authored MDX files under `content/guides/`. User-submitted MDX must never be rendered directly.
- **Environment Variables:** Only public `NEXT_PUBLIC_*` keys (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) are used by the application. Never expose a Supabase `service_role` or secret key in client code or commit `.env.local`.
- **Database Access:** User profiles and saved bookmarks in Supabase are protected by Row Level Security (`supabase/migrations/0001_profiles_and_bookmarks.sql`).
