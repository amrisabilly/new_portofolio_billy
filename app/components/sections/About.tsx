'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import { EASE_SMOOTH, FadeInView, SectionPillBadge } from '../ui/MotionPrimitives';

type TabKey = 'pillars' | 'story' | 'stack';

const pillarMeta = [
  {
    key: 'fullstack',
    tag: 'Next.js • Laravel',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 4l2-14" />
      </svg>
    ),
  },
  {
    key: 'mobile',
    tag: 'Flutter • Kotlin',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path strokeLinecap="round" d="M11 18h2" />
      </svg>
    ),
  },
  {
    key: 'frontend',
    tag: 'Tailwind • UI',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path strokeLinecap="round" d="M8 20h8M12 18v2" />
      </svg>
    ),
  },
  {
    key: 'security',
    tag: 'Cloud • CI/CD',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5l1.7 1.7 3.6-3.7" />
      </svg>
    ),
  },
] as const;

const skillGroups = [
  { key: 'frontend', items: ['React', 'Next.js', 'Laravel Blade', 'Tailwind CSS', 'TypeScript'] },
  { key: 'backend', items: ['Node.js', 'Python', 'Laravel API', 'REST API', 'MySQL'] },
  { key: 'mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Git & CI/CD', 'Termius'] },
] as const;

export default function About() {
  const t = useTranslations('about');
  const skillsT = useTranslations('skills');
  const [activeTab, setActiveTab] = useState<TabKey>('pillars');
  const [featuredIndex, setFeaturedIndex] = useState<number>(1);

  const stats = [
    { value: '2+', label: t('yearsExp') },
    { value: '8+', label: t('projects') },
    { value: '3+', label: t('clients') },
  ];

  // Build 3 visible showcase cards depending on active tab
  const cards =
    activeTab === 'pillars'
      ? pillarMeta.slice(0, 3).map((item, idx) => ({
          id: item.key,
          badge: item.tag,
          title: t(`pillars.${item.key}.title`),
          description: t(`pillars.${item.key}.description`),
          footerLeft: idx === 1 ? 'Cross-Platform' : idx === 0 ? 'Web & API' : 'UI Systems',
          icon: item.icon,
        }))
      : activeTab === 'story'
        ? [
            {
              id: 'story-1',
              badge: stats[0].value + ' ' + stats[0].label,
              title: 'Information Systems',
              description: t('paragraph1'),
              footerLeft: 'UPN Veteran Yogyakarta',
              icon: pillarMeta[0].icon,
            },
            {
              id: 'story-2',
              badge: stats[1].value + ' ' + stats[1].label,
              title: 'Full-Stack & Mobile',
              description: t('paragraph2'),
              footerLeft: 'Production Systems',
              icon: pillarMeta[1].icon,
            },
            {
              id: 'story-3',
              badge: stats[2].value + ' ' + stats[2].label,
              title: 'Community & Impact',
              description: t('paragraph3'),
              footerLeft: 'Team Collaboration',
              icon: pillarMeta[3].icon,
            },
          ]
        : skillGroups.map((group, idx) => ({
            id: group.key,
            badge: `0${idx + 1}`,
            title: skillsT(`categories.${group.key}`),
            description: group.items.join(' • '),
            footerLeft: `${group.items.length} Core Tools`,
            icon: pillarMeta[idx].icon,
          }));

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24"
    >
      {/* Subtle Grid Pattern Behind Band 3 Showcase */}
      <div
        className="bg-soft-grid pointer-events-none absolute inset-x-0 top-24 bottom-8 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Centered Header matching Reference Band 3 */}
        <FadeInView className="mx-auto max-w-2xl text-center">
          <SectionPillBadge label={t('badge')} />

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-[1.15]">
            {t('title')}{' '}
            <span className="text-[#2563EB]">{t('titleAccent')}</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
            {t('paragraph1')}
          </p>

          {/* Reference-style 3-Tab Segmented Pill Bar */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1 shadow-2xs">
            {(
              [
                { id: 'pillars', label: 'Engineering' },
                { id: 'story', label: t('badge') },
                { id: 'stack', label: skillsT('badge') },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setFeaturedIndex(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#2563EB] shadow-xs border border-[#E2E8F0]'
                      : 'text-[#64748B] hover:text-[#0F172A] border border-transparent'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </FadeInView>

        {/* 3-Card Featured Showcase (Center Card Elevated Blue Gradient) */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-stretch gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {cards.map((card, idx) => {
            const isHighlighted = idx === featuredIndex;
            return (
              <motion.div
                key={`${activeTab}-${card.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_SMOOTH }}
                onClick={() => setFeaturedIndex(idx)}
                className={`group relative flex cursor-pointer flex-col justify-between rounded-[24px] border p-6 sm:p-7 transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-blue-showcase border-[#3B82F6] text-white shadow-[0_24px_55px_rgba(37,99,235,0.26)] md:-translate-y-3'
                    : 'border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_12px_30px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:border-[#93C5FD]'
                }`}
              >
                <div>
                  {/* Top Icon Circle */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                        isHighlighted
                          ? 'bg-white text-[#2563EB] shadow-sm'
                          : 'bg-[#2563EB] text-white'
                      }`}
                    >
                      {card.icon}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isHighlighted
                          ? 'bg-white/20 text-white backdrop-blur-sm'
                          : 'bg-[#EFF6FF] text-[#2563EB]'
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  {/* Card Title & Copy */}
                  <h3
                    className={`mt-6 text-xl font-bold tracking-tight ${
                      isHighlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isHighlighted ? 'text-blue-50/95' : 'text-[#475569]'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Bottom Meta Bar matching reference card footer */}
                <div
                  className={`mt-6 flex items-center justify-between border-t pt-4 text-xs font-semibold ${
                    isHighlighted
                      ? 'border-white/25 text-white'
                      : 'border-[#E2E8F0] text-[#475569]'
                  }`}
                >
                  <span>{card.footerLeft}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${
                      isHighlighted
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact 4th Pillar + Real Metrics Strip underneath */}
        <FadeInView delay={0.12} className="mx-auto mt-8 max-w-5xl">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 sm:p-5 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-3.5 lg:col-span-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                {pillarMeta[3].icon}
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  {t('pillars.security.title')}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  {t('pillars.security.description')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 lg:col-span-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-center"
                >
                  <p className="text-lg sm:text-xl font-extrabold text-[#2563EB]">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeInView>
      </Container>
    </section>
  );
}
