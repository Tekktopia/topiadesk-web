// apps/marketing-site/app/features/it-asset-management/page.tsx

import Link from 'next/link';
import { KeyRound, Laptop, Link2, MapPin, ShieldAlert, Truck } from 'lucide-react';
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

const PATH = '/features/it-asset-management';

export const metadata = pageMetadata({
  title: 'IT Asset Management Linked to Your Helpdesk',
  description:
    'Track laptops, devices, software licences, warranties and vendors in TopiaDesk, and link every asset to the support tickets raised about it.',
  path: PATH,
  keywords: ['IT asset management software', 'IT service desk Nigeria', 'asset tracking software'],
});

const CRUMBS: Crumb[] = [{ name: 'IT asset management', path: PATH }];

const FAQS: Faq[] = [
  {
    question: 'What does IT asset management include in TopiaDesk?',
    answer:
      'A register of your hardware with status, owner, location, serial number and warranty, plus software licences with seat counts and expiry dates, and the vendors you buy from. Each asset can be linked to support tickets.',
  },
  {
    question: 'Why link assets to tickets?',
    answer:
      'When an agent opens a ticket, they can see the device involved and its history. Over time you learn which models, vendors or locations cause the most problems.',
  },
  {
    question: 'Can we track software licences?',
    answer:
      'Yes. Licences can be recorded with the number of seats and their expiry dates, and TopiaDesk highlights those that are expiring soon or have already expired.',
  },
  {
    question: 'Is it a separate product?',
    answer:
      'No. Asset management is part of the same TopiaDesk workspace as your helpdesk, so there is no second system to buy, learn or keep in sync.',
  },
];

export default function ItAssetManagementPage() {
  return (
    <ContentPage crumbs={CRUMBS} faqs={FAQS}>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="IT asset management"
        title="IT asset management connected to every support ticket"
        lede="Know what equipment you own, who has it, where it is and what has gone wrong with it. TopiaDesk keeps your asset register inside the helpdesk, so every incident is linked to the device behind it."
      />

      <ProseSection heading="Why IT teams outgrow the asset spreadsheet">
        <p>
          Most organisations track equipment in a spreadsheet that is accurate on the day it is
          updated and wrong soon after. Laptops move between staff, devices go for repair and do not
          come back, licences quietly expire, and warranty dates are only checked after something
          breaks.
        </p>
        <p>
          Meanwhile, the IT service desk logs faults in a different place. Nobody can easily answer
          simple questions such as which laptop model generates the most tickets, or whether a device
          is still under warranty before paying for a repair.
        </p>
        <p>
          TopiaDesk puts both in one workspace. Your asset register and your{' '}
          <Link href="/features/helpdesk-ticketing">helpdesk tickets</Link> share the same data, so
          the link between a fault and the equipment involved is never lost.
        </p>
      </ProseSection>

      <CardGrid
        muted
        eyebrow="What you can track"
        heading="A register your IT team will keep up to date"
        items={[
          {
            icon: Laptop,
            title: 'Hardware register',
            body: 'Laptops, desktops, phones, printers, network kit and more, with serial numbers, manufacturer, model and purchase cost.',
          },
          {
            icon: MapPin,
            title: 'Status, owner and location',
            body: 'See at a glance what is in use, in stock, under repair or retired, who it is assigned to and where it is.',
          },
          {
            icon: ShieldAlert,
            title: 'Warranties',
            body: 'Record warranty dates so you know whether a repair should go back to the supplier before you pay for it.',
          },
          {
            icon: KeyRound,
            title: 'Software licences',
            body: 'Track seats and expiry dates, and spot licences that are expiring soon before they cause an outage.',
          },
          {
            icon: Truck,
            title: 'Vendors',
            body: 'Keep supplier details together and see which vendors provided which equipment.',
          },
          {
            icon: Link2,
            title: 'Linked tickets',
            body: 'Every asset shows the tickets raised about it, building a service history you can act on.',
          },
        ]}
      />

      <ProseSection heading="How assets and tickets work together">
        <h3>When a fault is reported</h3>
        <p>
          A member of staff reports a problem by email, on the portal or over WhatsApp. The agent
          handling the ticket links it to the device in question. They can immediately see who the
          device belongs to, how old it is, whether it is under warranty and what has gone wrong with
          it before.
        </p>
        <h3>When equipment changes hands</h3>
        <p>
          New starters, leavers and replacements are part of normal life. Updating the owner and
          status of an asset takes seconds, and the history is kept, so you can always see who had a
          laptop and when.
        </p>
        <h3>When you plan spending</h3>
        <p>
          With tickets and assets connected, reports show which models, vendors or locations cause the
          most problems. That turns the next procurement conversation from guesswork into evidence.
        </p>
      </ProseSection>

      <ProseSection muted heading="Service levels for internal IT">
        <p>
          Internal customers deserve clear targets too. The same{' '}
          <Link href="/features/sla-management">SLA policies</Link> used for external customers can
          be applied to staff requests, measured against your office hours and public holidays. A
          broken laptop for a branch manager can be treated as more urgent than a request for a new
          mouse, and TopiaDesk will warn the team before the target is missed.
        </p>
        <p>
          <Link href="/features/automation-and-workflows">Automation</Link> takes care of the
          routine. Requests about network equipment can go straight to the infrastructure team,
          purchases above a set value can require approval, and the asset owner can be kept informed
          as the ticket progresses.
        </p>
      </ProseSection>

      <ProseSection heading="One platform for service and operations">
        <p>
          Many organisations in Nigeria and across Africa run customer support and internal IT with
          small teams who wear several hats. Running both from one workspace means one login, one set
          of reports and one place to manage roles and access. It also means fewer subscriptions to
          pay for and fewer systems to secure.
        </p>
        <p>
          If your organisation is regulated, an accurate asset register is often part of what auditors
          expect to see. Our pages for <Link href="/solutions/banks-and-fintech">banks and
          fintech</Link> and <Link href="/solutions/insurance">insurance</Link> explain how TopiaDesk
          supports those teams.
        </p>
      </ProseSection>

      <FaqSection muted faqs={FAQS} />

      <RelatedLinks
        links={[
          ...FEATURE_LINKS.filter((link) => link.href !== PATH).slice(0, 4),
          SOLUTION_LINKS[2],
          SOLUTION_LINKS[0],
        ]}
      />

      <CtaBand
        heading="Connect your equipment to your service desk"
        body="Start a free trial and add your first assets today, or book a demo to see how asset management and ticketing fit together."
      />
    </ContentPage>
  );
}
