import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { servicePages } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, changeFrequency: 'monthly', priority: 1 },
    ...servicePages.map((p) => ({ url: `${SITE.url}/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE.url}/privacy-policy`, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
