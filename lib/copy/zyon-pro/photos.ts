// Real Zyon job photos, when Charles sends them (12/27: photos coming).
// To add one: put the file in public/zyon/ and fill in its slot below.
// Never a photo that shows a client's name, sign, address or face without consent.
// An empty slot shows a designed graphic instead, never a "photo coming soon" box.

export type ZyonPhoto = { src: string; alt: string }

export const zyonPhotos: {
  /** Crew at work. Shown in the About section; falls back to the building drawing. */
  crew: ZyonPhoto | null
  /** Up to three job photos, shown as a strip under the services. Hidden while empty. */
  jobs: ZyonPhoto[]
} = {
  crew: null,
  jobs: [],
}
