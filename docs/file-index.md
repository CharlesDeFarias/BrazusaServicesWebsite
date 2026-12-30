# Project File Index
# Last updated: 2026-05-02
# Written by Claude with codebase context — not a dumb directory listing.
# Update this file whenever files are added, removed, or moved.

---

## Root Config

| File | Purpose |
|---|---|
| `CLAUDE.md` | Claude Code project instructions — rules, architecture, workflow, agent roster |
| `CODEX.md` | Codex project instructions — mirrors CLAUDE.md intent for Codex sessions |
| `AGENTS.md` | Codex agent config — defines Codex agent behaviors for this project |
| `README.md` | Project overview, setup instructions, app shape, documentation map |
| `next.config.ts` | Next.js config — host-based domain-relay redirects (Zyon domains to /zyon) and the rewrites that serve the static draft in public/phoenix and the locked page in public/adriana, with that page's headers |
| `next.config.test.ts` | Tests the Zyon domain redirect: hosts matched, others not, temporary; the /phoenix rewrites; that the page in public/adriana is still locked |
| `public/phoenix/` | Built files of the Phoenix Nest Studio draft, a separate Astro project. Never edit here: change the source and publish again |
| `public/adriana/index.html` | A private page, locked: encrypted data that opens only from its full link. Made by a separate private project; never edit here |
| `app/hub/` | Candidate home page: `/hub`, `/hub/pt` and `/hub/es`, its layout, styles, link-preview images and unlisted test |
| `components/hub/` | Sections of the candidate home page and the contact drawer |
| `components/hub/helpers/` | `use-scenes.ts` turns the scenes at the top of the hub page; `use-one-open.ts` opens one item at a time without the page jumping; `use-hash-open.ts` opens what a link points at; `use-narrow.ts` tells a phone-width screen; `picks.ts` the list people build; `theme.ts` the two looks; `lead-message.ts` the drawer's rules and WhatsApp text; `send-lead.ts` how someone arrived, and the send |
| `app/api/hub-lead/` | Receives a lead from the hub page's drawer and emails it. Checked by `lib/validators/hub-lead.ts`, worded by `lib/helpers/format-hub-lead.ts`, sent by `lib/integrations/hub-lead-email.ts` |
| `public/hub/` | Pictures on the hub page: a screenshot of the live /zyon page |
| `app/hub/hub-theme.css` | What each color does on the hub page, in the dark and the yellow look |
| `app/hub/hub-rows.css` | Lines people tick and open: the top list, the plate, the long list, the bar that follows them |
| `app/hub/hub-sections.css` | The marked blanks, the pitch, the two people, the three offers, services and questions |
| `app/hub/hub-motion.css` | All movement on the hub page |
| `app/fonts/` | The site's font files, their licences and who uses them |
| `lib/copy/brazusa-hub/` | Its words in English and Portuguese (`en/`, `pt/` and `es/` hold one file per part of the page), contact details, link and metadata helpers, tests |
| `tsconfig.json` | TypeScript config — strict mode enabled |
| `vitest.config.ts` | Vitest test runner config |
| `eslint.config.mjs` | ESLint rules |
| `postcss.config.mjs` | PostCSS config (required by Tailwind CSS 4) |
| `package.json` | Dependencies and npm scripts |
| `.env.example` | Template for required environment variables |
| `.env.local` | Live environment variables — never committed |
| `.gitignore` | Git ignore rules |
| `.claude/settings.local.json` | Claude Code local permissions and settings |
| `.vscode/settings.json` | VS Code workspace settings |

---

## App (Next.js Routes)

