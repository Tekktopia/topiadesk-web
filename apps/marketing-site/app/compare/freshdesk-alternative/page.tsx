// apps/marketing-site/app/compare/freshdesk-alternative/page.tsx
// Deliberately makes no claims about the competitor's prices, features or
// limits: they change, and we only describe TopiaDesk and what to ask.

import Link from 'next/link';
import { Boxes, Clock3, FileSearch, Handshake, MessageCircle, Wallet } from 'lucide-react';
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

const PATH = '/compare/freshdesk-alternative';

export const metadata = pageMetadata({
  title: 'A Freshdesk Alternative for African Teams',
  description:
    'Considering a Freshdesk alternative in Nigeria or Africa? Learn what TopiaDesk offers African support teams and the questions to ask before you choose or switch helpdesk.',
  path: PATH,
  keywords: ['Freshdesk alternative', 'Freshdesk alternative Nigeria', 'helpdesk alternative Africa'],
});

const CRUMBS: Crumb[] = [{ name: 'Freshdesk alternative', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Why consider TopiaDesk as a Freshdesk alternative?',
    answer:
      'TopiaDesk is built in Lagos for African teams, with a WhatsApp-first shared inbox, pricing in naira, in-country data residency and support in your time zone. It also brings helpdesk, CRM and IT asset management into one workspace.',
  },
  {
    question: 'How long does a switch take?',
    answer:
      'It depends on your volume and how many channels and rules you have. Many teams start with one channel during the free trial and move the rest in stages, with our team guiding the migration.',
  },
  {
    question: 'Will our agents need a lot of training?',
    answer:
      'Agents who have used any modern helpdesk usually find TopiaDesk familiar within a day: a queue, a shared inbox, tickets with replies and notes, and macros for common answers.',
  },
  {
    question: 'Is TopiaDesk affiliated with Freshdesk?',
    answer:
      'No. Freshdesk is a trademark of its owner. TopiaDesk is an independent product made by Tekktopia Limited in Lagos.',
  },
];

export default function FreshdeskAlternativePage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Compare"
        title="A Freshdesk alternative made for African support teams"
        lede="Choosing a helpdesk is a long-term decision. TopiaDesk gives teams in Nigeria and across Africa WhatsApp-first support, CRM and SLAs in one workspace, priced in naira and supported from Lagos."
      />

      <ProseSection heading="Start with your customers, not the brand name">
        <p>
          Freshdesk is a well-known helpdesk, and it is natural for it to appear on a shortlist. The
          most useful way to compare any two products, though, is to start from your own situation:
          how your customers contact you, how your team is organised, what you can afford and what
          your regulators expect.
        </p>
        <p>
          For many organisations in Nigeria and across Africa, the answers look similar. Customers
          reach out on WhatsApp first. Teams are spread across branches. Budgets are set in naira.
          Compliance teams ask where data is stored. And when something goes wrong, managers want to
          speak to someone who understands the local context.
        </p>
        <p>
          We do not describe other vendors&apos; pricing, plans or features on this page, because they
          change and you should confirm them with the supplier directly. What follows is what
          TopiaDesk offers, and a set of questions to help you compare fairly.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="What TopiaDesk offers"
        heading="Reasons teams shortlist TopiaDesk"
        items={[
          {
            icon: MessageCircle,
            title: 'WhatsApp-first inbox',
            body: 'WhatsApp, email, customer portal and voice in one shared inbox, with each conversation tied to a ticket and a customer.',
          },
          {
            icon: Wallet,
            title: 'Naira budgeting',
            body: 'A price agreed in naira, with no surprises when the exchange rate moves.',
          },
          {
            icon: Boxes,
            title: 'Helpdesk, CRM and assets together',
            body: 'Tickets, customer records, campaigns and IT asset management share one workspace and one set of reports.',
          },
          {
            icon: Clock3,
            title: 'Local SLAs',
            body: 'SLA clocks that follow your business hours, time zone and public holidays, with overrides for key accounts.',
          },
          {
            icon: FileSearch,
            title: 'Audit-ready',
            body: 'Role-based access enforced at the database and a tamper-evident audit trail for regulated industries.',
          },
          {
            icon: Handshake,
            title: 'A partner close to home',
            body: 'Guided onboarding and migration from the team in Lagos that builds TopiaDesk.',
          },
        ]}
      />

      <ProseSection heading="Think about the whole support operation">
        <p>
          A helpdesk rarely stands alone. Most support teams also need somewhere to keep customer
          records, a way to send updates and campaigns, and, if IT sits nearby, a register of
          equipment. When these live in separate tools, agents switch screens, data falls out of step
          and managers struggle to see the full picture.
        </p>
        <p>
          TopiaDesk combines them. The <Link href="/features/helpdesk-ticketing">helpdesk</Link>, the{' '}
          <Link href="/features/whatsapp-inbox">shared inbox</Link>, the{' '}
          <Link href="/features/crm">CRM</Link> and{' '}
          <Link href="/features/it-asset-management">IT asset management</Link> share one customer
          record, one set of roles and one set of reports. <Link href="/features/automation-and-workflows">Automation
          rules</Link> work across all of them. When you compare products, it is worth counting how
          many separate tools and subscriptions each option really involves.
        </p>
      </ProseSection>

      <ChecklistSection
        muted
        heading="A checklist for comparing helpdesks fairly"
        intro="Ask every vendor the same questions, including us, and test the answers during a trial with real customer conversations."
        items={[
          'Can several agents answer our WhatsApp business number from their own desks, and how is that priced?',
          'Is the price quoted in naira, and is it fixed for the contract term?',
          'Which of the features we need are included, and which are add-ons or higher plans?',
          'Where is our data hosted, and what support is there for consent records and data subject requests?',
          'Can SLA targets differ by ticket type, priority and customer, and do they respect our working hours?',
          'How are approvals, audit logs and access controls handled for regulated work?',
          'What does migration involve, who does the work, and can we move in stages?',
        ]}
      />

      <ProseSection heading="Trying TopiaDesk without risk">
        <p>
          The simplest way to compare is to use both. <Link href="/signup">Start a free 14-day
          trial</Link> with no credit card, connect one channel and let a small group of agents work
          real tickets. You will quickly see how the shared inbox, SLAs and customer records feel in
          daily use.
        </p>
        <p>
          If you decide to move, we will help you plan it: recreating categories and rules, importing
          customers and history from CSV with duplicate checks, and switching channels over one at a
          time. Prefer a conversation first? <Link href="/contact">Book a demo</Link> and bring your
          checklist. You might also find our <Link href="/compare/zendesk-alternative">Zendesk
          alternative</Link> page and our guide to{' '}
          <Link href="/solutions/customer-support-software-nigeria">customer support software in
          Nigeria</Link> useful.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          SOLUTION_LINKS[0],
          ...COMPARE_LINKS.filter((link) => link.href !== PATH),
          FEATURE_LINKS[1],
          FEATURE_LINKS[2],
          { href: '/pricing', label: 'Plans and pricing', blurb: 'Free 14-day trial, then a quote in naira' },
        ]}
      />

      <CtaBand
        heading="See how TopiaDesk handles your real tickets"
        body="Start a free trial with one team or channel, or book a demo and we will compare it against your current set-up with you."
      />
    </ContentPage>
  );
}
