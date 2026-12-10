// apps/marketing-site/app/features/crm/page.tsx

import Link from 'next/link';
import { Building2, Contact, Filter, GitMerge, Megaphone, ShieldCheck } from 'lucide-react';
import {
  CardGrid,
  ContentPage,
  CtaBand,
  FaqSection,
  PageHero,
  ProseSection,
  RelatedLinks,
} from '../../_components/content-page';
import { pageMetadata, type Crumb, type Faq } from '../../_lib/seo';
import { FEATURE_LINKS, SOLUTION_LINKS } from '../../_lib/site-links';

const PATH = '/features/crm';

export const metadata = pageMetadata({
  title: 'CRM Software for Nigerian and African Businesses',
  description:
    'TopiaDesk CRM keeps every customer, company, conversation and ticket in one record, connected to your helpdesk. Leads, pipelines, campaigns and consent tracking included.',
  path: PATH,
  keywords: ['CRM software Nigeria', 'CRM software Africa', 'customer database software'],
});

const CRUMBS: Crumb[] = [{ name: 'Customer records (CRM)', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Is TopiaDesk a CRM or a helpdesk?',
    answer:
      'Both, in one product. Customer records, companies, leads and pipelines live in the same workspace as your tickets and shared inbox, so service and sales work from the same information.',
  },
  {
    question: 'Can we import our existing customer list?',
    answer:
      'Yes. Contacts, companies, leads and other records can be imported from CSV, and TopiaDesk checks for likely duplicates so you can merge them rather than end up with two records for one customer.',
  },
  {
    question: 'Can we add our own fields?',
    answer:
      'Yes. Administrators can define custom fields for your records, so you can capture the details that matter to your business, such as a policy number, account officer or branch.',
  },
  {
    question: 'Does it help with the Nigeria Data Protection Act?',
    answer:
      'TopiaDesk records customer consent and has a workflow for data subject requests, such as a customer asking for a copy of their data. These tools support your compliance work, but your own policies and processes still matter.',
  },
];

export default function CrmPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Customer records"
        title="CRM software that knows every customer's full story"
        lede="TopiaDesk keeps contacts, companies, conversations, tickets and sales in one record. Whoever speaks to a customer next can see everything that came before, on any channel."
      />

      <ProseSection heading="Why service and customer data belong together">
        <p>
          In many businesses, the sales team keeps customers in one system, support keeps tickets in
          another, and the real history lives in WhatsApp chats on staff phones. When a customer
          calls with a complaint, the agent cannot see what they bought, what they were promised or
          how many times they have already called.
        </p>
        <p>
          TopiaDesk joins these together. Every customer has a single record that shows their
          details, the company they belong to, every ticket they have raised, every message they
          have sent on email or WhatsApp, and the activities and tasks your team has logged. The
          result is faster answers, fewer repeated questions and customers who feel known.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="What is in the CRM"
        heading="The records a growing business needs"
        items={[
          {
            icon: Contact,
            title: 'Contacts and companies',
            body: 'People and the organisations they belong to, with relationships between accounts and a timeline of every interaction.',
          },
          {
            icon: Filter,
            title: 'Leads and pipelines',
            body: 'Capture leads, track where they came from and move opportunities through pipeline stages you define.',
          },
          {
            icon: GitMerge,
            title: 'Duplicate detection',
            body: 'TopiaDesk spots likely duplicates on import and entry, and lets you merge them into one clean record.',
          },
          {
            icon: Building2,
            title: 'Custom fields and saved views',
            body: 'Add the fields your business uses and save filtered lists so each team opens the view it needs.',
          },
          {
            icon: Megaphone,
            title: 'Email campaigns',
            body: 'Send campaigns to audience segments built from your records, with templates, suppression lists and one-click unsubscribe.',
          },
          {
            icon: ShieldCheck,
            title: 'Consent and data requests',
            body: 'Record what customers have agreed to and handle requests to see or delete their data in a tracked workflow.',
          },
        ]}
      />

      <ProseSection heading="A customer record your whole team can use">
        <h3>For support agents</h3>
        <p>
          When a message arrives in the <Link href="/features/whatsapp-inbox">shared inbox</Link>,
          TopiaDesk matches it to the customer by phone number or email. The agent sees open and past{' '}
          <Link href="/features/helpdesk-ticketing">tickets</Link>, notes from colleagues and any
          special terms on the account, such as a tighter SLA for a key client.
        </p>
        <h3>For sales and account managers</h3>
        <p>
          Leads, opportunities, tasks and activities sit on the same record. Before a renewal
          meeting, an account manager can see whether the client has had problems recently and
          whether they were resolved on time. Territories and sales quotas help larger teams divide
          the work and track targets.
        </p>
        <h3>For managers</h3>
        <p>
          Reports draw on the same data, so you can see which customers raise the most tickets, which
          segments are growing and how service quality affects retention, without stitching together
          exports from separate tools.
        </p>
      </ProseSection>

      <ProseSection muted heading="Clean data from day one">
        <p>
          A CRM is only as useful as the data in it. TopiaDesk helps keep records tidy in a few
          practical ways. Imports from CSV are checked for duplicates. Required and custom fields
          make sure the important details are captured. Saved views make it easy to find records
          that are missing information.
        </p>
        <p>
          Access is controlled by role, and in multi-team set-ups each team sees only the records it
          should. Every important change is written to an audit trail, so you can always answer the
          question of who changed what and when.
        </p>
        <p>
          For regulated businesses, this matters. Our pages on{' '}
          <Link href="/solutions/insurance">insurance</Link> and{' '}
          <Link href="/solutions/banks-and-fintech">banks and fintech</Link> explain how these
          controls fit those industries.
        </p>
      </ProseSection>

      <ProseSection heading="Built for businesses in Nigeria and across Africa">
        <p>
          TopiaDesk is made in Lagos by Tekktopia Limited. That shows up in the details: WhatsApp
          numbers are treated as first-class contact details, pricing is agreed in naira, and data
          residency is aligned with the Nigeria Data Protection Act. Our team can help you plan a
          migration from spreadsheets or another CRM in stages, checking each step before you go
          live.
        </p>
        <p>
          Loyalty programmes are supported too. If you reward repeat customers, points balances and
          transactions can be kept on the customer record next to their service history.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 3),
          ...SOLUTION_LINKS,
        ]}
      />

      <CtaBand
        heading="See every customer's story in one place"
        body="Import your contacts into a free trial workspace, or book a demo and we will show you how the CRM and helpdesk work together."
      />
    </ContentPage>
  );
}
