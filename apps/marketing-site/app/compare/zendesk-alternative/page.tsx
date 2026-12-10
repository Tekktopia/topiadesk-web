// apps/marketing-site/app/compare/zendesk-alternative/page.tsx
// Deliberately makes no claims about the competitor's prices, features or
// limits: they change, and we only describe TopiaDesk and what to ask.

import Link from 'next/link';
import { Banknote, Layers, MapPin, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import {
  CardGrid,
  ChecklistSection,
  ContentPage,
  CtaBand,
  FaqSection,
  PageHero,
  ProseSection,
  RelatedLinks,
} from '../../_components/content-page';
import { pageMetadata, type Crumb, type Faq } from '../../_lib/seo';
import { COMPARE_LINKS, FEATURE_LINKS, SOLUTION_LINKS } from '../../_lib/site-links';

const PATH = '/compare/zendesk-alternative';

export const metadata = pageMetadata({
  title: 'A Zendesk Alternative for African Teams',
  description:
    'Looking for a Zendesk alternative in Nigeria or Africa? See what TopiaDesk offers African support teams, from WhatsApp and naira pricing to local support, and the questions to ask any helpdesk.',
  path: PATH,
  keywords: ['Zendesk alternative', 'Zendesk alternative Nigeria', 'Zendesk alternative Africa'],
});

const CRUMBS: Crumb[] = [{ name: 'Zendesk alternative', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Is TopiaDesk a good Zendesk alternative for Nigerian businesses?',
    answer:
      'TopiaDesk is designed for African teams: WhatsApp-first support, pricing in naira, in-country data residency and a support team in Lagos. Whether it is the right alternative for you depends on your needs, so we recommend a free trial on real work and a side-by-side check against the questions on this page.',
  },
  {
    question: 'Can we move our tickets and customers across?',
    answer:
      'Yes. Tickets, contacts and companies can be imported from CSV, and our team offers a guided, step-by-step migration with checks at each stage before go-live.',
  },
  {
    question: 'Can we run both tools side by side while we decide?',
    answer:
      'Yes. Many teams start a TopiaDesk trial with one channel or one team while their existing helpdesk keeps running, then decide based on real results.',
  },
  {
    question: 'Is TopiaDesk affiliated with Zendesk?',
    answer:
      'No. Zendesk is a trademark of its owner. TopiaDesk is an independent product made by Tekktopia Limited in Lagos.',
  },
];

export default function ZendeskAlternativePage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Compare"
        title="A Zendesk alternative built for African teams"
        lede="If you are reviewing your helpdesk, TopiaDesk is worth a look: customer support and CRM made in Lagos, with WhatsApp at its core, pricing in naira and a team in your time zone."
      />

      <ProseSection heading="Why African teams review their helpdesk">
        <p>
          Zendesk is one of the best-known names in customer service software, and many teams start
          their search there. Choosing well, though, means looking at how any tool fits your own
          customers, your budget and the way your team works, rather than which name is most familiar.
        </p>
        <p>
          The reasons teams in Nigeria and across Africa tell us they are reviewing their helpdesk are
          usually practical. Their customers have moved to WhatsApp. Their finance team wants to budget
          in naira. Their compliance team wants to know where customer data is stored. Their managers
          want help from people who understand the local market and are awake when problems happen.
        </p>
        <p>
          This page does not try to describe any other product&apos;s prices or features. Those change
          often, and you should check them directly with each supplier. Instead, it sets out what
          TopiaDesk offers and the questions we suggest asking every vendor, including us.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="What TopiaDesk offers"
        heading="Strengths African support teams care about"
        items={[
          {
            icon: MessageCircle,
            title: 'WhatsApp at the centre',
            body: 'A shared inbox where WhatsApp sits beside email, portal and voice, connected through the official WhatsApp Business Cloud API.',
          },
          {
            icon: Banknote,
            title: 'Priced in naira',
            body: 'A price agreed in naira that does not move with the exchange rate, so budgeting is straightforward.',
          },
          {
            icon: MapPin,
            title: 'In-country data residency',
            body: 'Data residency aligned with the Nigeria Data Protection Act, plus consent records and data subject request handling.',
          },
          {
            icon: Users,
            title: 'Help from Lagos',
            body: 'Onboarding, migration and support from the team that builds the product, in your working hours.',
          },
          {
            icon: Layers,
            title: 'Support, CRM and IT in one',
            body: 'Ticketing, customer records, campaigns, SLAs and IT asset management in a single workspace.',
          },
          {
            icon: ShieldCheck,
            title: 'Controls for regulated teams',
            body: 'Database-level access control, approvals and a tamper-evident audit trail for banks, fintechs and insurers.',
          },
        ]}
      />

      <ChecklistSection
        heading="Questions to ask any helpdesk vendor"
        intro="Use these questions with every supplier on your shortlist. Write the answers down and compare them side by side, together with the results of a trial."
        items={[
          'How does WhatsApp work for a team of agents, and is it included or a separate purchase?',
          'What currency will we be billed in, and what happens to our price if the exchange rate moves?',
          'Where is our customer data stored, and how do you support our duties under the Nigeria Data Protection Act?',
          'Do SLA targets follow our business hours, time zone and Nigerian public holidays?',
          'Which features we need are in the plan we are being quoted, and which cost extra?',
          'Who helps us migrate, how long does it usually take, and can we do it in stages?',
          'When we need help, who do we speak to, and in which time zone are they working?',
          'Can we export all of our data if we ever decide to leave?',
        ]}
      />

      <ProseSection muted heading="What switching to TopiaDesk looks like">
        <p>
          Moving helpdesk is less disruptive than most teams expect, as long as it is planned. A
          typical move to TopiaDesk follows a few simple steps.
        </p>
        <ul>
          <li>
            <strong>Start a trial with one team or channel.</strong> Connect a support email address or
            WhatsApp number and work real tickets for a week or two.
          </li>
          <li>
            <strong>Set up your structure.</strong> Recreate your categories, priorities,{' '}
            <Link href="/features/sla-management">SLA policies</Link> and{' '}
            <Link href="/features/automation-and-workflows">routing rules</Link>, improving them as you
            go.
          </li>
          <li>
            <strong>Bring your data across.</strong> Import contacts, companies and ticket history from
            CSV, with duplicate checks and validation at each stage.
          </li>
          <li>
            <strong>Switch channels over.</strong> Point the remaining email addresses and numbers at
            TopiaDesk once your team is comfortable.
          </li>
        </ul>
        <p>
          Our team in Lagos can guide you through each step. <Link href="/contact">Book a demo</Link>{' '}
          and we will look at your current set-up together.
        </p>
      </ProseSection>

      <ProseSection heading="Who TopiaDesk suits best">
        <p>
          TopiaDesk is a strong fit for organisations in Nigeria and across Africa whose customers
          prefer WhatsApp, who want customer support and CRM in one place, and who value a supplier
          close to home. It is used for customer service, complaints handling, internal IT support and
          account management. Sector pages cover{' '}
          <Link href="/solutions/banks-and-fintech">banks and fintech</Link> and{' '}
          <Link href="/solutions/insurance">insurance</Link> in more detail.
        </p>
        <p>
          If you rely on a very specific integration or workflow, tell us early. We would rather be
          honest about fit during a demo than have you discover a gap after you have switched. You can
          also read our <Link href="/compare/freshdesk-alternative">Freshdesk alternative</Link> page
          and the guide to <Link href="/solutions/customer-support-software-nigeria">customer support
          software in Nigeria</Link>.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          SOLUTION_LINKS[0],
          ...COMPARE_LINKS.filter((link) => link.href !== PATH),
          FEATURE_LINKS[0],
          FEATURE_LINKS[1],
          { href: '/pricing', label: 'Plans and pricing', blurb: 'Free 14-day trial, then a quote in naira' },
        ]}
      />

      <CtaBand
        heading="Try TopiaDesk on your real work"
        body="Run a free 14-day trial alongside your current helpdesk, or book a demo and we will help you compare like for like."
      />
    </ContentPage>
  );
}
