// apps/marketing-site/app/_components/site-header.tsx
// The floating pill navigation shared by the home page and every content page.

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { HandDrawnUnderline } from './hand-drawn-underline';
import { ThemeToggle } from './theme-toggle';
import {
  COMPARE_LINKS,
  FEATURE_LINKS,
  PRICING_LINK,
  SOLUTION_LINKS,
  type SiteLink,
} from '../_lib/site-links';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const MotionLink = motion.create(Link);

export function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Topiadesk home">
      <Image
        src="/icons/icon.png"
        alt=""
        width={32}
        height={32}
        priority
        className="h-8 w-8 object-contain"
      />

      <span className="text-[16px] font-bold tracking-[-0.03em] text-[#111111] dark:text-white">
        Topiadesk
      </span>
    </Link>
  );
}

function DropdownLink({ link }: { link: SiteLink }) {
  return (
    <Link
      href={link.href}
      className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--brand-orange-soft)] dark:hover:bg-white/[0.06]"
    >
      <span className="block text-[13px] font-semibold text-black dark:text-white">{link.label}</span>
      <span className="mt-0.5 block text-[11px] leading-4 text-black/45 dark:text-white/45">
        {link.blurb}
      </span>
    </Link>
  );
}

function NavDropdown({
  label,
  groups,
  wide,
}: {
  label: string;
  groups: Array<{ heading: string; links: readonly SiteLink[] }>;
  wide?: boolean;
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        className="flex items-center gap-1 text-[13px] font-medium text-black/65 transition hover:text-black dark:text-white/60 dark:hover:text-white"
      >
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180" />
      </button>

      <div
        className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
          wide ? 'w-[560px]' : 'w-[300px]'
        }`}
      >
        <div
          className={`grid gap-3 rounded-2xl border border-black/[0.07] bg-white p-3 shadow-[0_16px_44px_rgba(0,0,0,0.14)] dark:border-white/[0.1] dark:bg-[#1B1B29] ${
            wide ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {groups.map((group) => (
            <div key={group.heading} className={wide && groups.length === 1 ? 'col-span-2' : undefined}>
              <p className="px-3 pb-1 pt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black/35 dark:text-white/35">
                {group.heading}
              </p>
              <div className={wide && groups.length === 1 ? 'grid grid-cols-2' : undefined}>
                {group.links.map((link) => (
                  <DropdownLink key={link.href} link={link} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const groups = [
    { heading: 'Features', links: FEATURE_LINKS },
    { heading: 'Solutions', links: SOLUTION_LINKS },
    { heading: 'Compare', links: COMPARE_LINKS },
  ];

  return (
    <div className="absolute inset-x-3 top-full mt-2 max-h-[calc(100vh-96px)] overflow-y-auto rounded-[24px] border border-black/[0.08] bg-white p-4 shadow-[0_16px_44px_rgba(0,0,0,0.16)] sm:inset-x-4 lg:hidden dark:border-white/[0.12] dark:bg-[#1B1B29]">
      {groups.map((group) => (
        <div key={group.heading} className="mb-3">
          <p className="px-2 pb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black/35 dark:text-white/35">
            {group.heading}
          </p>
          <ul>
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  className="block rounded-xl px-2 py-2 text-[14px] font-medium text-black/75 hover:bg-black/[0.04] dark:text-white/75 dark:hover:bg-white/[0.06]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="flex flex-col gap-1 border-t border-black/[0.06] pt-3 dark:border-white/[0.08]">
        <Link
          href={PRICING_LINK.href}
          onClick={onNavigate}
          className="block rounded-xl px-2 py-2 text-[14px] font-medium text-black/75 hover:bg-black/[0.04] dark:text-white/75 dark:hover:bg-white/[0.06]"
        >
          {PRICING_LINK.label}
        </Link>
        <Link
          href="/contact"
          onClick={onNavigate}
          className="block rounded-xl px-2 py-2 text-[14px] font-medium text-black/75 hover:bg-black/[0.04] dark:text-white/75 dark:hover:bg-white/[0.06]"
        >
          Book a demo
        </Link>
        <div className="flex items-center justify-between px-2 py-2 sm:hidden">
          <span className="text-[13px] font-medium text-black/55 dark:text-white/55">Theme</span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const delta = latest - lastScrollY.current;

    if (latest < 90 || menuOpen) {
      setHidden(false);
    } else if (delta > 4) {
      setHidden(true);
    } else if (delta < -4) {
      setHidden(false);
    }

    lastScrollY.current = latest;
  });

  return (
    <motion.header
      className="sticky top-0 z-50 px-3 pt-3 sm:px-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -120 : 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
    >
      <div className="relative mx-auto flex h-[58px] max-w-[980px] items-center justify-between rounded-full border border-black/[0.08] bg-white/95 pl-5 pr-3 shadow-[0_10px_35px_rgba(0,0,0,0.14)] backdrop-blur-md transition-colors duration-300 dark:border-white/[0.12] dark:bg-[#1B1B29]/95">
        <BrandMark />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          <NavDropdown label="Features" wide groups={[{ heading: 'Features', links: FEATURE_LINKS }]} />
          <NavDropdown
            label="Solutions"
            groups={[
              { heading: 'Solutions', links: SOLUTION_LINKS },
              { heading: 'Compare', links: COMPARE_LINKS },
            ]}
          />
          <Link
            href={PRICING_LINK.href}
            className="text-[13px] font-medium text-black/65 transition hover:text-black dark:text-white/60 dark:hover:text-white"
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex">
            <ThemeToggle />
          </span>

          <MotionLink
            href="/contact"
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.96 }}
            className="relative hidden text-[12px] font-semibold text-black/75 transition-colors hover:text-black sm:block dark:text-white/70 dark:hover:text-white"
          >
            Book a demo
            <HandDrawnUnderline
              trigger="hover"
              color="#F5901F"
              strokeWidth={4}
              className="pointer-events-none absolute -bottom-1.5 left-0 h-[6px] w-full"
            />
          </MotionLink>

          <MotionLink
            href="/signup"
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-[var(--brand-orange)] px-4 py-2.5 text-[12px] font-semibold text-[#111111] shadow-[0_5px_15px_rgba(245,144,31,0.35)] transition-colors duration-200 hover:bg-[var(--brand-orange-hover)] sm:px-5"
          >
            Get started
          </MotionLink>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/[0.1] text-black/70 lg:hidden dark:border-white/[0.14] dark:text-white/75"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? <MobileMenu onNavigate={() => setMenuOpen(false)} /> : null}
    </motion.header>
  );
}