| File | Purpose |
|---|---|
| `app/layout.tsx` | Root layout — fonts, metadata, global wrappers |
| `app/globals.css` | Global styles and full CSS token system — all design tokens defined here under @theme |
| `app/page.tsx` | Root `/` route — currently a stub/placeholder |
| `app/clean/layout.tsx` | Metadata for `/clean` (title, canonical, OG), from `lib/copy/brazusa-cleaning/page-seo.ts` |
| `app/clean/page.tsx` | Brazusa Cleaning page at `/clean` — assembles all clean/ components |
| `app/construction/page.tsx` | Construction client stub — not live |
| `app/painting/page.tsx` | Painting client stub — not live |
| `app/roofing/page.tsx` | Roofing client stub — not live |
| `app/tiling/page.tsx` | Tiling client stub — not live |
| `app/zyon/page.tsx` | Zyon Pro Services lead page at `/zyon` (contactzyon.com and zyonservices.com redirect here) — sticky header, then sections in the order a facilities manager asks |
| `app/zyon/layout.tsx` | /zyon metadata (canonical brazusa.com/zyon, indexed) and route-scoped fonts (Big Shoulders, Instrument Sans) |
| `app/zyon/zyon.css` | /zyon route styles — blueprint grid, lamp glow, hazard tape, chalk surface, rise animations; colors only from `zy-` tokens |
| `app/zyon/opengraph-image.tsx` | Link-preview card for /zyon built with next/og (repeats zy- hex values, commented) |
| `app/zyon/capabilities/page.tsx` | Printable one-page capability statement at `/zyon/capabilities` for facility firms and bids; noindex, not in the sitemap, not linked from /zyon |
| `app/api/quote/route.ts` | Quote form submission handler — writes to Resend + Airtable + Google Sheets in parallel |
| `app/api/quote/route.test.ts` | Tests for quote API route |
| `app/api/newsletter/route.ts` | Newsletter signup handler — writes to Resend + Airtable + Google Sheets in parallel |
| `app/api/newsletter/route.test.ts` | Tests for newsletter API route |
| `app/globals.test.ts` | Smoke tests for global CSS token presence |

---

## Components

All components are Brazusa Cleaning-specific and live under `components/clean/`.

