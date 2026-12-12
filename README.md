# Kenji Decena: Professional Portfolio (Dual Specialization)

**Two Disciplines. One Professional Identity.**
Connect. Protect. Engineer. Technology with Purpose.

An enterprise-grade portfolio gateway presenting two professional pathways , 
**Software Development & Technical Solutions** and **Network Infrastructure,
Cybersecurity & IT Operations**, in one consistent Palo Alto-inspired design
system (white utility bar, transparent navigation over cinematic heroes, large
white/orange headlines, dark featured-project carousels, sharp edges).

## Run locally

```bash
npm install
npm run dev        # development server → http://localhost:3000
```

Production check:

```bash
npm run lint       # ESLint, clean
npm run build      # production build, all routes static/SSG
npm run start      # serve the production build
```

Requires Node.js 18.17+ (developed on Node 24). Set `NEXT_PUBLIC_SITE_URL`
to your domain when deploying (see `app/layout.tsx`).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | **Gateway**, cinematic hero (“Two Disciplines. One Professional Identity.”), two pathway entry cards, dual-discipline profile, credentials, contact |
| `/development` | **Dev Career**, code-workspace hero, featured development carousel, development skills, automation band, development case studies, Development CV download |
| `/networking` | **Networking Career**, server-rack hero, selected technical work carousel, internship showcase, expertise, Networking CV download |
| `/projects` | Combined project library, both disciplines, category filter |
| `/projects/[slug]` | 8 case studies via one reusable template (5 networking + 3 development) |
| `/credentials` | Completed credentials vs. ongoing development + both CV downloads |
| `/contact` | Contact methods (both CVs listed separately) + mailto message form |

## Résumé downloads (specialization-safe)

Each pathway has its **own** PDF asset, links are labeled and never crossed:

- Development pages → `/Kenji_Decena_Development_CV.pdf`
- Networking pages → `/Kenji_Decena_Networking_CV.pdf`

The old generic résumé was removed (its URL now 404s) so no button can
download the wrong CV.

Both PDFs are Kenji's real CVs (supplied via Google Drive, Dec 2026) hosted
locally at those paths. To update either CV, overwrite its file in `public/`
with the same filename, no code changes needed.

## Stack & structure

- **Next.js 15** (App Router) · **React 19** · **TypeScript** · **Custom CSS** design system (`app/globals.css`)
- **Figtree** + **Source Serif 4** via `next/font` · **Lucide** icons · Vercel-ready

```
app/                  Routes (page = gateway, development/, networking/, projects/, ...)
components/           SiteHeader, Footer, BrandMark, HeroSection (gateway),
                      SpecializationHero (reusable dev/net heroes), PathwaysSection,
                      GatewayProfile, FeaturedProjects, ExpertiseSection,
                      ContactSection,
                      ProjectLibrary, ContactForm, PageHero, Reveal
lib/site.ts           ★ Email / LinkedIn / both CV paths (single source of truth)
lib/projects.ts       ★ networkingProjects + developmentProjects + combined `projects`
lib/content.ts        Capabilities, credentials, developmentSkills
public/images/        hero.jpg (gateway), dev-hero.jpg, networking-hero.jpg, project-*.jpg, profile.jpg
public/*CV.pdf       Kenji's real Dev + Networking CVs (from Google Drive)
scripts/generate-resume.mjs   Legacy placeholder PDF generator (not used for live CVs)
```

## 📷 Your photos, where to drop them

Replace each file below with your own edited photo **under the exact same
filename**, no code changes needed; the site picks them up automatically.

| File | Used on | Recommended |
| --- | --- | --- |
| `public/images/kenji-portrait.png` | Homepage hero portrait panel + profile section | Portrait orientation, ~1000px+ tall, head/shoulders with space at top |
| `public/images/hero-presenting.jpg` | Homepage cinematic background (presenting photo) | Landscape, subject-right works best |
| `public/images/dev-hero.jpg` | Dev Career hero background | Landscape, subject right, 2400px wide |
| `public/images/networking-hero.jpg` | Networking Career hero background | Landscape, 2400px wide |
| `public/images/project-*.jpg` | Project cards & case-study headers | Landscape, 1200px wide |

Your studio portrait (from `images/Portrait.png`) is wired into the hero and
profile slots as `kenji-portrait.png`; the graduation portrait (`Portrait 2`)
is used in the homepage profile section as `kenji-portrait-2.jpg`.

## ⚠ Placeholders to replace before publishing

1. **Basa Santa Rosa details**, app stack/role and application screenshots still to add in `lib/projects.ts` (marked TODOs in the case study).
2. **Project screenshots**, remaining dashed slots in case studies describe exactly what to add; nothing invented.
3. **Automation flow screenshot**, add a Power Automate flow capture to the case study gallery slot.
4. **Internship details** (organization name is Ardent; dates/duties) to add to the Networking internship showcase caption when ready.
5. **Remaining stock heroes** (Dev laptop workspace, Networking server racks) can be swapped for personal photos under the same filenames in `public/images/`.

## Verification performed

- `npm run lint`, clean · `npm run build`, succeeds, 19 pages prerendered
- All routes + both CV PDFs return HTTP 200; old generic CV URL returns 404
- PDF contents verified distinct (Development CV: React/Next.js, no Wazuh;
  Networking CV: Wazuh/CCNA); cross-linking audited in source (`SITE.developmentResumePath` / `SITE.networkingResumePath` only)
- Browser-tested at tablet width (800px in-app window): gateway hero, pathway
  cards, development hero, networking hero, zero console errors, no overflow.
  Desktop navigation (≥1025px) uses the same components; see `homepage-screenshot.jpg`.
- **Navigation audit** (`scripts/check-navigation.mjs`): crawls the running
  site and verifies every internal link, `#anchor` target, and both CV
  downloads, run it against `npm run start` before deploying changes.
