// apps/marketing-site/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from './_lib/seo';
import { ALL_CONTENT_LINKS } from './_lib/site-links';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...ALL_CONTENT_LINKS.map((link) => ({
      url: `${SITE_URL}${link.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: link.href.startsWith('/solutions/customer-support') ? 0.9 : 0.8,
    })),
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/signup`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
