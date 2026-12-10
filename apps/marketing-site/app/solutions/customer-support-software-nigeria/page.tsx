// apps/marketing-site/app/solutions/customer-support-software-nigeria/page.tsx

import Link from 'next/link';
import { Banknote, Clock3, MapPin, MessageCircle, Users, Workflow } from 'lucide-react';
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
import { COMPARE_LINKS, FEATURE_LINKS } from '../../_lib/site-links';

const PATH = '/solutions/customer-support-software-nigeria';

export const metadata = pageMetadata({
  title: 'Customer Support Software for Nigeria and Africa',
  description:
    'TopiaDesk is customer support and helpdesk software made in Lagos for Nigerian and African businesses: WhatsApp-first shared inbox, ticketing, CRM and SLAs, priced in naira.',
  path: PATH,
  keywords: [
    'customer support software Nigeria',
    'helpdesk software Nigeria',
    'helpdesk software Africa',
    'customer service software Nigeria',
  ],
});

const CRUMBS: Crumb[] = [{ name: 'Customer support software in Nigeria', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'What is the best customer support software for a Nigerian business?',
    answer:
      'The best choice is the one that fits how your customers reach you and how your team works. For most Nigerian businesses that means strong WhatsApp support, a shared inbox, clear SLAs, pricing you can budget for in naira and a supplier who can help you set up locally. TopiaDesk was built with those needs in mind.',
  },
  {
    question: 'Is TopiaDesk made in Nigeria?',
    answer:
      'Yes. TopiaDesk is built and supported by Tekktopia Limited in Lagos.',
  },
  {
    question: 'Can we pay in naira?',
    answer:
      'Yes. TopiaDesk is priced in naira, so your costs do not move with the exchange rate. See the plans and pricing page or talk to us for a quote.',
  },
  {
    question: 'Where is our data stored?',
    answer:
      'TopiaDesk offers in-country data residency aligned with the Nigeria Data Protection Act. Talk to us if you have specific hosting or compliance requirements.',
  },
  {
    question: 'How quickly can we start?',
    answer:
      'You can create a workspace and start a free 14-day trial today with no credit card. Larger teams usually book a demo first so we can plan channels, SLAs and any migration together.',
  },
];

export default function CustomerSupportNigeriaPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Made in Lagos"
        title="Customer support software built for Nigeria and Africa"
        lede="TopiaDesk brings WhatsApp, email, your customer portal and phone into one helpdesk, with customer records, SLAs and reports, priced in naira and supported by a team in Lagos."
      />

      <ProseSection heading="Customer support in Nigeria is different">
        <p>
          Customer expectations in Nigeria have changed fast. Customers bank on their phones, order
          online, and expect a reply on WhatsApp within minutes rather than days. They will also call,
          send an email with a screenshot, visit a branch and post on social media, sometimes all
          about the same issue.
        </p>
        <p>
          Many support tools are designed first for markets where email is the main channel,
          subscriptions are billed in dollars or euros, and support teams sit in one office. Tools
          like that can work in Nigeria, but businesses can end up paying in foreign currency, adding
          WhatsApp through a separate service, and waiting for help across several time zones.
        </p>
        <p>
          TopiaDesk was designed the other way round. We started with the way customers in Nigeria
          and across Africa actually behave, and built a customer support platform around it.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="Why TopiaDesk"
        heading="What local support teams told us they needed"
        items={[
          {
            icon: MessageCircle,
            title: 'WhatsApp as a first-class channel',
            body: 'WhatsApp sits next to email in one shared inbox, connected through the official WhatsApp Business Cloud API.',
          },
          {
            icon: Banknote,
            title: 'Pricing in naira',
            body: 'Agree your price in naira and budget with confidence, without exposure to exchange-rate movements.',
          },
          {
            icon: MapPin,
            title: 'Local data residency',
            body: 'In-country data residency aligned with the Nigeria Data Protection Act, so you know where your customer data lives.',
          },
          {
            icon: Clock3,
            title: 'Your hours, your holidays',
            body: 'SLA clocks follow your business hours and public holidays, in your time zone.',
          },
          {
            icon: Users,
            title: 'Support from Lagos',
            body: 'Onboarding, migration and help come from the team that builds the product, in your time zone.',
          },
          {
            icon: Workflow,
            title: 'Branches and teams',
            body: 'Route requests to the right branch, team or specialist automatically, and see the whole operation in one place.',
          },
        ]}
      />

      <ProseSection heading="Everything in one customer support platform">
        <p>
          TopiaDesk combines the tools a support operation needs in one workspace, so your team works
          from one screen and your managers get one set of reports.
        </p>
        <ul>
          <li>
            <Link href="/features/whatsapp-inbox">A shared inbox</Link> for WhatsApp, email, portal
            requests and voice, so no message is missed and every conversation has an owner.
          </li>
          <li>
            <Link href="/features/helpdesk-ticketing">Helpdesk ticketing</Link> with categories,
            priorities, status rules, internal notes and satisfaction surveys.
          </li>
          <li>
            <Link href="/features/crm">Customer records</Link> that show every ticket, message and
            purchase, with leads, pipelines and email campaigns.
          </li>
          <li>
            <Link href="/features/sla-management">SLA management</Link> with response and resolution
            targets measured in your working hours.
          </li>
          <li>
            <Link href="/features/automation-and-workflows">Routing and automation</Link>, including
            skills-based assignment, macros, escalations and approvals.
          </li>
          <li>
            <Link href="/features/it-asset-management">IT asset management</Link> for teams that also
            run an internal service desk.
          </li>
        </ul>
        <p>
          A customer portal and knowledge base let customers help themselves, and role-based access
          means each person sees what their job requires.
        </p>
      </ProseSection>

      <ChecklistSection
        muted
        heading="What to look for in customer support software in Nigeria"
        intro="Whichever product you choose, these are the questions worth asking before you sign. They come up in almost every conversation we have with Nigerian support leaders."
        items={[
          'Does WhatsApp work properly for a whole team, on the official business platform, without one shared phone?',
          'Can you pay in naira, and will the price change when the exchange rate does?',
          'Where is customer data stored, and how does the supplier support your obligations under the Nigeria Data Protection Act?',
          'Do SLA clocks respect your business hours and Nigerian public holidays?',
          'Can requests be routed to different branches, states or specialist teams automatically?',
          'Who will help you set up and migrate, and are they available in your working hours?',
          'Is there a free trial long enough for your team to use it on real work?',
        ]}
      />

      <ProseSection heading="Who uses customer support software like TopiaDesk">
        <p>
          Any organisation that answers customers at volume can benefit, but some sectors feel the
          pain sooner. <Link href="/solutions/banks-and-fintech">Banks and fintechs</Link> handle
          large numbers of complaints about transactions and need a clear record for regulators.{' '}
          <Link href="/solutions/insurance">Insurers and brokers</Link> manage policies and claims
          that depend on timely updates. Retailers, logistics companies, schools, telecoms resellers
          and IT service providers all face the same challenge of many channels and rising
          expectations.
        </p>
        <p>
          TopiaDesk also supports multi-tenant set-ups, where one organisation runs separate,
          isolated workspaces for different brands, subsidiaries or clients, each with its own users
          and data.
        </p>
      </ProseSection>

      <ProseSection muted heading="Getting started">
        <p>
          You can <Link href="/signup">start a free 14-day trial</Link> today without a credit card.
          Connect a support email address, invite a few colleagues and start working real tickets.
          When you are ready to connect WhatsApp, set up SLAs or bring across data from spreadsheets
          or another tool, our team in Lagos will help you plan it in stages.
        </p>
        <p>
          If you would rather see it first, <Link href="/contact">book a demo</Link> and we will walk
          through TopiaDesk using your own process as the example. You can also read our comparison
          pages for teams weighing up a{' '}
          <Link href="/compare/zendesk-alternative">Zendesk alternative</Link> or a{' '}
          <Link href="/compare/freshdesk-alternative">Freshdesk alternative</Link>, and see{' '}
          <Link href="/pricing">plans and pricing</Link>.
        </p>
      </ProseSection>

      <FaqSection faqs={FAQS} />

      <RelatedLinks links={[...FEATURE_LINKS.slice(0, 4), ...COMPARE_LINKS]} />

      <CtaBand
        heading="Customer support software that fits how Nigeria works"
        body="Start your free trial today or book a demo with our team in Lagos."
      />
    </ContentPage>
  );
}
