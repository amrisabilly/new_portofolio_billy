'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import {
  FadeInView,
  SectionPillBadge,
  useAllowParallax,
} from '../ui/MotionPrimitives';

export default function Contact() {
  const t = useTranslations('contact');
  const common = useTranslations('common');

  const sectionRef = useRef<HTMLElement>(null);
  const allowParallax = useAllowParallax();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const beamY = useTransform(scrollYProgress, [0, 1], [-40, allowParallax ? 40 : -40]);
  const blockLeftY = useTransform(scrollYProgress, [0, 1], [30, allowParallax ? -40 : 30]);
  const blockRightY = useTransform(scrollYProgress, [0, 1], [-30, allowParallax ? 40 : -30]);

  const highlights = [t('highlight1'), t('highlight2'), t('highlight3')];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-24 bg-white py-12 md:py-20"
    >
      <Container>
        <FadeInView>
          <div className="bg-blue-showcase relative mx-auto max-w-6xl overflow-hidden rounded-[26px] sm:rounded-[32px] px-6 py-14 text-center shadow-[0_24px_60px_rgba(37,99,235,0.22)] sm:px-10 sm:py-16 lg:py-20">
            {/* Diagonal Light Beams (Parallax) */}
            <motion.div
              style={{ y: allowParallax ? beamY : 0 }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute -top-24 left-1/2 h-[420px] w-[220px] -translate-x-1/2 rotate-[24deg] bg-gradient-to-b from-white/30 via-white/10 to-transparent blur-2xl" />
              <div className="absolute -top-16 right-[18%] h-[360px] w-[140px] -rotate-[24deg] bg-gradient-to-b from-white/25 to-transparent blur-xl" />
            </motion.div>

            {/* Translucent 3D Geometric Blocks (Parallax) */}
            <motion.div
              style={{ y: allowParallax ? blockLeftY : 0 }}
              className="pointer-events-none absolute -bottom-10 -left-10 hidden h-44 w-44 rotate-[-18deg] rounded-3xl border border-white/25 bg-white/10 backdrop-blur-[2px] md:block"
              aria-hidden="true"
            />
            <motion.div
              style={{ y: allowParallax ? blockRightY : 0 }}
              className="pointer-events-none absolute -top-10 -right-10 hidden h-48 w-48 rotate-[20deg] rounded-3xl border border-white/25 bg-white/10 backdrop-blur-[2px] md:block"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <SectionPillBadge variant="glass" label={t('badge')} />

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] leading-[1.14]">
                {t('title')} {t('titleAccent')}
              </h2>

              <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-blue-50/95 sm:text-base">
                {t('description')}
              </p>

              {/* Reference-Style Glass Pill CTA Bar */}
              <div className="mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/20 p-2 backdrop-blur-md shadow-[0_12px_32px_rgba(15,23,42,0.14)] sm:flex-nowrap sm:rounded-full sm:p-1.5 sm:pl-4">
                <a
                  href="mailto:amrsabill@gmail.com"
                  className="truncate text-xs sm:text-sm font-medium text-white hover:underline"
                >
                  amrsabill@gmail.com
                </a>

                <a
                  href="mailto:amrsabill@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] py-2 pl-2.5 pr-4 text-xs sm:text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                    </svg>
                  </span>
                  <span>{t('sendMessage')}</span>
                </a>
              </div>

              {/* Highlights + Resume + Availability */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
                <a
                  href="/CV_AMRISABILLY.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/35 bg-white px-3 py-1 text-[11px] font-semibold text-[#2563EB] transition-colors hover:bg-blue-50"
                >
                  {common('resume')} ↗
                </a>
              </div>

              <p className="mt-4 text-xs text-blue-100/90">
                {t('location')} • {t('responseNote')}
              </p>
            </div>
          </div>
        </FadeInView>
      </Container>
    </section>
  );
}
