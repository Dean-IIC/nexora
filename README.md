# Nexora 2.0 — Hackathon Website

Website for **Nexora 2.0**, a 24-hour hackathon on **Cyber Security & Edge IoT**, 11–12 December 2026,
organised with **IEEE CASS**, **C-DAC** and **DEFSEC**.

Built with Next.js 15 (App Router), React 19, Tailwind CSS v4, and shadcn/ui-style primitives.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with countdown, stats, both tracks, key dates, collaborators |
| `/about` | Nexora 2.0, HKBK College, AIML & ECE departments, our leaders, organisers, ceremonies (`/team` redirects here) |
| `/tracks` | Overview of both tracks |
| `/tracks/edge-iot` | Track 01: focus areas, problem statements, judging, stack, checklist |
| `/tracks/cyber-security` | Track 02: same structure, cyber-themed |
| `/schedule` | Day 1 / Day 2 tabs with per-track filter |
| `/prizes` | Grand podium, per-track and special prizes |
| `/partners` | IEEE CASS, C-DAC, DEFSEC, QuantumX School + sponsorship CTA |
| `/rules` | Eligibility, building, security conduct, judging, code of conduct |
| `/faq` | Accordion FAQ |
| `/register` | Registration via the official Google Form (embedded + open-in-new-tab button) |
| `/contact` | Contact details and an email button |

## Editing content

All event facts live in two places — no page edits needed:

- `lib/site-config.ts` — dates, venue, deadline, contact, socials, nav
- `lib/data/` — tracks & problem statements, schedule, prizes, partners, FAQ, rules

Values marked `TODO` (venue, deadline, contact details, prize amounts) are placeholders.

## Setup

```bash
npm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL
npm run dev
```

## Structure

```
app/                    routes, layout, loading/error/not-found, sitemap, robots
components/ui/          shadcn/ui primitives
components/features/    assembled sections, forms, graphics/ (custom animated SVGs)
lib/                    utils, site config (incl. registration form URL), data
```

## Logos & photos

`public/logos/` holds partner logos downloaded from each organisation's own website:
HKBK Group (hkbk.edu.in), IEEE Bangalore Section (ieeebangalore.org: `final-logo-2.png`, background made transparent, plus the section's official white version for dark mode), IEEE CASS (ieee-cas.org; `ieee-cass-white.svg` is the inverted version for dark mode)
and C-DAC (Wikimedia Commons); the DEFSEC logo was supplied by the organisers. Logos are registered
marks of their owners; use them only with the organisations' consent and do not alter them.
Logo metadata lives in `lib/data/logos.ts`.

`public/team/` holds people photos (512px WebP); assign them in `lib/data/people.ts`.

## Deploying

The Vercel project is linked to this GitHub repo: every push builds and deploys automatically.
`main` mirrors the working branch (`claude/serene-ritchie-de3grq`). To change the production
branch, set the repo's default branch in GitHub (Settings → Branches), then Vercel → Settings → Git → Production Branch.

Environment variables (Vercel → Settings → Environment Variables):

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address used for link previews and the sitemap. Currently the vercel.app address; change it to `https://nexora.hkbkce.in` once that domain is connected. |
| `POST_EVENT_FROM` | Optional. ISO date that switches the site to "event over" mode (default `2026-12-13T00:00:00+05:30`). Pages re-render hourly, so no redeploy is needed. |

## Print assets

`print-assets/badges/` holds the badge PDFs (participant, volunteer, organizer): A4, 3 × 3 per sheet, 54 × 86 mm cards with
3 mm bleed and trim ticks; page 1 = fronts, page 2 = backs (print double-sided, flip on the long edge).
