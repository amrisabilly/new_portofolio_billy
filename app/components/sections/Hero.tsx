'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { useTranslations } from 'next-intl';
import { EASE_SMOOTH, SectionPillBadge, useAllowParallax } from '../ui/MotionPrimitives';

const coreStack = ['Next.js', 'Laravel', 'Flutter', 'TypeScript'];

export default function Hero() {
  const t = useTranslations('hero');
  const common = useTranslations('common');
  const contact = useTranslations('contact');
  const about = useTranslations('about');

  const sectionRef = useRef<HTMLElement>(null);
  const allowParallax = useAllowParallax();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax layers on desktop/tablet only (0 when reduced motion or mobile)
  const beamY = useTransform(scrollYProgress, [0, 1], [0, allowParallax ? 80 : 0]);
  const cubeLeftY = useTransform(scrollYProgress, [0, 1], [0, allowParallax ? -70 : 0]);
  const cubeRightY = useTransform(scrollYProgress, [0, 1], [0, allowParallax ? 90 : 0]);
  const dockY = useTransform(scrollYProgress, [0, 1], [0, allowParallax ? -24 : 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="bg-white px-2.5 pt-2.5 pb-6 sm:px-4 sm:pt-4 lg:px-6 lg:pt-5"
    >
      <div className="bg-blue-showcase relative mx-auto max-w-[1440px] overflow-hidden rounded-[24px] sm:rounded-[32px] pt-22 pb-0 sm:pt-26 lg:pt-28 shadow-[0_24px_60px_rgba(37,99,235,0.18)]">
        {/* Diagonal Light Beams (Parallax layer 1) */}
        <motion.div
          style={{ y: beamY }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-32 left-1/2 h-[540px] w-[260px] -translate-x-1/2 rotate-[24deg] bg-gradient-to-b from-white/35 via-white/10 to-transparent blur-2xl" />
          <div className="absolute -top-24 left-[18%] h-[460px] w-[140px] rotate-[28deg] bg-gradient-to-b from-white/25 to-transparent blur-xl" />
          <div className="absolute -top-20 right-[16%] h-[480px] w-[160px] -rotate-[22deg] bg-gradient-to-b from-white/25 to-transparent blur-xl" />
        </motion.div>

        {/* Translucent Geometric 3D Blocks on Edges (Parallax layer 2) */}
        <motion.div
          style={{ y: cubeLeftY }}
          className="pointer-events-none absolute bottom-12 -left-10 hidden h-56 w-56 rotate-[-18deg] rounded-3xl border border-white/25 bg-white/10 backdrop-blur-[2px] md:block"
          aria-hidden="true"
        />
        <motion.div
          style={{ y: cubeRightY }}
          className="pointer-events-none absolute bottom-16 -right-10 hidden h-64 w-64 rotate-[20deg] rounded-3xl border border-white/25 bg-white/10 backdrop-blur-[2px] md:block"
          aria-hidden="true"
        />

        {/* Centered Hero Content (never hidden/delayed on first paint) */}
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <SectionPillBadge
              variant="glass"
              label={contact('available')}
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <span>{t('location')}</span>
            </span>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100 sm:text-sm">
            {t('greeting')}
          </p>

          <h1 className="mt-2 text-[27px] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] leading-[1.14]">
            <span className="block">Amri Sabilly</span>
            <span className="mt-1.5 inline-flex items-center justify-center gap-2 sm:gap-3">
              <span className="inline-flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/20 shadow-inner backdrop-blur-md">
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 4l2-14"
                  />
                </svg>
              </span>
              <span className="whitespace-nowrap">{t('role')}</span>
            </span>
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-blue-50/95 sm:text-base lg:text-[17px]">
            {t('tagline')}
          </p>

          {/* Centered Glass Pill Action Bar matching reference */}
          <div className="mx-auto mt-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/35 bg-white/20 p-1.5 backdrop-blur-md shadow-[0_12px_32px_rgba(15,23,42,0.12)] sm:flex-nowrap">
            <a
              href="/CV_AMRISABILLY.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/15"
            >
              <span>{common('resume')}</span>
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
                  d="M10 3v9m0 0l-3.5-3.5M10 12l3.5-3.5M4 15.5h12"
                />
              </svg>
            </a>

            <Link
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium text-blue-50 transition-colors duration-200 hover:bg-white/15 hover:text-white"
            >
              {common('getInTouch')}
            </Link>

            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] py-2 pl-2.5 pr-4 text-xs sm:text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B]"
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
                    d="M4 10h12m0 0l-4-4m4 4l-4 4"
                  />
                </svg>
              </span>
              <span>{common('viewProjects')}</span>
            </Link>
          </div>
        </div>

        {/* Bottom 3-Card Floating Dock matching reference hero bottom showcase */}
        <motion.div
          style={{ y: dockY }}
          className="relative z-10 mx-auto mt-10 max-w-5xl px-4 sm:mt-12 sm:px-8"
        >
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12 md:gap-5">
            {/* Left Flanking Card: Core Stack & Experience */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_SMOOTH }}
              className="order-2 rounded-t-2xl rounded-b-xl md:rounded-b-none border border-white/60 bg-white/92 p-4 sm:p-5 text-left shadow-[0_20px_45px_rgba(15,23,42,0.14)] backdrop-blur-md md:order-1 md:col-span-4"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
                    </svg>
                  </span>
                  Core Tech Stack
                </span>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#2563EB]">
                  2+ {about('yearsExp')}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs">
                <span className="font-medium text-[#475569]">Web & Mobile</span>
                <span className="font-bold text-[#2563EB]">Full-Stack</span>
              </div>
            </motion.div>

            {/* Center Tallest Card: Portrait & Identity */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="order-1 rounded-t-3xl rounded-b-2xl md:rounded-b-none border border-white/80 bg-white p-3.5 sm:p-4 shadow-[0_24px_55px_rgba(15,23,42,0.18)] md:order-2 md:col-span-4"
            >
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                    AS
                  </span>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold text-[#0F172A]">Amri Sabilly</p>
                    <p className="text-[11px] text-[#64748B]">{t('location')}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[10px] font-semibold text-[#2563EB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  Active
                </span>
              </div>

              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#EFF6FF]">
                <Image
                  src="/test.webp"
                  alt="Amri Sabilly"
                  fill
                  priority
                  fetchPriority="high"
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 90vw, 320px"
                />
              </div>
            </motion.div>

            {/* Right Flanking Card: Projects & Clients Summary */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_SMOOTH }}
              className="order-3 rounded-t-2xl rounded-b-xl md:rounded-b-none border border-white/60 bg-white/92 p-4 sm:p-5 text-left shadow-[0_20px_45px_rgba(15,23,42,0.14)] backdrop-blur-md md:col-span-4"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
                    </svg>
                  </span>
                  <span className="text-xs font-bold text-[#0F172A]">Selected Output</span>
                </div>
                <span className="text-[11px] font-mono text-[#64748B]">2023–2026</span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-[#F8FAFC] p-3">
                  <p className="text-xl font-extrabold text-[#0F172A]">8+</p>
                  <p className="text-[11px] font-medium text-[#64748B]">{about('projects')}</p>
                </div>
                <div className="rounded-xl bg-[#EFF6FF] p-3">
                  <p className="text-xl font-extrabold text-[#2563EB]">3+</p>
                  <p className="text-[11px] font-medium text-[#475569]">{about('clients')}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <Link
                  href="#projects"
                  className="font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  {common('viewProjects')} →
                </Link>
                <Link
                  href="#contact"
                  className="font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  {common('getInTouch')}
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
