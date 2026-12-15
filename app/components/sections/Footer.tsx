'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import { FadeInView } from '../ui/MotionPrimitives';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/amrisabilly',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/amri-sabilly-1a2a44319/',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'X / Twitter',
    url: 'https://x.com/queenbee973569',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    url: 'mailto:amrsabill@gmail.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export default function Footer() {
  const common = useTranslations('common');
  const nav = useTranslations('nav');
  const contact = useTranslations('contact');
  const hero = useTranslations('hero');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-white pt-14 pb-8">
      <Container>
        <FadeInView className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Left Column: Short Note + Brand Mark */}
            <div className="flex flex-col justify-between gap-6 md:col-span-5">
              <p className="max-w-sm text-sm leading-relaxed text-[#475569]">
                {hero('tagline')}
              </p>

              <Link href="/" className="inline-flex items-center gap-3 w-fit">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white shadow-xs">
                  AS
                </span>
                <span className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                  Amri Sabilly
                </span>
              </Link>
            </div>

            {/* Middle Columns: Navigation & Quick Links */}
            <div className="grid grid-cols-2 gap-8 md:col-span-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Portfolio
                </p>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                  <li>
                    <Link href="/#about" className="transition-colors hover:text-[#2563EB]">
                      {nav('about')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/#skills" className="transition-colors hover:text-[#2563EB]">
                      {nav('skills')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/#projects" className="transition-colors hover:text-[#2563EB]">
                      {nav('projects')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/#certificates" className="transition-colors hover:text-[#2563EB]">
                      {nav('certificates')}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Connect
                </p>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                  <li>
                    <Link href="/#experience" className="transition-colors hover:text-[#2563EB]">
                      {nav('experience')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact" className="transition-colors hover:text-[#2563EB]">
                      {nav('contact')}
                    </Link>
                  </li>
                  <li>
                    <a
                      href="/CV_AMRISABILLY.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      {common('resume')} ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:amrsabill@gmail.com"
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      {contact('emailMe')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Circular Dark Social Media Buttons */}
            <div className="md:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                {contact('platforms')}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    aria-label={link.name}
                    title={link.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB]"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#64748B]">
                {contact('location')}
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6 sm:flex-row">
            <p className="text-xs text-[#64748B]">
              © {currentYear} Amri Sabilly. All rights reserved.
            </p>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <span>{common('backToTop')}</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </FadeInView>
      </Container>
    </footer>
  );
}
