// apps/marketing-site/app/pricing/page.tsx
// No published price list exists yet, so this page offers the free trial and
// a quote. Do not add prices here until the owner has agreed them.

import Link from 'next/link';
import { Banknote, CalendarCheck, CreditCard, MessagesSquare } from 'lucide-react';
import {
  CardGrid,
  ChecklistSection,
  ContentPage,
  CtaBand,
  FaqSection,
  PageHero,
  ProseSection,
  RelatedLinks,
} from '../_components/content-page';
import { pageMetadata, type Crumb, type Faq } from '../_lib/seo';
import { FEATURE_LINKS, SOLUTION_LINKS } from '../_lib/site-links';

const PATH = '/pricing';

export const metadata = pageMetadata({
  title: 'Plans and Pricing',
  description:
    'Start TopiaDesk with a free 14-day trial, no credit card required. After that, talk to us for a quote in naira based on your team, channels and modules.',
  path: PATH,
  keywords: ['helpdesk pricing Nigeria', 'CRM pricing Nigeria', 'customer support software price'],
});

const CRUMBS: Crumb[] = [{ name: 'Plans and pricing', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'How much does TopiaDesk cost?',
    answer:
      'We quote each customer based on the size of the team, the channels and modules you need and any migration or hosting requirements. Start with the free trial, then talk to us and we will send a clear quote in naira.',
  },
  {
    question: 'Do I need a credit card for the free trial?',
    answer: 'No. The 14-day trial does not need a credit card, and nothing is charged when it ends.',
  },
  {
    question: 'Can we pay in naira?',
    answer:
      'Yes. TopiaDesk is priced in naira, so your costs do not change with the exchange rate during your agreement.',
  },
  {
    question: 'What happens when the trial ends?',
    answer:
      'Talk to us before the trial ends and we will agree a plan so your team can carry on without interruption. If you decide TopiaDesk is not for you, there is nothing to cancel and nothing to pay.',
  },
  {
    question: 'Do you offer help with migration?',
    answer:
      'Yes. Guided, step-by-step migration from spreadsheets or another tool can be included in your quote. Tell us what you are moving from when you get in touch.',
  },
];

export default function PricingPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Pricing"
        title="Plans and pricing"
        lede="Try everything free for 14 days with no credit card. When you are ready, we will send a clear quote in naira that fits the size and shape of your team."
      />

      <CardGrid
        muted
        eyebrow="How it works"
        heading="Simple to start, clear to budget"
        items={[
          {
            icon: CalendarCheck,
            title: 'Free 14-day trial',
            body: 'Create a workspace, invite colleagues and work real tickets for 14 days before you commit to anything.',
          },
          {
            icon: CreditCard,
            title: 'No credit card',
            body: 'Sign up with your work email. There is nothing to cancel if you decide not to continue.',
          },
          {
            icon: MessagesSquare,
            title: 'A quote that fits',
            body: 'Tell us about your team, channels and the modules you need, and we will recommend the right set-up.',
          },
          {
            icon: Banknote,
            title: 'Priced in naira',
            body: 'Your price is agreed in naira, so it does not move with the exchange rate.',
          },
        ]}
      />

      <ProseSection heading="Why we quote rather than publish a price list">
        <p>
          TopiaDesk is used by very different organisations. A growing online shop with a handful of
          agents answering WhatsApp needs something quite different from a bank running a complaints
          centre across several branches, or a broker managing many isolated tenants on one platform.
        </p>
        <p>
          Rather than force everyone into the same few boxes, we agree a plan that matches what you
          will actually use. The quote is written in plain language, priced in naira, and shows what
          is included so there are no surprises later.
        </p>
      </ProseSection>

      <ChecklistSection
        muted
        heading="What shapes your quote"
        intro="These are the things we will ask about. Having rough answers ready makes the conversation quick."
        items={[
          'How many agents and managers will use TopiaDesk day to day.',
          'Which channels you need: email, WhatsApp, customer portal, voice.',
          'Which modules you want, such as CRM and campaigns, SLA management, IT asset management or insurance records.',
          'Whether you need separate, isolated workspaces for brands, subsidiaries or clients.',
          'Any data residency, hosting or compliance requirements.',
          'Whether you want help migrating from spreadsheets or another helpdesk.',
        ]}
      />

      <ProseSection heading="What you can try during the trial">
        <p>
          The trial is the best way to judge whether TopiaDesk fits. In 14 days, most teams have time
          to connect a channel, set up a few categories and SLA targets, and work a real slice of their
          customer requests. Useful places to start:
        </p>
        <ul>
          <li>
            The <Link href="/features/whatsapp-inbox">shared inbox</Link> for WhatsApp, email, portal
            and voice.
          </li>
          <li>
            <Link href="/features/helpdesk-ticketing">Helpdesk ticketing</Link> with categories,
            priorities, notes and macros.
          </li>
          <li>
            <Link href="/features/sla-management">SLA policies</Link> measured in your own business
            hours.
          </li>
          <li>
            <Link href="/features/crm">Customer records</Link> that bring every conversation and ticket
            together.
          </li>
          <li>
            <Link href="/features/automation-and-workflows">Routing and automation</Link> to send work
            to the right people.
          </li>
        </ul>
        <p>
          If you would like us to set up the trial with you, or you have questions before you start,{' '}
          <Link href="/contact">book a demo</Link>. Teams in specific sectors may also find our pages
          on <Link href="/solutions/banks-and-fintech">banks and fintech</Link> and{' '}
          <Link href="/solutions/insurance">insurance</Link> helpful.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks links={[SOLUTION_LINKS[0], ...FEATURE_LINKS.slice(0, 5)]} />

      <CtaBand
        heading="Start free, then get a quote that fits"
        body="Create your workspace now and try TopiaDesk for 14 days, or talk to us first and we will send a quote in naira."
      />
    </ContentPage>
  );
}
