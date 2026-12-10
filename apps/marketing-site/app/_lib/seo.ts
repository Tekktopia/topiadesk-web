// apps/marketing-site/app/_lib/seo.ts
// One place for the public site's address, description and structured data.

import type { Metadata } from 'next';

export const SITE_URL = 'https://www.topiadesk.com';

export const SITE_NAME = 'TopiaDesk';

export const SITE_DESCRIPTION =
  'Customer support and CRM software for African businesses: helpdesk, WhatsApp inbox, customer records, SLA monitoring and IT assets. Free 14-day trial.';

export const KEYWORDS = [
  'customer support software',
  'helpdesk software',
  'CRM software',
  'CRM software Nigeria',
  'customer support software Nigeria',
  'helpdesk software Africa',
  'WhatsApp customer support',
  'ticketing system',
  'SLA monitoring',
  'IT asset management',
  'insurance CRM',
  'TopiaDesk',
  'Topiadesk CRM',
];

/** Structured data: what TopiaDesk is and who makes it. */
export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: SITE_NAME,
      alternateName: 'Topiadesk CRM',
      url: SITE_URL,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Customer support and CRM',
      operatingSystem: 'Web',
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}/og-image.jpg`,
      featureList: [
        'Shared inbox for email, WhatsApp, portal and voice',
        'Customer records and history (CRM)',
        'Ticket routing and automations',
        'SLA monitoring',
        'IT asset management',
        'Multi-tenant workspaces with role-based access',
        'Reports',
      ],
      publisher: { '@id': 'https://www.tekktopia.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.tekktopia.com/#organization',
      name: 'Tekktopia Limited',
      url: 'https://www.tekktopia.com',
      logo: 'https://www.tekktopia.com/logo.png',
      sameAs: [
        'https://www.linkedin.com/company/tekktopia/',
        'https://x.com/tekktopialtd/',
        'https://www.instagram.com/tekktopia/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': 'https://www.tekktopia.com/#organization' },
    },
  ],
};

/** Safe JSON-LD string (escapes "<"). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Metadata for a content page. Child metadata replaces the parent's
 * openGraph/twitter objects wholesale, so they are rebuilt in full here.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    keywords: keywords ? [...keywords, ...KEYWORDS] : KEYWORDS,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TopiaDesk customer support and CRM' }],
      type: 'website',
      locale: 'en_GB',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/og-image.jpg'],
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path === '/' ? SITE_URL : `${SITE_URL}${crumb.path}`,
    })),
  };
}

export type Faq = { question: string; answer: string };

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
