# Design System — Campus Ivy & Parchment

## Aesthetic World
A timeless, calm, collegiate portal built around **forest green**, **warm parchment**, and **antique gold** — designed to feel like a trusted university handbook that is effortless to read during long capstone sessions.

## Color Tokens (`app/globals.css`)

### Light Mode (`:root`)
- Ground: `--background: #faf8f2` (warm parchment)
- Card: `--card: #fffdf8` (soft ivory)
- Muted: `--muted: #f0ece1`
- Ink: `--foreground: #16221c` (deep forest-ink)
- Secondary Ink: `--muted-foreground: #4e5d55`
- Border: `--border: #e0d9c8`
- Primary: `--primary: #1b4332` (ivy forest green)
- Secondary Wash: `--secondary: #e8f1eb` / `#1b4332`
- Antique Gold: `--gold: #b45309`, `--accent: #fef3c7` / `#92400e`
- Deep Ivy Band & Footer: `--ivy: #143025`, `--ivy-elevated: #1c3f31`, `--ivy-border: #2a5443`

### Dark Mode (`.dark`)
- Ground: `--background: #0d1612` (deep library green-charcoal)
- Card: `--card: #13201a`
- Muted: `--muted: #192922`
- Ink: `--foreground: #f2ede2` (warm ivory)
- Primary: `--primary: #6ee7b7` (bright sage-emerald)
- Antique Gold: `--gold: #fbbf24`

## Typography
- Display / Headings (`--font-serif`): **Newsreader Variable** (classic scholarly serif).
- Body / UI (`--font-sans`): **Onest Variable** (calm, highly legible reading face).
- Codes (`--font-mono`): **JetBrains Mono Variable** (strictly for doc codes and step numbers).

## Shape & Rhythm
- Bespoke collegiate shape vocabulary (`app/globals.css`):
  - `ivy-leaf` — asymmetric opposite-corner curves (`20px / 4px`) for guide, role, and SCC/Standards cards.
  - `ivy-chamfer` + `ivy-corner-ticks` — diagonal-clipped bookplate plaques with subtle antique-gold corner ticks (`Where to start`, spotlight guide, `§1` Quiz card).
  - `ivy-folio` + `ivy-folio-stack` — layered document folio with a second sheet peeking behind (`§2` Templates card and RAMSTONE PDF specimen cards).
  - Indexed library folder tabs on Phase cards (`01`–`04`).
- Sticky ivory header with a `4px` deep ivy top accent bar and gold-on-ivy graduation-cap logo mark.
- Alternating home rhythm: **Deep Ivy Hero (with amber CTA & chamfered plaque) → Parchment Folder-Tab Phases → Warm Muted Leaf Featured Guides → Parchment Tools & Roles → Deep Ivy SCC/Standards Band → Parchment `§1` Plaque & `§2` Folio → Deep Ivy Footer with Gold Rule**.
