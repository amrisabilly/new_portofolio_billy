'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../logo.png';

export default function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/';
  const useHeroOverlay = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/#about', label: t('about') },
    { href: '/#skills', label: t('skills') },
    { href: '/#projects', label: t('projects') },
    { href: '/#certificates', label: t('certificates') },
    { href: '/#experience', label: t('experience') },
    { href: '/#contact', label: t('contact') },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7 sm:pt-5 pointer-events-none">
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <div
          className={`flex h-14 sm:h-16 items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
            useHeroOverlay
              ? 'border border-white/30 bg-[#1E40AF]/20 text-white backdrop-blur-md shadow-[0_8px_32px_rgba(15,23,42,0.1)]'
              : 'border border-[#E2E8F0] bg-white/92 text-[#0F172A] backdrop-blur-md shadow-[0_12px_32px_rgba(15,23,42,0.08)]'
          }`}
        >
          {/* Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src={logo}
              alt="Amri Sabilly"
              className="h-9 w-9 object-contain shadow-xs transition-transform duration-200 group-hover:scale-105"
            />
            <span className="flex flex-col leading-tight">
              <span
                className={`text-sm font-bold tracking-tight ${
                  useHeroOverlay ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Amri Sabilly
              </span>
              <span
                className={`text-[11px] font-medium ${
                  useHeroOverlay ? 'text-white/90' : 'text-[#2563EB]'
                }`}
              >
                Fullstack Developer
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  useHeroOverlay
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#475569] hover:text-[#2563EB]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSwitcher tone={useHeroOverlay ? 'dark' : 'light'} />

            {/* Dark Pill Resume CTA matching reference's top-right dark pill */}
            <a
              href="/CV_AMRISABILLY.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0F172A] py-1.5 pl-2 pr-3.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 14L14 6M8 6h6v6"
                  />
                </svg>
              </span>
              <span>{t('resume')}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0F172A] px-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1E293B] lg:hidden cursor-pointer"
              aria-label={t('menu')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="mt-2 rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 shadow-xl backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-[#E2E8F0] pt-3">
                <a
                  href="/CV_AMRISABILLY.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  <span>{t('resume')}</span>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 14L14 6M8 6h6v6"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
