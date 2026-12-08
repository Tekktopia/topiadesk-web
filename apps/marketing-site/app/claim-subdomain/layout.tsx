// apps/marketing-site/app/claim-subdomain/layout.tsx
// Part of the signup flow, not a page people search for, so keep it out of search results.
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Claim your workspace address',
  alternates: { canonical: '/claim-subdomain' },
  robots: { index: false, follow: true },
};

export default function ClaimSubdomainLayout({ children }: { children: ReactNode }) {
  return children;
}
