# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Capstone students — especially Saint Columban College (SCC) College of Computing Studies BSIT teams, plus general IT/CS capstone groups — preparing proposals, software engineering documentation (MOA, SRS, SDD, SPMP, STD), working builds, and panel defenses across a two-semester capstone sequence.

## Product Purpose

Capstone Survival Guide gives student teams a single, practical field guide from proposal to defense: interactive roadmaps, role playbooks (PM, Developer, QA), ISO/IEEE documentation standards, UML diagram references, readiness quiz, writing guides, and downloadable real-world PDF specimens (the RAMSTONE / KingPao capstone set). Success means a stressed student opens the site, immediately knows what document or gate matters this week, and walks into defense prepared.

## Positioning

Unlike generic AI tips or abstract textbook summaries, every standard and template is wired directly to a complete, real BSIT capstone document set (MOA, SRS, SDD, SPMP, STD) with exact SCC CCS panel expectations, traceability ripple rules, and role-level ownership.

## Operating Context

Used on laptops and phones during late-night writing sprints, group meetings, adviser consultations, and defense prep. Students switch between reading long guides, checking templates/PDFs, filtering timelines, inspecting UML diagrams, and running the readiness quiz. Light and dark modes are both used regularly.

## Capabilities and Constraints

- Next.js App Router + Tailwind CSS v4 + TypeScript + MDX guides.
- All existing routes, guides (`content/guides/*.mdx`), interactive roadmap, role playbooks, standards, diagrams, quiz, auth/account/bookmarks (Supabase), and RAMSTONE PDF downloads (`public/reference/scc/*.pdf`) must stay intact and working.
- Keep the existing SDD footer Roman numeral formatting note on the template cards.
- Full replacement visual world: keep product truth, content, routes, and functions; replace the incumbent warm cream / teal / Newsreader editorial look entirely.

## Brand Commitments

- Name: **Capstone Survival Guide**
- Edition context: **SCC IT Edition** (Saint Columban College · College of Computing Studies) alongside the **General Standards Track**.
- Creator attribution: Rendonn Clyde M. Pidor (`cpidor72@gmail.com`).

## Evidence on Hand

- 18 published MDX guides in `content/guides/`.
- 5 real RAMSTONE / KingPao PDF specimens in `public/reference/scc/` (MOA 8p, SRS 56p, SDD 117p, SPMP 61p, STD 84p).
- Interactive roadmap (`content/roadmap-data.ts`), 3 role playbooks, 4 ISO/IEEE standards docs, UML diagrams (Use Case, Class, Sequence), traceability matrix, and 10-question readiness quiz.
- No fabricated metrics, testimonials, or external institutional endorsement claims beyond clearly noted educational templates.

## Product Principles

1. **Actionable over academic** — every page answers "what do I do next this week?" rather than lecturing.
2. **Traceability is visible** — requirements, design, project management, and tests connect cleanly across the site.
3. **Real specimens lead** — concrete PDFs, diagrams, and checklists anchor every standard.
4. **Role-aware clarity** — PM, Developer, and QA can each see their exact responsibilities immediately.
5. **Fast, accessible, dual-theme** — legible typography and strong contrast in both light and dark modes across desktop and mobile.

## Accessibility & Inclusion

Maintain strong WCAG AA contrast in both light and dark modes, full keyboard navigation, `prefers-reduced-motion` compliance, semantic headings, and clean screen-reader landmarks.
