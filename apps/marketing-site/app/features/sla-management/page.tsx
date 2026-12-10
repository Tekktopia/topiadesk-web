// apps/marketing-site/app/features/sla-management/page.tsx

import Link from 'next/link';
import { AlarmClock, BellRing, CalendarDays, Layers, Star, UserCheck } from 'lucide-react';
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

const PATH = '/features/sla-management';

export const metadata = pageMetadata({
  title: 'SLA Management and Monitoring Software',
  description:
    'Set response and resolution targets by ticket type and priority, measure them in your business hours and public holidays, and get warned before an SLA is breached.',
  path: PATH,
  keywords: ['SLA management software', 'SLA monitoring', 'service level agreement tracking'],
});

const CRUMBS: Crumb[] = [{ name: 'SLA management', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'What is an SLA in customer support?',
    answer:
      'A service level agreement is a promise about how quickly you will respond to and resolve a request. In TopiaDesk it is set as targets on each ticket, such as a first reply within two business hours.',
  },
  {
    question: 'Do SLA clocks pause outside working hours?',
    answer:
      'Yes, if you attach a business hours calendar to the policy. Targets are then measured only during your opening hours, in your time zone, and public holidays you add are skipped.',
  },
  {
    question: 'Can one client have a different SLA?',
    answer:
      'Yes. An account can have its own SLA override, which takes priority over your standard policies for that client.',
  },
  {
    question: 'What happens when two policies match a ticket?',
    answer:
      'The most specific policy wins. A policy that names both the ticket type and the priority beats one that names only one of them, and where two are equally specific you decide the order.',
  },
];

export default function SlaManagementPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="SLA management"
        title="SLA management that warns you before a promise is broken"
        lede="Set clear response and resolution targets, measure them in your real working hours, and give your team time to act before a customer is let down."
      />

      <ProseSection heading="Promises customers can rely on">
        <p>
          Every support team makes promises, whether they are written in a contract or not. A bank
          customer expects a disputed debit to be looked at quickly. A corporate client expects their
          IT outage to be treated as urgent. An insurance customer expects a claim update within the
          time you said.
        </p>
        <p>
          SLA management turns those promises into targets that TopiaDesk tracks on every ticket.
          Agents see how long they have left. Team leads see which tickets are at risk. Managers can
          report on how often targets are met, by team, channel or category, and use the numbers to
          plan staffing.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="How it works"
        heading="Targets that fit the way you really work"
        items={[
          {
            icon: Layers,
            title: 'Policies by type and priority',
            body: 'Create SLA policies for each ticket type and priority. The most specific matching policy is applied automatically.',
          },
          {
            icon: AlarmClock,
            title: 'Response and resolution targets',
            body: 'Track the first reply and the final resolution separately, so a quick acknowledgement does not hide a slow fix.',
          },
          {
            icon: CalendarDays,
            title: 'Business hours and holidays',
            body: 'Attach a working-hours calendar in your time zone and add public holidays, so clocks only run when your team is working.',
          },
          {
            icon: Star,
            title: 'Account overrides',
            body: 'Give key clients their own SLA that takes priority over the standard policy for their tickets.',
          },
          {
            icon: BellRing,
            title: 'Early warnings',
            body: 'Tickets approaching a breach are highlighted and can trigger notifications or escalation rules.',
          },
          {
            icon: UserCheck,
            title: 'Accountability',
            body: 'Every SLA outcome is tied to a ticket, an owner and a team, so reviews are based on facts.',
          },
        ]}
      />

      <ProseSection heading="Setting up your first SLA policies">
        <p>
          You do not need a complicated set-up to start. Most teams begin with three or four
          policies and refine them after a month of real data. A simple starting point looks like
          this:
        </p>
        <ul>
          <li>
            <strong>Urgent:</strong> a short first response target and a same-day resolution target,
            for issues that stop a customer from working or paying.
          </li>
          <li>
            <strong>High:</strong> a first response within a few business hours and resolution within
            one or two business days.
          </li>
          <li>
            <strong>Normal:</strong> a first response the same business day and resolution within a
            few days.
          </li>
          <li>
            <strong>Low:</strong> general questions and requests with relaxed targets.
          </li>
        </ul>
        <p>
          The exact numbers are yours to choose. The important part is that they are written down,
          applied consistently and measured honestly. TopiaDesk handles the measuring, including the
          awkward cases, such as a ticket raised at 6pm on a Friday before a public holiday.
        </p>
      </ProseSection>

      <ProseSection muted heading="From SLA monitoring to action">
        <p>
          A target is only useful if someone acts on it. TopiaDesk shows the time remaining on every
          ticket in the queue and the <Link href="/features/whatsapp-inbox">shared inbox</Link>, so
          agents naturally pick up the work that is closest to its deadline.
        </p>
        <p>
          With <Link href="/features/automation-and-workflows">automation rules</Link>, you can go
          further. Reassign a ticket that is about to breach, notify a team lead, raise the priority,
          or alert the account manager for a key client. These rules run quietly in the background,
          so nobody has to watch a dashboard all day.
        </p>
        <p>
          SLA results feed the reports. You can see compliance by team, category, channel and
          customer, and schedule a weekly summary to land in managers&apos; inboxes.
        </p>
      </ProseSection>

      <ProseSection heading="SLAs for internal IT support too">
        <p>
          SLA management is not only for customer-facing teams. If your IT department runs a service
          desk for staff, the same policies apply to internal requests. Combined with{' '}
          <Link href="/features/it-asset-management">IT asset management</Link>, you can see which
          devices generate the most urgent tickets and whether repairs are completed on time.
        </p>
        <p>
          For regulated industries, a clear SLA record also helps when a regulator or auditor asks how
          complaints are handled. Read how this works for{' '}
          <Link href="/solutions/banks-and-fintech">banks and fintech</Link> and{' '}
          <Link href="/solutions/insurance">insurance</Link>.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 4),
          SOLUTION_LINKS[1],
          SOLUTION_LINKS[2],
        ]}
      />

      <CtaBand
        heading="Keep every service promise you make"
        body="Set up your SLA policies in a free trial workspace, or book a demo and we will help you choose sensible targets for your team."
      />
    </ContentPage>
  );
}
