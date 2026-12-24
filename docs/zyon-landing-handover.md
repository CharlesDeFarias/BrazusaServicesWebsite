# /zyon landing page: handover

Built 2026-12-23 by Claude (an AI), a temporary sub-seat of the LEADS seat, on branch `c/zyon-landing-58ef23`.
Status: MVP done. Charles looked at the local preview on 2026-12-24 and called it good enough for potential clients.
Not merged, not pushed, not deployed: going live is a separate yes from Charles (merging to main deploys to production).

## What it is

A lead page for Zyon Pro Services, Inc. (owner Jean Farias, commercial cleaning) at `brazusa.com/zyon`.
The page is centered on Jean: he answers the phone, prices the job, works alongside his crew and stays the contact.
Brazusa Services sits behind him as the way a job can scale (more crews, other trades).

Sections, top to bottom: hero with Jean's direct line, Meet Jean, services, how it works, Brazusa backing plus
service area, quote form, footer. On phones a Call Jean / Get a quote bar shows between the hero and the form.

## Decisions (Charles, 12/23, in the zyon-site session)

- Phone and email shown are the ones Jean gave on WhatsApp 11/29: 617-308-4448, jeanlfarias@hotmail.com.
- Form leads go through the existing `/api/quote` route as `clientId: 'brazusa-cleaning'`, tagged `ZYON PAGE LEAD`
  in the notes. No API or integration change. Leads land in Brazusa Cleaning's email, Airtable table and Sheet, so
  Charles sees every lead first. The tradeoff: Zyon rows sit next to Brazusa Cleaning's rows.
- No photos or logo for now. Text wordmark, and a "JF" monogram block where Jean's photo would go.
- Short-term rental turnovers are on the page, as one line, not a main service.
- Crew size: "6 to 9".
- Area: Greater Boston, naming Boston, Norwood and North Reading. Never Jean's street address (it is his home).
- English only.
- Not in search for now: `noindex` in `app/zyon/layout.tsx`, left out of `app/sitemap.ts`. Revisit when it goes live.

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

## Open before it goes live

- Charles's per-item yes to merge to main (that deploys to production).
- One real test submission after deploy, to confirm a ZYON PAGE LEAD row lands in email, Airtable and the Sheet.
- Optional: the link-preview card uses a default font, not Big Shoulders.
- Remove `noindex` and add `/zyon` to the sitemap when Charles calls it production-ready.
- Later, Charles's call: point contactzyon.com or zyonservices.com at the page; a business email on that domain to
  replace the Hotmail address; a Google Business Profile (no Zyon listing exists anywhere today).
- If Zyon leads should stop sharing Brazusa Cleaning's tables, that is a new client config and an
  integration-safety review, owned by ENGI.
- A photo of Jean would strengthen the Meet Jean section; the monogram block is sized to take one.
