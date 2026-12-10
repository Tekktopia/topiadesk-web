// apps/marketing-site/app/features/helpdesk-ticketing/page.tsx

import Link from 'next/link';
import { ClipboardList, Eye, FolderTree, MessageSquareText, Tags, Upload } from 'lucide-react';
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

const PATH = '/features/helpdesk-ticketing';

export const metadata = pageMetadata({
  title: 'Helpdesk and Ticketing Software for African Teams',
  description:
    'TopiaDesk is a ticketing system and helpdesk for African businesses: every request from email, WhatsApp, portal and phone becomes a tracked ticket with an owner, a priority and an SLA.',
  path: PATH,
  keywords: ['ticketing system Nigeria', 'helpdesk software Nigeria', 'help desk ticketing system'],
});

const CRUMBS: Crumb[] = [{ name: 'Helpdesk and ticketing', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'What is a helpdesk ticketing system?',
    answer:
      'A ticketing system turns every customer request into a record with an owner, a status, a priority and a history. Instead of messages scattered across inboxes and phones, your team works from one queue and nothing is forgotten.',
  },
  {
    question: 'Can customers raise tickets on WhatsApp?',
    answer:
      'Yes. WhatsApp messages arrive in the same shared inbox as email and portal requests, and an agent can turn any conversation into a ticket so it is tracked against your SLA like everything else.',
  },
  {
    question: 'Can we import our existing tickets?',
    answer:
      'Tickets and customer records can be imported from CSV files, and our team offers guided migration so you can move over in stages and check each step before go-live.',
  },
  {
    question: 'How long does it take to get started?',
    answer:
      'You can create a workspace and start logging tickets the same day. Most of the setup time goes into deciding your categories, priorities and SLA targets, and we can help with that during a demo.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. Every new workspace starts with a free 14-day trial and you do not need a credit card to sign up.',
  },
];

