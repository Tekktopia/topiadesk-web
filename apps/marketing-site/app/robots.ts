// apps/marketing-site/app/robots.ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from './_lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/claim-subdomain'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
