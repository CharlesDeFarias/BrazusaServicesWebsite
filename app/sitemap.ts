import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.brazusa.com'
  return [
    // / is left out while it serves the cleaning page: its canonical is /clean
    // (lib/copy/brazusa-cleaning/page-seo.ts). It returns as the hub's address.
    { url: `${base}/clean`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/condos`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/zyon`, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