export default function HelpdeskTicketingPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Helpdesk and ticketing"
        title="A helpdesk and ticketing system built for African support teams"
        lede="Every request, from an email to a WhatsApp voice note, becomes a ticket with an owner, a priority and a deadline. Your team sees one queue, managers see the whole picture, and customers stop chasing you for answers."
      />

      <ProseSection heading="Why spreadsheets and shared inboxes stop working">
        <p>
          Most support teams start the same way. Requests arrive in a shared mailbox, on a few
          WhatsApp lines, through the switchboard and in person. Someone keeps a spreadsheet. It
          works until volume grows, then the cracks show: two agents reply to the same customer,
          an urgent complaint sits unread over the weekend, and nobody can say how long anything
          actually took.
        </p>
        <p>
          A proper helpdesk fixes this by giving every request a single record. TopiaDesk calls
          these tickets. Each one has a clear owner, a status your whole team understands, a
          priority, and a full history of every reply, note and change. When a customer calls back,
          whoever picks up can see exactly where things stand in seconds.
        </p>
        <p>
          TopiaDesk is customer support and CRM software made in Lagos by Tekktopia Limited for
          businesses across Africa. It is designed around the way customers here actually get in
          touch, which means WhatsApp sits next to email rather than being bolted on later.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="What you get"
        heading="Everything a ticket needs, nothing it does not"
        intro="The essentials of a modern helpdesk, arranged so new agents are productive on their first day."
        items={[
          {
            icon: ClipboardList,
            title: 'One queue for every channel',
            body: 'Email, WhatsApp, customer portal and voice requests land in the same list, so agents never switch between tools to find work.',
          },
          {
            icon: Tags,
            title: 'Categories, types and priorities',
            body: 'Classify tickets your way so reports make sense and the right rules apply to the right requests.',
          },
          {
            icon: FolderTree,
            title: 'Clear status rules',
            body: 'Define the steps a ticket moves through and which changes are allowed, so tickets cannot be closed before the work is done.',
          },
          {
            icon: MessageSquareText,
            title: 'Internal notes and replies',
            body: 'Reply to the customer and leave private notes for colleagues on the same ticket, with the full thread kept in order.',
          },
          {
            icon: Eye,
            title: 'Watchers',
            body: 'Managers and colleagues can follow a ticket and be notified when it changes, without taking it over.',
          },
          {
            icon: Upload,
            title: 'Bulk actions and CSV',
            body: 'Reassign, update or close many tickets at once, and import or export tickets as CSV when you need to.',
          },
        ]}
      />

      <ProseSection heading="How a ticket moves through TopiaDesk">
        <h3>1. A request arrives</h3>
        <p>
          A customer emails your support address, sends a WhatsApp message, fills in a form on your
          customer portal or calls in. The conversation appears in the{' '}
          <Link href="/features/whatsapp-inbox">shared inbox</Link> and is linked to that
          customer&apos;s record, so the agent can see previous tickets and purchases straight away.
        </p>
        <h3>2. It is routed to the right person</h3>
        <p>
          Assignment rules look at the category, priority, customer and the skills of your agents,
          then hand the ticket to the right team or person. You can still assign by hand whenever
          you prefer. Read more about{' '}
          <Link href="/features/automation-and-workflows">routing and automation</Link>.
        </p>
        <h3>3. The clock starts</h3>
        <p>
          The matching SLA policy sets a first response and resolution target, measured against your
          business hours and public holidays. Agents see how much time is left, and managers are
          warned before a target is missed. See{' '}
          <Link href="/features/sla-management">SLA management</Link> for the detail.
        </p>
        <h3>4. The work gets done</h3>
        <p>
          Agents reply using saved macros for common answers, add internal notes, pull in
          colleagues as watchers and request approval where your process needs a sign-off. Every
          change is recorded with who did it and when.
        </p>
        <h3>5. The customer tells you how it went</h3>
        <p>
          When the ticket is resolved, TopiaDesk can send a short satisfaction survey by email,
          WhatsApp, SMS or the portal. The answers feed your reports, so you learn which teams and
          categories need attention.
        </p>
      </ProseSection>

      <ProseSection muted heading="Built for how customers reach you in Africa">
        <p>
          Many customers in Nigeria and across the continent would rather send a WhatsApp message
          than write an email, and many will call before they do either. A helpdesk designed around
          email alone forces your team to copy WhatsApp chats into tickets by hand, which is where
          details get lost.
        </p>
        <p>
          TopiaDesk treats these channels as equals. It also supports the things local teams ask
          for: pricing agreed in naira, data residency aligned with the Nigeria Data Protection Act,
          and a support team in Lagos that works in your time zone. If you are comparing options,
          our page on <Link href="/solutions/customer-support-software-nigeria">customer support
          software in Nigeria</Link> covers what to look for.
        </p>
        <p>
          Because tickets sit inside the same platform as your{' '}
          <Link href="/features/crm">customer records</Link> and{' '}
          <Link href="/features/it-asset-management">IT assets</Link>, a ticket can show the
          customer&apos;s history or the laptop that keeps failing, without a second system.
        </p>
      </ProseSection>

      <ProseSection heading="Reports your managers will actually use">
        <p>
          Every ticket feeds TopiaDesk&apos;s reports. See how many requests each channel brings in,
          how quickly your team responds, which categories take longest and where SLA targets are
          slipping. Dashboards can be saved and reports scheduled to arrive by email, so the weekly
          service review no longer starts with an afternoon of spreadsheet work.
        </p>
        <p>
          Access is role based. Agents see the queues they work on, team leads see their teams, and
          administrators control settings for the whole workspace.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 4),
          SOLUTION_LINKS[0],
          { href: '/pricing', label: 'Plans and pricing', blurb: 'Free 14-day trial, then a quote in naira' },
        ]}
      />

      <CtaBand
        heading="Put every customer request in one queue"
        body="Create your TopiaDesk workspace and start logging tickets today, or book a demo and we will walk through your current process with you."
      />
    </ContentPage>
  );
}
