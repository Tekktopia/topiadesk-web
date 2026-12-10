// apps/marketing-site/app/solutions/banks-and-fintech/page.tsx

import Link from 'next/link';
import { Building, FileSearch, Lock, MessageCircle, Scale, Timer } from 'lucide-react';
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

const PATH = '/solutions/banks-and-fintech';

export const metadata = pageMetadata({
  title: 'Customer Service Software for Banks and Fintech',
  description:
    'TopiaDesk helps banks, microfinance banks and fintechs in Nigeria handle customer complaints across WhatsApp, email and phone with SLAs, approvals, role-based access and an audit trail.',
  path: PATH,
  keywords: [
    'complaint management software Nigeria',
    'fintech customer support software',
    'bank customer service software',
  ],
});

const CRUMBS: Crumb[] = [{ name: 'Banks and fintech', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Can TopiaDesk track complaints against regulatory timelines?',
    answer:
      'Yes. You set SLA policies for each complaint type and priority, measured in your business hours and public holidays, and TopiaDesk warns your team before a deadline is missed. You decide the targets to match the rules that apply to you.',
  },
  {
    question: 'How is access controlled?',
    answer:
      'Access is role based and enforced at the database level, so staff see only the records their role allows. Settings such as field permissions and allowed IP addresses add further control.',
  },
  {
    question: 'Is there an audit trail?',
    answer:
      'Yes. Compliance-relevant changes are written to a hash-chained, tamper-evident audit log, and each ticket keeps its own history of replies, notes, approvals and status changes.',
  },
  {
    question: 'Where is customer data stored?',
    answer:
      'TopiaDesk offers in-country data residency aligned with the Nigeria Data Protection Act. If your institution has specific hosting requirements, talk to us about them during a demo.',
  },
];

export default function BanksFintechPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Banks and fintech"
        title="Customer service and complaints software for banks and fintech"
        lede="Failed transfers, card disputes and account issues need fast answers and a clean record. TopiaDesk gives financial services teams one place to handle them, on every channel, with the controls regulated businesses need."
      />

      <ProseSection heading="When money is involved, every minute counts">
        <p>
          A customer whose transfer has not arrived does not want to wait three days for an email
          reply. They will message you on WhatsApp, call the contact centre, tweet and visit a branch,
          often within the same hour. If those contacts are handled in separate places, your team
          wastes time, the customer repeats their story, and the complaint becomes harder to resolve.
        </p>
        <p>
          Banks, microfinance banks, payment companies and lenders also answer to regulators, which
          means complaints must be logged, tracked against deadlines and reported on. Spreadsheets and
          shared mailboxes make that painful and risky.
        </p>
        <p>
          TopiaDesk gives financial services teams a single workspace for customer conversations,
          complaints and the records behind them, with the access controls and audit trail a
          regulated business expects.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="How TopiaDesk fits"
        heading="Service tools with the controls finance needs"
        items={[
          {
            icon: MessageCircle,
            title: 'Every channel in one inbox',
            body: 'WhatsApp, email, the customer portal and phone conversations are logged in one place and linked to the customer.',
          },
          {
            icon: Timer,
            title: 'Complaint SLAs',
            body: 'Set response and resolution targets by complaint type and priority, measured in business hours, with warnings before a breach.',
          },
          {
            icon: Scale,
            title: 'Approvals and thresholds',
            body: 'Refunds, reversals and goodwill payments above a set value can require sign-off, with delegation when approvers are away.',
          },
          {
            icon: Lock,
            title: 'Database-level access control',
            body: 'Row-level security, roles, field permissions and IP allow lists keep sensitive data in the right hands.',
          },
          {
            icon: FileSearch,
            title: 'Tamper-evident audit trail',
            body: 'A hash-chained log of compliance-relevant changes, plus a full history on every complaint.',
          },
          {
            icon: Building,
            title: 'Branches and departments',
            body: 'Route complaints to the right branch, department or specialist team, while head office sees everything.',
          },
        ]}
      />

      <ProseSection heading="A complaint journey you can explain to a regulator">
        <p>
          A customer reports a failed transfer on WhatsApp. The message arrives in the{' '}
          <Link href="/features/whatsapp-inbox">shared inbox</Link> and is matched to their customer
          record. The agent opens a <Link href="/features/helpdesk-ticketing">ticket</Link> with the
          right category, and an assignment rule routes it to the payments operations team.
        </p>
        <p>
          The matching <Link href="/features/sla-management">SLA policy</Link> starts the clock. If
          the ticket gets close to its deadline, TopiaDesk notifies the team lead. When the issue is
          resolved and a reversal is needed above the agent&apos;s limit, the request goes to a
          manager through an <Link href="/features/automation-and-workflows">approval chain</Link>.
          The customer gets an update on WhatsApp, and a short satisfaction survey follows.
        </p>
        <p>
          Every step, from the first message to the final survey, is recorded on the ticket. Reports
          show complaint volumes by category and channel, how many were resolved within target, and
          which issues keep coming back.
        </p>
      </ProseSection>

      <ProseSection muted heading="Protecting customer data">
        <p>
          Financial services teams hold sensitive personal and financial data. TopiaDesk enforces
          access at the database layer, so a user can only see the records their role permits. Field
          permissions can hide sensitive details from roles that do not need them, and administrators
          can restrict sign-in to approved IP addresses.
        </p>
        <p>
          TopiaDesk records customer consent and has a tracked workflow for data subject requests,
          supporting your work under the Nigeria Data Protection Act. Data residency is in-country,
          and retention policies help you keep data only as long as you need it.
        </p>
        <p>
          Integrations and webhooks let TopiaDesk work alongside your core systems, and identity
          verification and payment integrations are available for teams that need them. Our team
          will help you plan how it connects to the tools you already run.
        </p>
      </ProseSection>

      <ProseSection heading="Beyond the contact centre">
        <p>
          The same workspace can serve other teams. Relationship managers can use the{' '}
          <Link href="/features/crm">CRM</Link> to see a corporate client&apos;s open issues before a
          meeting. IT can run an internal service desk with{' '}
          <Link href="/features/it-asset-management">asset management</Link> for branch equipment.
          Marketing can send email campaigns to customer segments, with unsubscribe and suppression
          handled properly.
        </p>
        <p>
          TopiaDesk is built in Lagos by Tekktopia Limited and priced in naira. Read our wider guide
          to <Link href="/solutions/customer-support-software-nigeria">customer support software in
          Nigeria</Link>, or <Link href="/contact">book a demo</Link> to discuss your requirements.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          FEATURE_LINKS[0],
          FEATURE_LINKS[1],
          FEATURE_LINKS[3],
          FEATURE_LINKS[5],
          SOLUTION_LINKS[1],
          SOLUTION_LINKS[0],
        ]}
      />

      <CtaBand
        heading="Resolve complaints faster, with a record you can stand behind"
        body="Start a free trial or book a demo, and we will walk through a complaint journey that matches your own."
      />
    </ContentPage>
  );
}
