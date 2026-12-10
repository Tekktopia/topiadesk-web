// apps/marketing-site/app/features/whatsapp-inbox/page.tsx

import Link from 'next/link';
import { History, Inbox, Mail, MessageCircle, MonitorSmartphone, Phone } from 'lucide-react';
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

const PATH = '/features/whatsapp-inbox';

export const metadata = pageMetadata({
  title: 'WhatsApp Customer Support Software and Shared Inbox',
  description:
    'Answer customers on WhatsApp, email, your customer portal and phone from one shared inbox. TopiaDesk links every conversation to a ticket and a customer record.',
  path: PATH,
  keywords: ['WhatsApp customer support software', 'WhatsApp Business shared inbox', 'shared inbox Nigeria'],
});

const CRUMBS: Crumb[] = [{ name: 'WhatsApp and shared inbox', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'Does TopiaDesk use the official WhatsApp Business Platform?',
    answer:
      'Yes. TopiaDesk connects to WhatsApp through the WhatsApp Business Cloud API from Meta, so several agents can work from the same business number without sharing a phone.',
  },
  {
    question: 'Can several agents answer the same WhatsApp number?',
    answer:
      'Yes. Conversations on your business number appear in the shared inbox, where they can be assigned to any agent or team. Everyone sees who is handling what, so customers do not get two different answers.',
  },
  {
    question: 'Which channels does the shared inbox support?',
    answer:
      'Email, WhatsApp, requests from your customer portal and voice conversations all arrive in one place, linked to the customer and to a ticket.',
  },
  {
    question: 'What happens to conversations when an agent leaves?',
    answer:
      'Conversations belong to your workspace, not to an individual phone or mailbox. When someone moves on, their open tickets can be reassigned and the full history stays on the customer record.',
  },
  {
    question: 'Do I need a new WhatsApp number?',
    answer:
      'You need a number registered on the WhatsApp Business Platform. During setup our team will talk you through the options for your existing number.',
  },
];

export default function WhatsAppInboxPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Shared inbox"
        title="WhatsApp customer support, email and voice in one shared inbox"
        lede="Your customers already message you on WhatsApp. TopiaDesk lets your whole team answer them properly, alongside email, portal requests and calls, with every conversation tied to a ticket and a customer record."
      />

      <ProseSection heading="The problem with support on a single phone">
        <p>
          In many African businesses, WhatsApp support starts on one phone at the front desk. It is
          quick and customers love it. Then the business grows. The phone becomes a bottleneck, staff
          forward screenshots to each other, and nobody can tell whether a complaint was ever
          answered. When the person holding the phone is on leave, so is your WhatsApp support.
        </p>
        <p>
          Email has its own version of the problem. A shared mailbox has no owners and no deadlines,
          so messages are either answered twice or not at all.
        </p>
        <p>
          TopiaDesk replaces both with a shared inbox. Messages from every channel arrive in one
          place, each conversation is assigned to a person, and the history is kept with the
          customer for good.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="Channels"
        heading="Every way customers reach you, side by side"
        items={[
          {
            icon: MessageCircle,
            title: 'WhatsApp',
            body: 'Connected through the WhatsApp Business Cloud API, so your team can share one business number from their own desks.',
          },
          {
            icon: Mail,
            title: 'Email',
            body: 'Messages to your support addresses become conversations in the inbox, and replies go out from your own domain.',
          },
          {
            icon: MonitorSmartphone,
            title: 'Customer portal',
            body: 'Customers sign in to raise requests, follow progress and read help articles without calling you.',
          },
          {
            icon: Phone,
            title: 'Voice',
            body: 'Calls are logged against the customer so the next agent knows what was promised on the phone.',
          },
          {
            icon: Inbox,
            title: 'One assignment model',
            body: 'Whatever the channel, a conversation has one owner, one status and one deadline.',
          },
          {
            icon: History,
            title: 'Complete history',
            body: 'Every message, note and change sits on the customer record, ready for the next conversation.',
          },
        ]}
      />

      <ProseSection heading="How the shared inbox works day to day">
        <p>
          When a message arrives, TopiaDesk checks who sent it. If the phone number or email address
          belongs to a known customer, the conversation is linked to their{' '}
          <Link href="/features/crm">customer record</Link>, so the agent sees their previous tickets
          and details before replying. If the sender is new, a contact is created for them.
        </p>
        <p>
          The conversation can then become a <Link href="/features/helpdesk-ticketing">ticket</Link>.
          Assignment rules send it to the right team, and an SLA policy sets the time your team has to
          respond. Agents reply from the same screen whatever the channel, using macros for the
          answers they give every day, and they can add private notes that the customer never sees.
        </p>
        <p>
          Managers get a live view of the inbox: what is waiting, who is handling what and which
          conversations are close to breaching a target. No more asking around the office to find out
          whether a VIP customer has been answered.
        </p>
      </ProseSection>

      <ProseSection muted heading="Why WhatsApp-first support matters in Nigeria and across Africa">
        <p>
          For many customers in Nigeria, Ghana, Kenya and elsewhere on the continent, WhatsApp is the
          natural way to talk to a business. It is familiar, works on modest data plans, and lets customers send
          photos of a damaged item, a voice note or a screenshot of a failed transaction in seconds.
        </p>
        <p>
          Support software designed elsewhere often treats WhatsApp as an add-on. TopiaDesk was built
          in Lagos with WhatsApp as a first-class channel from day one, sitting beside email rather
          than behind it. It also supports naira pricing and local onboarding. Our{' '}
          <Link href="/solutions/customer-support-software-nigeria">guide to customer support
          software in Nigeria</Link> explains the rest.
        </p>
        <p>
          WhatsApp also works the other way. TopiaDesk can send customer satisfaction surveys over
          WhatsApp once a ticket is resolved, which tends to get far more replies than an email
          survey that lands in a promotions folder.
        </p>
      </ProseSection>

      <ProseSection heading="Good habits the inbox encourages">
        <ul>
          <li>
            <strong>One owner per conversation.</strong> Customers get one consistent answer, not three
            different ones from three colleagues.
          </li>
          <li>
            <strong>Deadlines you can see.</strong> Response targets are shown on every conversation,
            measured in your business hours. See <Link href="/features/sla-management">SLA
            management</Link>.
          </li>
          <li>
            <strong>Answers that stay consistent.</strong> Macros and knowledge base articles keep
            replies accurate even when new staff join.
          </li>
          <li>
            <strong>Nothing lives on one device.</strong> Conversations belong to the business, so a
            lost or changed phone never means lost customer history.
          </li>
        </ul>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 4),
          SOLUTION_LINKS[0],
          SOLUTION_LINKS[2],
        ]}
      />

      <CtaBand
        heading="Answer WhatsApp as a team, not from one phone"
        body="Start a free trial and connect your channels, or book a demo and we will show you the shared inbox with your own use case in mind."
      />
    </ContentPage>
  );
}
