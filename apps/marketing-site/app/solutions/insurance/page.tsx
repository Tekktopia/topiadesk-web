// apps/marketing-site/app/solutions/insurance/page.tsx

import Link from 'next/link';
import { ClipboardCheck, FileText, Handshake, History, MessageCircle, ShieldCheck } from 'lucide-react';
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

const PATH = '/solutions/insurance';

export const metadata = pageMetadata({
  title: 'Insurance CRM and Customer Service Software',
  description:
    'TopiaDesk gives insurers and brokers in Nigeria and Africa one workspace for policies, claims, producers and customer service, with SLAs, WhatsApp and a tamper-evident audit trail.',
  path: PATH,
  keywords: ['insurance CRM', 'insurance CRM Nigeria', 'insurance broker software', 'claims management software'],
});

const CRUMBS: Crumb[] = [{ name: 'Insurance', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Is TopiaDesk suitable for insurance brokers as well as insurers?',
    answer:
      'Yes. Policies, carriers, producers and commissions are part of the data model, so it fits brokers who place business with several insurers as well as teams inside an insurer.',
  },
  {
    question: 'Does TopiaDesk handle claims?',
    answer:
      'Yes. Claims are tracked as their own records from first notice of loss through to payment, with a full status history and SLA targets on each stage.',
  },
  {
    question: 'Can several brokers or business units share one platform?',
    answer:
      'Yes. TopiaDesk supports multi-tenant set-ups where each tenant is isolated at the database level, so each broker or business unit sees only its own book.',
  },
  {
    question: 'How does TopiaDesk help with audits?',
    answer:
      'Compliance-relevant changes are written to a hash-chained, tamper-evident audit log, and every ticket and claim keeps its own history of who did what and when.',
  },
];

export default function InsurancePage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Insurance"
        title="Insurance CRM and customer service in one workspace"
        lede="Policies, claims, producers and customer conversations belong together. TopiaDesk gives insurers and brokers one place to serve policyholders quickly and keep a clear record of every decision."
      />

      <ProseSection heading="Insurance service runs on trust and timing">
        <p>
          A policyholder rarely contacts their insurer when things are going well. They get in touch
          after an accident, a burglary or a hospital visit, often stressed and in a hurry. What they
          remember afterwards is how quickly someone answered, whether they had to repeat their story,
          and whether the claim was settled when promised.
        </p>
        <p>
          Behind the scenes, the information needed to answer them is often spread across a policy
          administration system, email folders, spreadsheets for claims and WhatsApp chats on staff
          phones. Brokers have an extra layer, juggling several insurers and their own producers.
        </p>
        <p>
          TopiaDesk brings this together. It was designed with insurance as a first-class use case,
          so policies, claims and producers are part of the data model rather than notes squeezed
          into a generic CRM.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="How TopiaDesk fits"
        heading="Built around the way insurance works"
        items={[
          {
            icon: FileText,
            title: 'Policies as real records',
            body: 'Policies, coverages, premiums, renewals and the people and assets they cover are stored as proper records, linked to the customer.',
          },
          {
            icon: ClipboardCheck,
            title: 'Claims from notice to payment',
            body: 'Track each claim from first notice of loss to settlement, with a status history and loss cause categories for reporting.',
          },
          {
            icon: Handshake,
            title: 'Carriers, producers and commissions',
            body: 'For brokers: record the insurers you place with, the producers who bring in business and the commissions they earn.',
          },
          {
            icon: MessageCircle,
            title: 'WhatsApp and email service',
            body: 'Policyholders can reach you on the channel they prefer, and every conversation is linked to their policy and claims.',
          },
          {
            icon: ShieldCheck,
            title: 'Isolated tenants and access',
            body: 'Row-level security keeps each broker or business unit to its own book, with role-based access on top.',
          },
          {
            icon: History,
            title: 'Tamper-evident audit trail',
            body: 'A hash-chained log of compliance-relevant changes, ready when an auditor or regulator asks what happened.',
          },
        ]}
      />

      <ProseSection heading="Faster, clearer claims handling">
        <p>
          When a customer reports a loss on WhatsApp, the message lands in the{' '}
          <Link href="/features/whatsapp-inbox">shared inbox</Link> and is matched to their record.
          The agent can see their policies and previous claims straight away, open a claim and
          request the documents needed. Documents are stored against the claim with version history,
          and e-signature requests can be sent where a signed form is required.
        </p>
        <p>
          <Link href="/features/sla-management">SLA policies</Link> set targets for each stage, so
          your team knows when an acknowledgement, an assessment or a payment is due. Settlements above
          a set value can go through an{' '}
          <Link href="/features/automation-and-workflows">approval chain</Link>, with delegation when
          a manager is away. Customers can be kept updated by email and WhatsApp, and can follow
          their requests on the customer portal.
        </p>
        <p>
          Every step is recorded. If a claim is disputed months later, the history shows who spoke to
          the customer, what was said and when each decision was made.
        </p>
      </ProseSection>

      <ProseSection muted heading="Renewals, cross-sell and retention">
        <p>
          Good service is the best renewal strategy. Because claims, complaints and conversations sit
          on the same <Link href="/features/crm">customer record</Link> as policies, account managers
          can see how a client has been treated before the renewal conversation starts. Renewal
          schedules help teams plan ahead, and cross-sell tracking highlights customers who might need
          additional cover.
        </p>
        <p>
          Email campaigns can be sent to segments of your book, for example reminding motor
          policyholders about renewal or informing customers about a new product, with suppression
          lists and unsubscribe handled for you.
        </p>
      </ProseSection>

      <ProseSection heading="Made for insurance in Nigeria and Africa">
        <p>
          TopiaDesk is built by Tekktopia Limited in Lagos. Insurance teams here work under the
          oversight of their regulator and the Nigeria Data Protection Act, serve customers who
          prefer WhatsApp, and budget in naira. TopiaDesk supports in-country data residency, consent
          records and data subject requests, and pricing agreed in naira.
        </p>
        <p>
          We do not claim to replace your core policy administration system on day one. Many teams
          start by moving customer service and claims communication into TopiaDesk, then bring across
          more of their book in a guided, step-by-step migration. Read more about{' '}
          <Link href="/solutions/customer-support-software-nigeria">customer support software in
          Nigeria</Link>, or <Link href="/contact">book a demo</Link> to talk through your set-up.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          FEATURE_LINKS[1],
          FEATURE_LINKS[2],
          FEATURE_LINKS[3],
          FEATURE_LINKS[5],
          SOLUTION_LINKS[2],
          SOLUTION_LINKS[0],
        ]}
      />

      <CtaBand
        heading="Serve policyholders with the full picture"
        body="Start a free trial or book a demo, and we will show you how policies, claims and customer service fit together in TopiaDesk."
      />
    </ContentPage>
  );
}
