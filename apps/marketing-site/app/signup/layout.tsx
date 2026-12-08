// apps/marketing-site/app/signup/layout.tsx
// The signup page is a client component, so its metadata lives here.
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Start your free trial',
  description:
    'Start a free 14-day TopiaDesk trial: customer support and CRM for your team, with no credit card required. Set up your workspace in minutes.',
  alternates: { canonical: '/signup' },
};

export default function SignupLayout({ children }: { children: ReactNode }) {
  return children;
}
