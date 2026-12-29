# /zyon landing page: handover

Built 2026-12-23 by Claude (an AI), a temporary sub-seat of the LEADS seat, on branch `c/zyon-landing-58ef23`.
Status: LIVE at https://www.brazusa.com/zyon since 2026-12-24 (first version, main fd69fc4), on Charles's yes to merge,
index and point both Zyon domains at it. Indexed, canonical URL set, in the sitemap. The company-first redesign replaced
it on 2026-12-28 (main f86eeb4), on his "Push it live".

## What it is

A lead page for Zyon Pro Services, Inc. (owner Jean Farias, commercial cleaning) at `brazusa.com/zyon`.
Since 12/28 the page is company first: Jean is named once, in About, as the owner who quotes every job and stays the
contact. Brazusa Services sits behind Zyon as the way a job can scale (more crews, other trades).

Sections, top to bottom: sticky header with section links, phone and Free estimate; hero with an "At a glance" card;
services with "What we cover" lists; schedules and details; how it works; about; service area; FAQ; quote form;
footer. On phones a Call / Free estimate bar shows between the hero and the form.

## Decisions (Charles, 12/23, in the zyon-site session)

- Phone and email shown are the ones Jean gave on WhatsApp 11/29: 617-308-4448, jeanlfarias@hotmail.com.
- Form leads go through the existing `/api/quote` route as `clientId: 'brazusa-cleaning'`, tagged `ZYON PAGE LEAD`
  in the notes. No API or integration change. Leads land in Brazusa Cleaning's email, Airtable table and Sheet, so
  Charles sees every lead first. The tradeoff: Zyon rows sit next to Brazusa Cleaning's rows.
- No photos or logo for now. Text wordmark, and a "JF" monogram block where Jean's photo would go.
- Short-term rental turnovers are on the page, as one line, not a main service.
- Crew size: "6 to 9".
- Area: Greater Boston, naming Boston, Norwood and North Reading. Never Jean's street address (it is his home).
- English only (changed 12/27: crew languages English, Portuguese and Spanish are listed; the page is in English).
- 12/23: hidden from search during the build. 12/24 (go-live yes): indexed, canonical `https://www.brazusa.com/zyon`, in the sitemap.
- 12/24: contactzyon.com and zyonservices.com (bare and www) send visitors to the page: a host-based 307 in
  `next.config.ts` (temporary, since a Zyon domain may host the page itself later).

## Facts used (nothing else is claimed)

MA corporation since 2021 (state record); liability and workers' comp (Jean, 11/29); crew and night shifts (Jean,
11/29; crew size per Charles); any job size, bigger jobs get a better rate (Jean, 11/29); certificate of insurance and
W-9 on request (Charles, 12/23: assume yes). No reviews, client names, years of experience or certifications exist
on the record, so none are on the page.

## Files

See `docs/file-index.md` (App, Components "Zyon Pro Services page", Copy). Copy lives in
`lib/copy/zyon-pro/content.ts`; design tokens are the `zy-` block in `app/globals.css`.

## Verified locally (2026-12-24)

105/105 tests, tsc and eslint clean; desktop and 375px mobile preview with no overflow or console
errors; link-preview card returns a PNG; robots meta is noindex. The form was never submitted (it would write live data).

Live check 12/24: page 200 with canonical, sitemap lists /zyon, link-preview card 200 image/png.

## Domains (connected 2026-12-25, Charles signed in, Claude clicked)

