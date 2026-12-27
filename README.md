# Capstone Survival Guide

A practical, student-written field guide for capstone students, with an SCC IT edition: plan the work, build the smallest thing that proves the point, document the evidence, and walk into the defense prepared.

The site is an interactive guide hub with:

- 18 MDX guides across four pillars: Process, Technical, Team, and Docs & Defense
- A diagram reference for UML use-case and class notation (`/diagrams`, `/diagrams/class-diagram`), sample SVGs, and a defense checklist
- A first-visit school picker (school + place) that personalizes the header and the SCC edition
- Email/password accounts with Supabase Auth (`/register`, `/login`, `/account`)
- A profile with saved guides synced to Supabase
- A standards track for SRS, SDD, STD, SPMP, and requirements traceability
- A free-tier and cheap-hosting guide covering Z.com, Leaflet, Semaphore, Gmail API, Gemini, and Google Cloud
- An SCC IT edition built around the College of Computing Studies BSIT SRS structure, with a filterable academic-year timeline
- Role playbooks for the project manager, developer, and QA
- An interactive stage-grouped roadmap (`/roadmap`: Title Defense → Proposal Defense → Build & Final Defense → Research Festival) with progress checklists
- A 10-question readiness quiz with recommended reading
- A downloadable RAMSTONE PDF document set: MOA, SRS, SDD, SPMP, and STD
- Full-text fuzzy search (`Ctrl/Cmd + K`)
- On-device semantic guide finder on `/guides` (natural-language queries matched to exact sections; no API key or server calls)
- Bookmarks, dark mode, and print-friendly guides

> **Unofficial student resource.** Not affiliated with or endorsed by SCC. Always follow your official capstone handbook and your adviser's instructions. The content is intentionally generic where school policy varies; verify school-specific details before relying on them.

## Stack

| Layer         | Choice                                                  |
| ------------- | ------------------------------------------------------- |
| Framework     | Next.js 16.5 (App Router, Cache Components)             |
| Language      | TypeScript (strict)                                     |
| Styling       | Tailwind CSS v4 + CSS variables                         |
| Content       | MDX files + `next-mdx-remote/rsc`                       |
| Validation    | Zod frontmatter schema                                  |
| Search        | Fuse.js + cmdk + Transformers.js (on-device embeddings) |
| UI primitives | Radix UI + Lucide icons                                 |
| Auth          | Supabase Auth (email/password)                          |
| Profile       | Supabase `profiles` + `bookmarks` with RLS              |
| Local data    | `localStorage` for school and guest bookmarks           |
| Fonts         | Self-hosted Inter and Newsreader via Fontsource         |
| Tests         | Vitest + Testing Library, Playwright + axe-core         |
| Observability | Vercel Web Analytics + Vercel Speed Insights            |
| Deployment    | Vercel                                                  |

Supabase Auth handles email/password accounts. Bookmarks, the selected school, and quiz answers stay in the browser until cross-device sync is added.

## Standards track

For programs that require a formal document set, the site adds a standards layer:

- `/standards` — overview, document map, review gates, and role ownership
- `/standards/srs`, `/standards/sdd`, `/standards/std`, `/standards/spmp` — required sections, responsibilities, entry/exit criteria, and panel questions
- `/standards/traceability` — the requirement → design → test → result chain
- `/roles/project-manager`, `/roles/developer`, `/roles/qa` — phase focus, weekly rhythm, and handoffs

The RAMSTONE PDF set is an educational example aligned with common ISO/IEC/IEEE practice: 29148 (SRS), 1016 and 42010 (SDD), 29119-3 (STD), and IEEE 1058 / ISO/IEC/IEEE 16326 (SPMP). It is **not** an official template. If your school provides a required format, use that and treat the PDFs as cross-checks.

## SCC IT edition

The site also includes a dedicated SCC edition for the **BSIT** capstone, modeled on the SRS structure used by the Saint Columban College College of Computing Studies:

- `/scc` — SCC edition landing page
- `/scc/srs` — the SCC IT SRS structure: cover page, signature page, change history, preface, Introduction, Overall Description, use-case-driven Specific Requirements, and Appendices
- `/scc/timeline` — the capstone timeline filter; filter by academic year/term and document to see deliverables, PM/developer/QA focus, guides, and the PDF set
- `/templates` — the five RAMSTONE PDF examples (MOA, SRS, SDD, SPMP, STD)

