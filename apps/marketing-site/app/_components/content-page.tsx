// apps/marketing-site/app/_components/content-page.tsx
// Building blocks for the long-form feature, solution and comparison pages.
// Server components: the copy is rendered as plain HTML for search engines.

import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Check, ChevronRight, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, type Crumb, type Faq } from '../_lib/seo';
import type { SiteLink } from '../_lib/site-links';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

const ICON_TINTS = ['bg-[#FDE7CE]', 'bg-[#D7E9F7]'];

export function ContentPage({
  crumbs,
  faqs,
  children,
}: {
  crumbs: Crumb[];
  faqs?: Faq[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#111111] transition-colors duration-300 dark:bg-[#0F0F1A] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(crumbs)) }}
      />
      {faqs && faqs.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faqs)) }} />
      ) : null}

      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#FCFBF8] pb-16 pt-12 transition-colors duration-300 sm:pb-20 sm:pt-16 dark:bg-[#0F0F1A]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[240px] h-[380px] w-[720px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_center,rgba(231,222,255,0.7)_0%,rgba(231,222,255,0.3)_48%,rgba(231,222,255,0)_74%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,107,74,0.16)_0%,rgba(255,107,74,0.06)_48%,rgba(255,107,74,0)_74%)]" />
      </div>

      <div className="relative mx-auto max-w-[860px] px-5 text-center sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
          <ol className="flex flex-wrap items-center justify-center gap-1 text-[11px] font-medium text-black/40 dark:text-white/40">
            <li>
              <Link href="/" className="hover:text-black dark:hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((crumb, index) => (
              <li key={crumb.path} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" aria-hidden />
                {index === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-black/60 dark:text-white/60">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.path} className="hover:text-black dark:hover:text-white">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/40 dark:text-white/40">
          {eyebrow}
        </p>

        <h1 className="mt-4 text-balance text-[38px] font-semibold leading-[1.02] tracking-[-0.055em] text-[#111111] sm:text-[54px] lg:text-[62px] dark:text-white">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-[640px] text-balance text-[15px] leading-7 text-black/55 sm:text-[16px] dark:text-white/55">
          {lede}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-orange)] px-6 text-[12px] font-semibold text-[#111111] shadow-[0_8px_25px_rgba(245,144,31,0.35)] transition-colors duration-200 hover:bg-[var(--brand-orange-hover)] sm:w-auto"
          >
            Start your free trial
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black/20 bg-white px-6 text-[12px] font-semibold text-[#111111] transition-colors duration-200 hover:bg-black/[0.03] sm:w-auto dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/[0.06]"
          >
            Book a demo
          </Link>
        </div>

        <p className="mt-3 text-[11px] font-medium text-black/40 dark:text-white/40">
          14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}

const PROSE =
  'text-[15px] leading-[1.75] text-black/65 dark:text-white/65 [&>p+p]:mt-4 [&>p+ul]:mt-4 [&>ul+p]:mt-4 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-5 [&>h3]:mb-2 [&>h3]:mt-8 [&>h3]:text-[18px] [&>h3]:font-semibold [&>h3]:tracking-[-0.02em] [&>h3]:text-[#111111] dark:[&>h3]:text-white [&_strong]:font-semibold [&_strong]:text-black/85 dark:[&_strong]:text-white/85 [&_a]:font-semibold [&_a]:text-[var(--brand-blue-active)] [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-2 dark:[&_a]:text-[var(--brand-blue-hover)]';

export function ProseSection({
  eyebrow,
  heading,
  muted,
  children,
}: {
  eyebrow?: string;
  heading: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`py-16 transition-colors duration-300 sm:py-20 ${
        muted ? 'bg-[#F5F3EF] dark:bg-[#14141F]' : 'bg-[#FCFBF8] dark:bg-[#0F0F1A]'
      }`}
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        {eyebrow ? (
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/40 dark:text-white/40">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-3 text-balance text-[28px] font-semibold leading-[1.1] tracking-[-0.045em] text-[#111111] sm:text-[36px] dark:text-white">
          {heading}
        </h2>
        <div className={`mt-6 ${PROSE}`}>{children}</div>
      </div>
    </section>
  );
}

export type CardItem = { icon: LucideIcon; title: string; body: string };

export function CardGrid({
  eyebrow,
  heading,
  intro,
  items,
  muted,
}: {
  eyebrow?: string;
  heading: string;
  intro?: string;
  items: CardItem[];
  muted?: boolean;
}) {
  return (
    <section
      className={`py-16 transition-colors duration-300 sm:py-24 ${
        muted ? 'bg-[#F5F3EF] dark:bg-[#14141F]' : 'bg-[#FCFBF8] dark:bg-[#0F0F1A]'
      }`}
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          {eyebrow ? (
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/40 dark:text-white/40">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-balance text-[28px] font-semibold leading-[1.1] tracking-[-0.045em] text-[#111111] sm:text-[38px] dark:text-white">
            {heading}
          </h2>
          {intro ? (
            <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-7 text-black/55 dark:text-white/55">
              {intro}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, body }, index) => (
            <article
              key={title}
              className="h-full rounded-[24px] border border-black/[0.065] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)] dark:border-white/[0.08] dark:bg-[#1B1B29] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            >
              <div className={`grid h-11 w-11 place-items-center rounded-[14px] ${ICON_TINTS[index % 2]}`}>
                <Icon className="h-5 w-5 stroke-[1.7] text-black/75" aria-hidden />
              </div>
              <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.035em] text-black dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-6 text-black/55 dark:text-white/55">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ChecklistSection({
  heading,
  intro,
  items,
  muted,
}: {
  heading: string;
  intro?: string;
  items: string[];
  muted?: boolean;
}) {
  return (
    <section
      className={`py-16 transition-colors duration-300 sm:py-20 ${
        muted ? 'bg-[#F5F3EF] dark:bg-[#14141F]' : 'bg-[#FCFBF8] dark:bg-[#0F0F1A]'
      }`}
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <h2 className="text-balance text-[28px] font-semibold leading-[1.1] tracking-[-0.045em] text-[#111111] sm:text-[36px] dark:text-white">
          {heading}
        </h2>
        {intro ? (
          <p className="mt-5 text-[15px] leading-[1.75] text-black/65 dark:text-white/65">{intro}</p>
        ) : null}
        <ul className="mt-6 space-y-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-[18px] border border-black/[0.06] bg-white p-4 text-[14px] leading-6 text-black/70 dark:border-white/[0.08] dark:bg-[#1B1B29] dark:text-white/70"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FDE7CE]">
                <Check className="h-3 w-3 text-[#B96A0A]" aria-hidden />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqSection({ faqs, muted }: { faqs: Faq[]; muted?: boolean }) {
  return (
    <section
      className={`py-16 transition-colors duration-300 sm:py-20 ${
        muted ? 'bg-[#F5F3EF] dark:bg-[#14141F]' : 'bg-[#FCFBF8] dark:bg-[#0F0F1A]'
      }`}
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/40 dark:text-white/40">FAQ</p>
        <h2 className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.045em] text-[#111111] sm:text-[36px] dark:text-white">
          Frequently asked questions
        </h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[18px] border border-black/[0.07] bg-white p-5 dark:border-white/[0.08] dark:bg-[#1B1B29]"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="mt-0.5 h-4 w-4 shrink-0 text-black/45 transition-transform duration-200 group-open:rotate-45 dark:text-white/45"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-[14px] leading-[1.7] text-black/60 dark:text-white/60">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({ heading = 'Keep exploring', links }: { heading?: string; links: readonly SiteLink[] }) {
  return (
    <section className="bg-[#FCFBF8] py-16 transition-colors duration-300 sm:py-20 dark:bg-[#0F0F1A]">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <h2 className="text-[24px] font-semibold tracking-[-0.04em] text-[#111111] sm:text-[30px] dark:text-white">
          {heading}
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-start justify-between gap-4 rounded-[20px] border border-black/[0.07] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)] dark:border-white/[0.08] dark:bg-[#1B1B29]"
            >
              <span>
                <span className="block text-[15px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                  {link.label}
                </span>
                <span className="mt-1 block text-[12px] leading-5 text-black/50 dark:text-white/50">{link.blurb}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-black/40 transition-transform group-hover:translate-x-0.5 dark:text-white/40" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="bg-[#F5F3EF] px-5 py-16 transition-colors duration-300 sm:px-8 sm:py-20 dark:bg-[#14141F]">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#111111] dark:border-white/[0.1]">
        <div className="relative grid lg:grid-cols-[1.35fr_0.65fr]">
          <div className="px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">Start today</p>
            <h2 className="mt-5 max-w-[620px] text-balance text-[32px] font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-[44px]">
              {heading}
            </h2>
            <p className="mt-5 max-w-[540px] text-[14px] leading-6 text-white/60">{body}</p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {['14-day free trial', 'No credit card', 'Setup in minutes'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[11px] font-medium text-white/60">
                  <Check className="h-3.5 w-3.5 text-[#8BD5A8]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] px-6 py-10 sm:px-10 lg:flex lg:flex-col lg:justify-center lg:border-l lg:border-t-0">
            <div className="flex flex-col gap-3">
              <Link
                href="/signup"
                className="group inline-flex h-[50px] w-full items-center justify-between rounded-full bg-[var(--brand-orange)] px-5 text-[12px] font-bold text-[#111111] transition-colors duration-200 hover:bg-[var(--brand-orange-hover)]"
              >
                <span>Start free trial</span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#111111] text-white">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-[50px] w-full items-center justify-center rounded-full border border-white/[0.14] text-[12px] font-semibold text-white/80 transition-colors hover:border-white/25 hover:bg-white/[0.05] hover:text-white"
              >
                Book a personalised demo
              </Link>
            </div>
            <p className="mt-5 text-[10px] leading-4 text-white/40">
              No long-term commitment. Talk to our team whenever you need help getting started.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