- Vercel project `brazusa-services-website` > Domains: `www.contactzyon.com` and `www.zyonservices.com` on Production;
  `contactzyon.com` and `zyonservices.com` 308 to their www (Vercel's default). The app's host rule then 307s to
  https://www.brazusa.com/zyon.
- Namecheap Advanced DNS, both domains: A `@` 216.198.79.1 and CNAME `www` 0c6ddf29155464f8.vercel-dns-017.com.
  (the values Vercel showed). Parking CNAME and URL redirect records removed. Namecheap's email-forwarding SPF TXT
  record left as it was.
- Checked 12/25: https and http on all four hostnames end at https://www.brazusa.com/zyon with 200.

## Redesign (built 2026-12-27, LIVE 2026-12-28)

Built as 1f049cf, rebased onto main adae15c as c961624 and f86eeb4, pushed on Charles's "Push it live" 12/28. The
12/23 decisions above still hold except where this section changes them (company first, three languages).

- Why (his words 12/27): the page looked bland, was hard to navigate, gave a buyer little useful information and talked
  about Jean too much. No Google Business Profile for now.
- His answers 12/27: company first, Jean named once; crew speaks English, Portuguese and Spanish; Zyon can bring its
  own supplies but that is not the default; daily, weekly or one-time, including move-out and post-construction; free
  on-site estimate; he will get photos; keep the look but make it richer.
- What changed: sticky header with section links; "At a glance" card in the hero; four services with "What we cover"
  checklists (move-out and post-construction added); Schedules section with week strips and details (hours, supplies,
  pricing, paperwork); About with the only mention of Jean; orange service-area band; 8-question FAQ; "Send a text" link.
  A copy test fails if Jean is named anywhere but About, or if an em dash appears.
- Removed: `components/zyon/MeetJean.tsx` and `components/zyon/BrazusaBackingAndServiceArea.tsx` (folded into
  `ZyonAbout.tsx`; both stay in git history).
- Form: "Move-out or post-construction" added; it files as the existing `other` space type, so the payload, API route,
  Airtable and Sheet columns are unchanged.
- Photos: put files in `public/zyon/` and fill `lib/copy/zyon-pro/photos.ts` (`crew` and `jobs`). Empty slots show a
  drawing of a building at night, never a placeholder box.
- To check with Jean before or soon after go-live: the "What we cover" lists in `lib/copy/zyon-pro/content.ts` are
  standard scope Claude wrote, not his words. Cut anything he does not do.
- Verified on the branch: 112/112 tests, tsc and eslint clean, design review fixes in, desktop and 375px previews with
  no overflow; production build checked 2026-12-28 (see the session log).
- Before the push, after the rebase: 123/123 tests, tsc clean, production build passes. Live check 12/28: page 200,
  canonical intact, link-preview card 200 image/png, contactzyon.com lands on the page, new header and hero render.

## Design v2: warm and old school (built 2026-12-28, LIVE 2026-12-28 on Charles's yes after a second look at the real v2)

His words 12/28: "too techy/futuristic/ai-looking/impersonal ... professional and modern, but should feel more personal
and hands on and a little more old school to reflect Jean himself." Held for his read; it sits on top of copy pass 2 and the
capability sheet, which ship separately on his click.

- **Read it as a family trade shop, not a night-shift console.** The reference points are a painted van door, a printed
  invoice, a union-hall notice: things a man who works the job himself would hand you.
- **Color.** Cream paper base (#F6F0E4), deep shop green for text and the dark sections (#1F3A2E), one brick accent
  (#A63D22) for buttons and marks. It replaces near-black, chalk and safety orange, which read as tech. Green and brick are
  old-school trade colors and stay clear of Brazusa's navy and gold. The `zy-` tokens were remapped by role (ink = page
  base, chalk = text), so no component class changed. Their names now describe roles, not hues; a rename is a follow-up.
- **Type.** Zilla Slab (sturdy slab serif, sentence case) for headings. Libre Franklin (a revival of Franklin Gothic, the
  American workhorse of newspapers and invoices) for text. They replace Big Shoulders in all caps plus Instrument Sans.
  The files are in `app/fonts` (downloaded 12/28 on his yes), because a build must not fetch fonts.
- **Texture and motifs.** The blueprint grid became faint laid-paper lines, the hazard tape became a letterhead rule (a
  heavy and a thin brick line), and the lamp glows are gone.
- **Rhythm.** The page alternates paper and green sections, like the pages of a ledger. Small tracked capitals stay for
  labels, the way a letterhead uses them.
- **Hero.** A brick rule before the eyebrow, a sentence-case slab headline, rounded buttons, and the "At a glance" card set
  like a business card left on a desk (brick top edge, a slight tilt on wide screens).
- **Imagery direction (for when photos come).** Real people at real work, in daylight or warm interior light: Jean and
  the crew with equipment, a finished lobby, a hallway mid-clean. No stock, no staged smiles, no blue-tinted night
  shots. Shot on a phone is fine. The building drawing in About is now a daytime building and stays until a crew photo
  replaces it.
- The capability sheet follows suit: a green header band, paper body and brick labels. It still fits one Letter page.
- Not changed: copy, layout structure and every section's content. The design and the words can each be judged on
  their own.
- Preview gotcha (12/28): after switching branches the dev server kept serving v1's colors with v2's fonts until it was
  restarted. If the page looks half-changed, restart `npm run dev` before judging it.

## Lessons from the Brazusa Cleaning site (2026-12-28, Charles picked all four; LIVE with v2)

Compared `/` and `/condos` with /zyon. Taken over:
- schema.org `LocalBusiness` data (`lib/copy/zyon-pro/structured-data.ts`), built from the page copy: name, phone, email,
  towns, services, founding date, languages. No address (Jean's home), no ratings or prices. Google's local rich result
  wants an address, so expect a warning in its Rich Results Test; that is accepted for a service-area business.
- "What sets the price" list under The details: size, how often, when, how much cleaning, whose supplies. No numbers.
- Thank-you says "The owner will get back to you": a real person, but not Jean by name (company first, 12/27) and no
  reply-time promise until Jean confirms one.
- Towns: Boston, Norwood, North Reading plus Dedham, Westwood, Canton, Walpole, Needham, Quincy.
Not taken (needs Jean): Google rating and reviews, named case studies with prices, a trial month or no-contract offer,
a same-day reply promise, real photos. Brazusa's own gaps seen on the way (no FAQ, no text link, `/` and `/clean`
duplicate with a generic title, quote drawer without a spam trap or dialog roles, no structured data) belong to the
Brazusa site, not this page.

## Open

- Test lead sent 12/25 on Charles's yes (name "TEST LEAD - Claude (delete me)", test@example.com, town "Test"):
  /api/quote answered 200, which the route only returns once Resend, Airtable and Sheets all succeeded. Charles to
  eyeball the email and delete the test row from the Airtable table and the Sheet (Claude's connectors cannot reach them).
- Optional: the link-preview card uses a default font, not Big Shoulders.
- Later, Charles's call: a business email on a Zyon domain to replace the Hotmail address; a Google Business Profile
  (no Zyon listing exists anywhere today).
- If Zyon leads should stop sharing Brazusa Cleaning's tables, that is a new client config and an
  integration-safety review, owned by ENGI.
- Photos: crew and job photos go in `public/zyon/` and `lib/copy/zyon-pro/photos.ts` (Charles is getting them, 12/27).
- Jean to confirm the "What we cover" lists.
- Copy pass 2 (2026-12-28, on his "much better copy" goal): LIVE since 2026-12-28 (main 6d9ed2d), on his "Push both live". New hero headline
  "Cleaned after hours. Ready by morning.", buyer-specific service lines, sharper schedule and step lines, two FAQs
  (who to call if something is missed; big contracts). Only `lib/copy/zyon-pro/content.ts` and `faq.ts` changed.
- Capability sheet (2026-12-28, BUTLER day round): `/zyon/capabilities`, a one-page statement for City Wide, KBS, Lessen and
  bids, printable to PDF from the browser (fits one Letter page). Noindex, not linked from /zyon, not in the sitemap.
  LIVE since 2026-12-28 (main 3be9408): https://www.brazusa.com/zyon/capabilities
  To check before use: the Brazusa "Room to grow" line (network-first clause not agreed with Jean) and the web address shown
  (www.zyonservices.com, which redirects to /zyon today).