The academic calendar labels are editable defaults in `content/scc.ts`: `sccTimelineTerms` defines the academic year, year level, and semester for each capstone term, and each milestone has a `timing` label (Early, Mid, Finals). The defaults start in 3rd year, 2nd semester and continue to 4th year, 1st semester. Update those values when the prospectus changes and keep the term and milestone IDs stable.

> This edition is **BSIT-specific**. CS has a different capstone style and is not covered here. Confirm the current format with your adviser and panel before submitting anything.

## Quick start

```bash
npm ci
cp .env.example .env.local
# Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.
npm run dev
```

_(If you add or update packages with npm 11+, use `npm install --force` if npm raises an `ERESOLVE` optional-peer conflict between `@vercel/*` and `vitest`'s `vite@7`.)_

Open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_SITE_URL` to the public URL of the deployment. It is used for canonical metadata, the sitemap, and Open Graph URLs. The fallback is `http://localhost:3000`.

## Supabase auth

Accounts use Supabase Auth with email and password.

1. In Supabase, open **Project Settings → API** and copy the Project URL and the publishable/anon public key into `.env.local`:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

2. In **Authentication → URL Configuration**, set the Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` as a redirect URL. Add the production URL and its `/auth/callback` when you deploy.
3. Keep the **Email** provider enabled. If email confirmation is on, the register screen asks the user to check their inbox. For faster local testing, turn off **Confirm email** under Authentication → Sign In / Providers, or confirm from the inbox.
4. Restart the dev server after changing environment values.

Routes: `/register`, `/login`, `/account`, and `/auth/callback`. If the Supabase variables are missing, the auth pages show a setup notice instead of crashing.

### Profiles and saved guides

Run the profile migration once in the **Supabase SQL Editor**:

```bash
supabase/migrations/0001_profiles_and_bookmarks.sql
```

It creates the `profiles` and `bookmarks` tables, enables Row Level Security, adds a trigger that creates a profile for each new user, and backfills existing users.

- `/account` is the profile page: display name, school/place, member since, and saved guides.
- The **Save** button on a guide writes to `bookmarks` when you are signed in.
- Guest bookmarks stay in `localStorage` and merge into the account the first time you sign in.
- Signing out clears the local bookmark cache, but the account copy stays in Supabase.
- Without the migration, `/account` shows a setup notice instead of failing.

## Scripts

| Script                 | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Start the development server                                   |
| `npm run build`        | Production build (also validates every MDX file)               |
| `npm run start`        | Serve the production build                                     |
| `npm run lint`         | ESLint across the project                                      |
| `npm run typecheck`    | `tsc --noEmit`                                                 |
| `npm test`             | Unit tests (markdown and content integrity)                    |
| `npm run test:watch`   | Unit tests in watch mode                                       |
| `npm run test:e2e`     | Playwright smoke, accessibility, dark-mode, and overflow tests |
| `npm run embeddings`   | Rebuild `public/semantic-index.json` for the semantic finder   |
| `npm run format`       | Prettier (Tailwind class sorting included)                     |
| `npm run format:check` | Verify formatting without writing                              |

Playwright requires a browser once per machine:

```bash
npx playwright install chromium
```

## Adding a guide

Create `content/guides/<slug>.mdx`. The filename becomes the URL: `/guides/<slug>`.

```mdx
---
title: "A Clear, Specific Title"
description: "One or two sentences that tell the reader what they will learn."
pillar: process # process | technical | team | docs
phase: plan # plan | build | document | defend
order: 5
updated: "2026-10-22"
tags: ["scope", "planning"]
featured: false
draft: false
---

Intro paragraph. Do not add an H1; the page renders the title for you.

## A section heading

Body copy with **bold**, lists, tables, and links.

<Callout type="tip">Keep callouts short and actionable.</Callout>

<KeyTakeaway>One sentence the reader should remember.</KeyTakeaway>
```

### Content rules

- **Use `##` and `###` only.** They become the table of contents and the anchor targets. An H1 would be rendered twice.
- **Frontmatter is validated at build time.** Missing fields, a bad date, or a duplicate `order` within a pillar fails `npm run build` with the offending file.
- **Internal links are tested.** `/guides/<slug>` links must point to a real guide.
- **Keep descriptions under 180 characters.** They are used in cards and metadata.
- **Date every guide.** Update `updated` when the advice changes.
- **No official forms or confidential school material.** Link to the handbook instead.
- **Check school-specific claims.** The site should say "check your handbook" where policy varies.
- **Regenerate the semantic index.** After adding or editing a guide, run `npm run embeddings` to rebuild `public/semantic-index.json` (uses `Xenova/all-MiniLM-L6-v2` locally; the browser only embeds the query).

### Available MDX components

| Component                                                                   | Purpose                       |
| --------------------------------------------------------------------------- | ----------------------------- |
| `<Callout type="note\|tip\|warning\|reality" title="...">`                  | Pull-out advice or a warning  |
| `<KeyTakeaway>...</KeyTakeaway>`                                            | One-sentence summary          |
| `<TemplateCard title="" description="" href="/reference/scc/<file>.pdf" />` | PDF download card             |
| `<Figure caption="...">...</Figure>`                                        | Wrapped figure with a caption |

## Content and data files

```
content/
├─ guides/*.mdx        # Long-form guides
├─ standards.ts        # SRS, SDD, STD, SPMP sections, gates, and responsibilities
├─ scc.ts              # SCC SRS skeleton, academic terms, and editable timeline
├─ schools.ts          # Known schools for the first-visit picker
├─ roles.ts            # PM, developer, and QA playbooks
├─ quiz.ts             # Quiz questions, answers, and guide recommendations
├─ faq.ts              # FAQ entries
├─ glossary.ts         # Glossary terms
├─ phases.ts           # Phase metadata and "you are here" signals
├─ pillars.ts          # Pillar metadata
└─ templates.ts        # PDF document metadata
```

Document PDFs live in `public/reference/scc/` and are served statically at `/reference/scc/<file>.pdf`. There are no Markdown downloads.

## Architecture notes

- `lib/content.ts` reads and validates MDX at build time. Synchronous filesystem reads are deterministic and become part of the static shell under Cache Components.
- `lib/markdown.ts` extracts the table of contents and estimates reading time.
- `components/mdx/mdx-content.tsx` renders MDX with `remark-gfm`, `rehype-slug`, and heading anchors.
- `hooks/use-local-storage.ts` uses `useSyncExternalStore` so saved settings and bookmarks survive hydration without a mismatch and sync across tabs.
- The first-visit school picker is a client dialog backed by `hooks/use-school.ts`. Schools live in `content/schools.ts`; the header, mobile menu, home badge, and SCC edition warning read the same selection.
- Search is client-side over a small index generated at build time. The index includes guides, standards documents, role playbooks, and the SCC edition. There is no search backend.
- Standards and role pages are data-driven from `content/standards.ts` and `content/roles.ts`, so adding a document or role does not require a new page component.
- The SCC timeline is data-driven from `content/scc.ts`; `sccTimelineTerms` supplies the academic-year and semester labels, and the filter is a client component over serializable milestone data passed from the server page.
- Dynamic detail routes (`/guides/[slug]`, `/standards/[slug]`, `/roles/[slug]`) await `params` inside a `<Suspense>` child, so navigation shows a skeleton immediately instead of blocking on URL data.
- Auth uses Supabase Auth. `lib/supabase/client.ts` is the browser singleton, `lib/supabase/server.ts` reads cookies, and `proxy.ts` refreshes the session and redirects `/account` when signed out.
- The header auth state is client-side (`hooks/use-auth-user.ts`) so content pages stay static. The account page reads the user inside `<Suspense>` to satisfy Cache Components.
- The header search, auth state, and quiz are the main client interactions.

### MDX security

`next-mdx-remote` is configured with `blockJS: true` because the guides only use JSX components with literal props. **Only render trusted, repository-authored MDX.** Do not ever feed user-submitted or remote MDX into `MdxContent`; it can execute JavaScript. If a future feature accepts student submissions, store them as plain text/structured data, not MDX, and moderate them.

## Privacy

Supabase Auth handles account emails and session cookies. Signed-in profile data and saved guides live in Supabase under Row Level Security. The school picker, guest bookmarks, and roadmap progress use `localStorage` (`csg:school:v1`, `csg:school-prompt:v1`, `csg:bookmarks:v1`, `csg-roadmap-status-map`, `csg-roadmap-checklist-map`); the quiz keeps answers in component state. When deployed on Vercel, `@vercel/analytics` and `@vercel/speed-insights` collect privacy-friendly, cookie-less aggregate pageview and Core Web Vitals metrics. Clearing site data removes local preferences; deleting your account removes the Supabase auth record and its profile/bookmark rows.

## Testing

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

- Unit tests cover heading extraction, reading time, frontmatter validity, internal links, template file existence, quiz answer ranges, standards-document completeness, role standards links, and SCC SRS/timeline completeness.
- Playwright covers every core route, the first-visit school picker, keyboard search (including standards and SCC results), the SCC timeline filter, saved guides, the quiz, mobile navigation, dark mode, self-hosted fonts, horizontal overflow at 360/390/768/1024/1440, and axe accessibility scans (WCAG A/AA).
- CI runs the same sequence on every push and pull request: `.github/workflows/ci.yml`.

## Deployment

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Add the production URL and its `/auth/callback` to Supabase **Authentication → URL Configuration**.
5. Enable **Web Analytics** and **Speed Insights** in your Vercel project dashboard if you want traffic and Web Vitals metrics.
6. Deploy. `npm run build` is the only build command required.

The sitemap and robots routes are generated from `NEXT_PUBLIC_SITE_URL`. Preview deployments will use whatever environment value you configure for that environment.

## Project structure

```
.github/             CI workflow and issue templates
app/                 Routes, layout, metadata, sitemap, robots, OG image
  account/           Signed-in account page
  auth/              Supabase auth callback route
  diagrams/          UML use-case and class diagram references
  faq/               Frequently asked questions
  glossary/          Capstone & standards glossary
  guides/            Guides index and MDX guide detail pages
  login/             Log in
  quiz/              Readiness quiz
  register/          Create account
  roadmap/           Interactive capstone roadmap
  roles/             Role overview and PM/developer/QA playbooks
  scc/               SCC IT edition, SCC SRS guide, and timeline filter
  standards/         Standards overview, SRS/SDD/STD/SPMP detail, traceability
  templates/         Downloadable RAMSTONE PDF specimen pages
components/          UI, guide cards, roadmap canvas, search, auth, quiz, MDX components
content/             Guides, roadmap, standards, roles, and structured content
hooks/               Local storage, auth, and bookmark hooks
supabase/migrations/ Profiles, bookmarks, RLS, and the new-user trigger
lib/                 Content loading, markdown helpers, schemas
lib/supabase/        Supabase browser/server clients and env config
proxy.ts             Supabase session refresh and /account protection
docs/                Reference documents and source material
public/reference/    RAMSTONE document PDFs (MOA, SRS, SDD, SPMP, STD)
tests/               Vitest unit tests and Playwright end-to-end tests
```

## Roadmap (v1.1, after launch)

- Quiz results and personal notes saved to the profile
- Account deletion and data export
- "Was this guide useful?" feedback stored in Supabase
- More guides: proposal examples, database design, testing evidence, adviser meeting scripts
- Worked examples for each standards document and a sample traceability matrix
- A separate CS capstone track once the CS template and rubric are available
- Term-based content review process
- Optional student tip submissions with moderation (structured data, never MDX)

## Author, collaboration, and security

Created and maintained by **Rendonn Clyde M. Pidor** — [cpidor72@gmail.com](mailto:cpidor72@gmail.com).

The project is open for collaboration, corrections, and updates. For questions and ideas, use **GitHub Discussions**; for bugs or syllabus/format updates, open an **Issue** (or email if capstone requirements change). For security disclosures, see [SECURITY.md](SECURITY.md).

## Support

If this guide helped your team survive capstone, you can support the project here:

<a href="https://buymeacoffee.com/vitaminpee" target="_blank" rel="noopener noreferrer">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" width="163" />
</a>

## License

Content and code are for educational use. Do not present this site as official SCC material.
