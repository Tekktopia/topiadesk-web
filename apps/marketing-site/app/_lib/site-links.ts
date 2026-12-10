// apps/marketing-site/app/_lib/site-links.ts
// Every public content page, grouped the way the header and footer show them.
// The sitemap reads from here too, so a page added here is listed everywhere.

export type SiteLink = { href: string; label: string; blurb: string };

export const FEATURE_LINKS = [
  {
    href: '/features/helpdesk-ticketing',
    label: 'Helpdesk and ticketing',
    blurb: 'Every request tracked from first message to resolution',
  },
  {
    href: '/features/whatsapp-inbox',
    label: 'WhatsApp and shared inbox',
    blurb: 'Email, WhatsApp, portal and voice in one place',
  },
  {
    href: '/features/crm',
    label: 'Customer records (CRM)',
    blurb: 'One profile with the full history of every customer',
  },
  {
    href: '/features/sla-management',
    label: 'SLA management',
    blurb: 'Response and resolution targets you can keep',
  },
  {
    href: '/features/it-asset-management',
    label: 'IT asset management',
    blurb: 'Devices, licences and vendors linked to tickets',
  },
  {
    href: '/features/automation-and-workflows',
    label: 'Automation and workflows',
    blurb: 'Routing, rules, macros and approvals',
  },
] as const satisfies readonly SiteLink[];

export const SOLUTION_LINKS = [
  {
    href: '/solutions/customer-support-software-nigeria',
    label: 'Customer support in Nigeria',
    blurb: 'Built for WhatsApp-first customers and local teams',
  },
  {
    href: '/solutions/insurance',
    label: 'Insurance',
    blurb: 'Policies, claims and service in one workspace',
  },
  {
    href: '/solutions/banks-and-fintech',
    label: 'Banks and fintech',
    blurb: 'Complaints, SLAs and audit trails for regulated teams',
  },
] as const satisfies readonly SiteLink[];

export const COMPARE_LINKS = [
  {
    href: '/compare/zendesk-alternative',
    label: 'Zendesk alternative',
    blurb: 'What African teams should weigh up',
  },
  {
    href: '/compare/freshdesk-alternative',
    label: 'Freshdesk alternative',
    blurb: 'Questions to ask before you switch',
  },
] as const satisfies readonly SiteLink[];

export const PRICING_LINK: SiteLink = {
  href: '/pricing',
  label: 'Plans and pricing',
  blurb: 'Free 14-day trial, then a quote in naira',
};

export const ALL_CONTENT_LINKS: readonly SiteLink[] = [
  ...FEATURE_LINKS,
  ...SOLUTION_LINKS,
  ...COMPARE_LINKS,
  PRICING_LINK,
];
