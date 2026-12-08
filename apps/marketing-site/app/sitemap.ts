// apps/marketing-site/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from './_lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/signup`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