| File | Purpose |
|---|---|
| `components/clean/Hero.tsx` | Hero section — two-column grid (text + image stripe), segment-aware headline, differentiator pills, quote CTA |
| `components/clean/StickyNav.tsx` | Top navigation — off-white on scroll, gold top bar, phone number, "Clean my..." mobile dropdown, persistent mobile CTAs |
| `components/clean/TrustStrip.tsx` | Scrolling marquee trust banner below hero — warm-gray text on off-white |
| `components/clean/Positioning.tsx` | "Built for operators, not oversight" — navy section, gold accent rule on H2, right card, closing callout statement |
| `components/clean/ClientAccordion.tsx` | Space-type selector — expandable panels for STR, property, offices, homes, other |
| `components/clean/Services.tsx` | Services grid — filterable by space type, daily + extended services |
| `components/clean/Pricing.tsx` | Pricing overview — filter chips by space type (homes not apartments), custom quote card |
| `components/clean/Testimonials.tsx` | Category accordion (not carousel) — 5 categories (STR/Property/Offices/Homes/Other), STR open by default; hash-fragment nav state (#testimonials-str etc.) |
| `components/clean/About.tsx` | Team/about section — has section label bar |
| `components/clean/ServiceArea.tsx` | Greater Boston coverage — full-width header + 2-col town grids (Greater Boston / Boston neighborhoods) |
| `components/clean/TrustStats.tsx` | Three-stat trust strip between Positioning and ClientAccordion — 30+ Years / 100% Insured / 24/7 Availability |
| `components/clean/QuoteDrawer.tsx` | Slide-in quote request form — segment-aware, submits to /api/quote |
| `components/clean/FinalCTA.tsx` | Bottom conversion section — merged with contact info (phone/email/Google), 3-column contact strip |
| `components/clean/NewsletterCTA.tsx` | Newsletter signup block — submits to /api/newsletter |
| `components/clean/ScrollToTop.tsx` | Scroll-to-top button — IntersectionObserver detects dark sections (Hero/Positioning/TrustStats/Services), swaps to off-white bg + navy icon when overlapping |
| `components/clean/Footer.tsx` | Page footer — links, logo, contact info |
| `components/clean/CleaningFaq.tsx` | FAQ section on the cleaning page (native details/summary), between ServiceArea and FinalCTA |
| `components/clean/helpers/quoteDrawerRequiredFields.ts` | Required-field check for the quote drawer (name, contact, space type) so a missing space type is caught before /api/quote rejects it; colocated test |
| `components/clean/helpers/testimonialToggle.ts` | Pure toggle function for Testimonials accordion — toggleCategory(current, clicked) |
| `components/clean/helpers/testimonialToggle.test.ts` | Tests for testimonialToggle — open, close, switch, open-from-null |

Zyon Pro Services page (`/zyon`), `zy-` tokens only:

| File | Purpose |
|---|---|
| `components/zyon/ZyonSiteHeader.tsx` | Sticky header — wordmark, section links (sideways-scrolling row on phones), phone, Free estimate button |
| `components/zyon/ZyonHero.tsx` | Hero — client-first headline, estimate/call CTAs, "At a glance" spec card |
| `components/zyon/ZyonWordmark.tsx` | Text-only wordmark (no logo yet); always the full "Zyon Pro Services" |
| `components/zyon/ZyonServices.tsx` | Four service cards with icons and "what we cover" checklists, short-term-rental line, job-photo strip when photos exist |
| `components/zyon/ZyonServiceIcon.tsx` | Hand-drawn line icons for the four services (office, building, event, move-out) |
| `components/zyon/ZyonSchedules.tsx` | Schedule options (daily / few times a week / weekly / one time) and the details list (hours, supplies, pricing, paperwork, languages) |
| `components/zyon/ZyonWeekStrip.tsx` | Seven-day strip lit on cleaning days; "Once" stamp for one-time jobs |
| `components/zyon/HowItWorks.tsx` | Four steps from first call to cleaning starting (free on-site estimate is step 2) |
| `components/zyon/ZyonAbout.tsx` | About — crew photo or building drawing, company facts, the one mention of Jean, Brazusa capacity block |
| `components/zyon/ZyonBuildingIllustration.tsx` | SVG office block at night with a few lit windows; stands in for the crew photo |
| `components/zyon/ZyonServiceArea.tsx` | Orange accent band — Greater Boston, towns, "farther out? ask" |
| `components/zyon/ZyonFaq.tsx` | FAQ with native details/summary (server component) |
| `components/zyon/QuoteRequestForm.tsx` | Quote form (client) — posts to /api/quote as brazusa-cleaning, tagged ZYON PAGE LEAD; honeypot |
| `components/zyon/ZyonFooter.tsx` | Footer — tagline, section links, phone/email/area, copyright and Brazusa line |
| `components/zyon/StickyCallBar.tsx` | Mobile bottom bar (Call / Free estimate), hidden over the hero and the form |
| `components/zyon/ZyonCapabilitySheet.tsx` | The capability sheet itself: paper sheet on the blueprint on screen, one Letter page in print (print rules in zyon.css) |
| `components/zyon/helpers/build-zyon-lead-payload.ts` | Builds the /api/quote payload from the Zyon form; maps place type to the validator's spaceType |
| `components/zyon/helpers/build-zyon-lead-payload.test.ts` | Tests the payload passes the live validator, routing, tagging, trimming, honeypot |

---

## Lib

### Clients

| File | Purpose |
|---|---|
| `lib/clients/brazusa-cleaning.ts` | Brazusa Cleaning client config — reference implementation for the multi-client pattern |
| `lib/clients/index.ts` | Client registry — exports all client configs keyed by slug |

### Copy

| File | Purpose |
|---|---|
| `lib/copy/brazusa-cleaning/faq.ts` | FAQ questions and answers; each restates a claim already on the page; colocated test (no em dash, no client names or prices) |
| `lib/copy/brazusa-cleaning/page-seo.ts` | Title, canonical (/clean) and schema.org LocalBusiness data for the cleaning page at / and /clean; colocated test |
| `lib/copy/brazusa-cleaning/base.ts` | Shared/fallback copy for all segments — used when segment override not present |
| `lib/copy/brazusa-cleaning/index.ts` | Copy resolver — merges base copy with segment overrides, main entry point |
| `lib/copy/brazusa-cleaning/types.ts` | TypeScript types for all copy structures (HeroCopy, SegmentCopy, ServiceDefinition, etc.) |
| `lib/copy/brazusa-cleaning/segments/str.ts` | Copy overrides for short-term rental segment |
| `lib/copy/brazusa-cleaning/segments/property.ts` | Copy overrides for property management segment |
| `lib/copy/brazusa-cleaning/segments/offices.ts` | Copy overrides for offices segment |
| `lib/copy/brazusa-cleaning/segments/homes.ts` | Copy overrides for homes segment |
| `lib/copy/brazusa-cleaning/segments/other.ts` | Copy overrides for "other spaces" segment |
| `lib/copy/zyon-pro/content.ts` | All /zyon section copy and the contact details; header lists which record each claim comes from |
| `lib/copy/zyon-pro/content.test.ts` | Copy rules: no em dashes, Jean named only in About, no Thatch, contact details intact |
| `lib/copy/zyon-pro/faq.ts` | /zyon FAQ questions and answers |
| `lib/copy/zyon-pro/photos.ts` | Photo slots (crew, job strip); empty slots show graphics, never placeholders |
| `lib/copy/zyon-pro/capabilities.ts` | Capability statement copy (services, company data with state ID and NAICS 561720, insurance, contact); header lists sources and what is left out |
| `lib/copy/zyon-pro/structured-data.ts` | schema.org LocalBusiness JSON-LD for /zyon, built from the page copy; never an address, rating or price |
| `lib/copy/zyon-pro/structured-data.test.ts` | JSON-LD rules: canonical URL, same phone and email as the page, no address, every town and service, nothing beyond the record |
| `lib/copy/zyon-pro/capabilities.test.ts` | Sheet rules: no em dash, no home address, no client names, no registration not yet held, NAICS and state ID present, same contact as the page |

### Integrations

| File | Purpose |
|---|---|
| `lib/integrations/airtable.ts` | Airtable write helper — used by both API routes |
| `lib/integrations/airtable.test.ts` | Airtable integration tests |
| `lib/integrations/google-sheets.ts` | Google Sheets write helper — used by both API routes |
| `lib/integrations/google-sheets.test.ts` | Google Sheets integration tests |
| `lib/integrations/resend.ts` | Resend email send helper — used by both API routes |
| `lib/integrations/resend.test.ts` | Resend integration tests |

### Validators

| File | Purpose |
|---|---|
| `lib/validators/quote.ts` | Input validation for quote form submissions |
| `lib/validators/quote.test.ts` | Quote validator tests |
| `lib/validators/newsletter.ts` | Input validation for newsletter signups |
| `lib/validators/newsletter.test.ts` | Newsletter validator tests |

### Helpers & Types

| File | Purpose |
|---|---|
| `lib/helpers/logger.ts` | Provider-agnostic structured logger — survives moving off Vercel |
| `lib/helpers/logger.test.ts` | Logger tests |
| `lib/types.ts` | Shared TypeScript types — currently exports ValidationResult |

---

## Docs

### Core working docs (read at session start)

| File | Purpose |
|---|---|
| `docs/current-state.md` | Live project state — read by session-start agent every session |
| `docs/decisions.md` | Locked architectural and UX decisions — authoritative source of truth, not the session log |
| `docs/claude-reference.md` | Lower-frequency Claude guidance — naming conventions, copy standards, tool routing |
| `docs/backlog.md` | Feature backlog organized by priority tier |
| `docs/session-log.md` | Human-facing session diary — prompts, learnings, chronology. Not read by Claude. |
| `docs/file-index.md` | This file — full project file index with descriptions |

### Briefs

| File | Purpose |
|---|---|
| `docs/briefs/brand-rules.md` | Brazusa brand voice rules — phrases to avoid, tone guidelines |
| `docs/briefs/copy.txt` | Full site copy blueprint — source of truth for all on-page text |
| `docs/briefs/marketresearch.txt` | Raw market research notes |


### Copy working files

| File | Purpose |
|---|---|
| `docs/working/copy-decisions.md` | Historical copy decision log — mostly superseded by decisions.md, kept as record |


### Other docs

| File | Purpose |
|---|---|
| `docs/ai-case-study.md` | Case study on AI-assisted development process |
| `docs/zyon-landing-handover.md` | Handover for the /zyon page — what is built, decisions, what is open before it goes live |
| `docs/forVitor/README.md` | Intro doc for Vitor explaining the AI-assisted workflow |
| `docs/forVitor/ai-case-study.md` | Case study copy for Vitor outreach |
| `docs/forVitor/replicate-ai-setup.md` | Guide for replicating the Claude/Codex setup |

---

## AI Config Export (Codex mirror)

Point-in-time export of the Codex config. Not the authoritative source — live Codex config lives in `~/.codex/`. Kept here for reference and portability.

| File | Purpose |
|---|---|
| `docs/ai-config-export/INDEX.md` | Index of the exported Codex config files |
| `docs/ai-config-export/codex/config.toml` | Codex global config snapshot |
| `docs/ai-config-export/codex/meta/codex-usage-log.md` | Log of Codex sessions and usage notes |
| `docs/ai-config-export/codex/preferences/charles-codex.md` | Codex-specific behavioral preferences |
| `docs/ai-config-export/codex/preferences/charles-core.md` | Core preferences shared across tools |
| `docs/ai-config-export/codex/preferences/charles-llm-workflow.md` | Multi-model workflow preferences |
| `docs/ai-config-export/codex/preferences/charles-tech.md` | Tech stack and tooling preferences |
| `docs/ai-config-export/codex/skills/charles-clean-code/SKILL.md` | Clean code review skill definition |
| `docs/ai-config-export/codex/skills/charles-codex-optimizer/SKILL.md` | Codex prompt optimization skill |
| `docs/ai-config-export/codex/skills/charles-durable-update/SKILL.md` | Durable update workflow skill |
| `docs/ai-config-export/codex/skills/charles-llm-workflow/SKILL.md` | LLM workflow skill |
| `docs/ai-config-export/codex/skills/charles-session-start/SKILL.md` | Session start skill for Codex |
| `docs/ai-config-export/codex/skills/claudecoding-integration-safety/SKILL.md` | Integration safety skill for Codex |

---

## AI Tooling (Claude)

| File | Purpose |
|---|---|
| `.claude/agents/session-start.md` | Session-start agent — reads current-state, decisions, git log, returns brief |
| `.claude/agents/copy-review.md` | Copy-review agent — checks incoming copy for AI writing violations before implementation |
| `.claude/agents/integration-safety.md` | Integration-safety agent — documents current API/Airtable/Resend/Sheets payload before any change |

Personal skills (live at `~/.claude/skills/` on the developer's machine — global, not project-scoped, not tracked in this repo):

| Skill | Purpose |
|---|---|
| `prompt-engineering-advisor` | Structures any prompt written for handoff to another model — covers Claude Design, ChatGPT, Codex, Gemini, fresh session |
| `optimize-and-plan` | Task sequencer — orders multi-step implementation tasks, routes to Claude vs. Codex, surfaces write-surface conflicts |

---

## Public Assets

| Path | Purpose |
|---|---|
| `public/brand/logo.jpg` | Brazusa logo — white background, light surfaces only (dark version not yet available) |
| `public/images/hero.webp` | Hero section background image |
| `public/images/home.webp` | Homes segment image |
| `public/images/office.webp` | Offices segment image |
| `public/images/property.webp` | Property management segment image |
| `public/images/str.webp` | STR segment image |
| `public/images/team.webp` | Team/about section image |
| `public/favicons/` | Favicon variants — 16x16, 32x32, 96x96 |
