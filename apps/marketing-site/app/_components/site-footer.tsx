// apps/marketing-site/app/_components/site-footer.tsx
// Shared footer: brand, socials and links to every public page.

import Image from 'next/image';
import Link from 'next/link';
import { COMPARE_LINKS, FEATURE_LINKS, PRICING_LINK, SOLUTION_LINKS } from '../_lib/site-links';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tekktopia/', icon: LinkedInIcon },
  { label: 'X', href: 'https://x.com/tekktopialtd/', icon: XIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/tekktopia/', icon: InstagramIcon },
];

const COLUMNS = [
  { heading: 'Features', links: FEATURE_LINKS },
  { heading: 'Solutions', links: SOLUTION_LINKS },
  {
    heading: 'Company',
    links: [
      ...COMPARE_LINKS,
      PRICING_LINK,
      { href: '/contact', label: 'Book a demo', blurb: '' },
      { href: '/signup', label: 'Start free trial', blurb: '' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.06] bg-[#FCFBF8] transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#0F0F1A]">
      <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[290px]">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Topiadesk home">
              <Image src="/icons/icon.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
              <span className="text-[16px] font-bold tracking-[-0.03em] text-[#111111] dark:text-white">
                Topiadesk
              </span>
            </Link>

            <p className="mt-4 text-[11px] leading-5 text-black/45 dark:text-white/45">
              Customer support and CRM software for African businesses. Made in Lagos by Tekktopia
              Limited.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map(({ label, href, icon: SocialIcon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-black/[0.08] bg-white text-black/45 transition-colors hover:border-[var(--brand-orange)] hover:text-[var(--brand-orange-active)] dark:border-white/[0.12] dark:bg-[#1B1B29] dark:text-white/50 dark:hover:text-[var(--brand-orange)]"
                >
                  <SocialIcon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <a
              href="https://www.tekktopia.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Powered by Tekktopia"
              className="mt-6 inline-flex items-center gap-2 opacity-90 transition-opacity hover:opacity-100"
            >
              <span className="text-[10px] font-medium text-black/35 dark:text-white/40">Powered by</span>
              <span className="inline-flex rounded-md dark:bg-white/95 dark:px-1.5 dark:py-1">
                <Image src="/tekktopia-logo.png" alt="Tekktopia" width={90} height={35} className="h-10 w-auto" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.heading}>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.13em] text-black/45 dark:text-white/45">
                  {column.heading}
                </p>

                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[11px] font-medium text-black/45 transition hover:text-black dark:text-white/45 dark:hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-black/[0.06] pt-6 text-[9px] text-black/35 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08] dark:text-white/35">
          <span>&copy; {new Date().getFullYear()} Tekktopia Ltd. All rights reserved.</span>
          <span>Built for support teams that care about the experience.</span>
        </div>
      </div>
    </footer>
  );
}
