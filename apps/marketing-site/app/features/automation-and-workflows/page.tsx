// apps/marketing-site/app/features/automation-and-workflows/page.tsx

import Link from 'next/link';
import { BadgeCheck, Route, ScrollText, Sparkles, Webhook, Zap } from 'lucide-react';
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

const PATH = '/features/automation-and-workflows';

export const metadata = pageMetadata({
  title: 'Ticket Routing, Automation and Workflow Software',
  description:
    'Route tickets to the right agent by skill and category, automate follow-ups and escalations, use macros for common replies and add approvals where your process needs them.',
  path: PATH,
  keywords: ['helpdesk automation', 'ticket routing software', 'workflow automation Nigeria'],
});

const CRUMBS: Crumb[] = [{ name: 'Automation and workflows', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'How does ticket routing work?',
    answer:
      'Assignment rules look at details such as the category, priority, channel and customer, and send the ticket to a team or agent. Agent skills let you route specialist requests to the people who can handle them.',
  },
  {
    question: 'Do I need to write code to create automations?',
    answer:
      'No. Rules are built from conditions and actions in the TopiaDesk settings. Webhooks and the API are there if your developers want to connect other systems.',
  },
  {
    question: 'What are macros?',
    answer:
      'Macros are saved responses and actions. One click can insert a standard reply, set the status and add a tag, which keeps answers consistent and saves agents time.',
  },
  {
    question: 'Can a request need a manager to approve it?',
    answer:
      'Yes. Approval chains can require one or more people to sign off before work continues, with thresholds that decide when approval is needed and delegation when an approver is away.',
  },
];

export default function AutomationPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Automation and workflows"
        title="Ticket routing and automation that keeps work moving"
        lede="Send every request to the right person, take repetitive clicks off your agents' plates, and build approvals and escalations into the way your team already works."
      />

      <ProseSection heading="Less time sorting, more time solving">
        <p>
          In a busy support team, a surprising share of the day goes on work that is not really
          support: deciding who should take a ticket, copying the same reply for the tenth time,
          chasing a colleague for an update, or forwarding a request to a manager for sign-off.
        </p>
        <p>
          TopiaDesk automates that routine work. Clear rules decide where requests go and what
          happens next, so your agents spend their time talking to customers and fixing problems.
          Because the rules are visible in one place, everyone can see how the process works, and
          changing it does not depend on one person&apos;s memory.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="Building blocks"
        heading="Everything you need to automate support"
        items={[
          {
            icon: Route,
            title: 'Assignment rules and skills',
            body: 'Route by category, priority, channel or customer, and match specialist requests to agents with the right skills.',
          },
          {
            icon: Zap,
            title: 'Automation rules',
            body: 'When something happens, do something: change a status, notify a manager, add a watcher or raise the priority.',
          },
          {
            icon: ScrollText,
            title: 'Business rules',
            body: 'Enforce the steps that must happen, such as required fields before a ticket can be resolved.',
          },
          {
            icon: Sparkles,
            title: 'Macros',
            body: 'Save common replies and actions so agents can apply them with one click and answer consistently.',
          },
          {
            icon: BadgeCheck,
            title: 'Approvals',
            body: 'Require sign-off from one or more approvers, with thresholds and delegation when someone is away.',
          },
          {
            icon: Webhook,
            title: 'Webhooks and API',
            body: 'Notify other systems when tickets change, and let your developers connect TopiaDesk to the tools you already run.',
          },
        ]}
      />

      <ProseSection heading="Examples of what teams automate">
        <h3>Routing by skill and language</h3>
        <p>
          Requests about card payments go to the payments team. Questions from corporate accounts go
          to their dedicated account team. A customer who writes in a particular language can be
          matched with an agent who speaks it.
        </p>
        <h3>Escalating before a breach</h3>
        <p>
          When a ticket is close to missing its{' '}
          <Link href="/features/sla-management">SLA target</Link>, TopiaDesk can notify the team
          lead, raise the priority or reassign it. Nobody needs to watch a dashboard all day.
        </p>
        <h3>Approvals for costly decisions</h3>
        <p>
          Refunds, goodwill payments, equipment purchases and claim settlements above a set value can
          require a manager&apos;s approval. The request waits in the approval queue, and the decision
          is recorded on the ticket for future reference.
        </p>
        <h3>Keeping customers informed</h3>
        <p>
          Status changes can trigger updates to the customer, and a satisfaction survey can go out
          automatically once a ticket is resolved.
        </p>
      </ProseSection>

      <ProseSection muted heading="Automation you can trust">
        <p>
          Automation should make your process clearer, not harder to follow. In TopiaDesk, every rule
          run is logged, so when a ticket ends up somewhere unexpected you can see which rule moved it
          and why. Important changes are also written to a tamper-evident audit trail, which matters
          for regulated businesses.
        </p>
        <p>
          Start small. Most teams begin with a handful of assignment rules and a few macros, then add
          escalations and approvals once they see where time is being lost. Our team can help you map
          your current process during a <Link href="/contact">demo</Link>.
        </p>
      </ProseSection>

      <ProseSection heading="Connected to the rest of TopiaDesk">
        <p>
          Rules work across the whole platform. They can act on conversations in the{' '}
          <Link href="/features/whatsapp-inbox">shared inbox</Link>, tickets in the{' '}
          <Link href="/features/helpdesk-ticketing">helpdesk</Link>, records in the{' '}
          <Link href="/features/crm">CRM</Link> and requests about{' '}
          <Link href="/features/it-asset-management">IT assets</Link>. That means one set of rules
          to maintain, rather than separate automation in separate tools.
        </p>
        <p>
          For teams in Nigeria and across Africa, this is especially useful where support runs across
          several branches or states. Routing rules can send requests to the right branch team
          automatically, while managers keep a single view of the whole operation.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 4),
          SOLUTION_LINKS[0],
          SOLUTION_LINKS[1],
        ]}
      />

      <CtaBand
        heading="Let the routine run itself"
        body="Build your first routing rules and macros in a free trial, or book a demo and we will help you plan the automations that will save your team the most time."
      />
    </ContentPage>
  );
}
