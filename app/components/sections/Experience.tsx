'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import { EASE_SMOOTH, FadeInView, SectionPillBadge } from '../ui/MotionPrimitives';

const experiences = [
  {
    key: 'naga',
    shortLabel: 'Courier Tracking',
    achievements: ['achievement1', 'achievement2', 'achievement3'],
    technologies: ['Flutter', 'Dart', 'Laravel', 'REST API', 'MySQL'],
  },
  {
    key: 'berbinar',
    shortLabel: 'PT Berbinar',
    achievements: ['achievement1', 'achievement2', 'achievement3'],
    technologies: ['Laravel', 'PHP', 'CI/CD', 'GitHub Workflow', 'Termius'],
  },
  {
    key: 'community',
    shortLabel: 'Himasisfo Vice Chair',
    achievements: ['achievement1', 'achievement2', 'achievement3'],
    technologies: ['Laravel', 'Inertia.js', 'MySQL', 'Team Leadership'],
  },
  {
    key: 'frontend',
    shortLabel: 'Himasisfo Frontend',
    achievements: ['achievement1', 'achievement2', 'achievement3'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
] as const;

export default function Experience() {
  const t = useTranslations('experience');
  const [activeIdx, setActiveIdx] = useState(0);

  const activeExp = experiences[activeIdx];
  const leftNodes = [experiences[0], experiences[2]];
  const rightNodes = [experiences[1], experiences[3]];

  const renderNode = (exp: (typeof experiences)[number], idx: number, align: 'left' | 'right') => {
    const isActive = idx === activeIdx;
    return (
      <motion.button
        key={exp.key}
        type="button"
        onClick={() => setActiveIdx(idx)}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_SMOOTH }}
        className={`relative w-full text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
          isActive
            ? 'border-[#2563EB] bg-white shadow-[0_14px_34px_rgba(37,99,235,0.14)] ring-2 ring-[#DBEAFE]'
            : 'border-[#E2E8F0] bg-white/95 shadow-[0_6px_20px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-[#93C5FD]'
        }`}
      >
        {/* Connector Line to Center Hub on Desktop */}
        <span
          className={`pointer-events-none absolute top-1/2 hidden h-px w-8 bg-[#CBD5E1] lg:block ${
            align === 'left' ? '-right-8' : '-left-8'
          }`}
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-xs font-bold text-[#2563EB]">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold ${
              isActive
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F8FAFC] text-[#64748B]'
            }`}
          >
            {t(`jobs.${exp.key}.period`)}
          </span>
        </div>

        <p className="mt-2.5 text-sm font-bold text-[#0F172A]">
          {t(`jobs.${exp.key}.role`)}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
          {t(`jobs.${exp.key}.company`)}
        </p>
      </motion.button>
    );
  };

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24"
    >
      <Container>
        {/* Centered Header matching Reference Band 5 */}
        <FadeInView className="mx-auto max-w-2xl text-center">
          <SectionPillBadge label={t('badge')} />

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-[1.15]">
            {t('title')}{' '}
            <span className="text-[#2563EB]">{t('titleAccent')}</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
            {t('description')}
          </p>
        </FadeInView>

        {/* Reference-Style Hub-and-Spoke Diagram */}
        <div className="mx-auto mt-12 max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Satellite Nodes (Work Experience 1 & 3) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:gap-8">
              {renderNode(leftNodes[0], 0, 'left')}
              {renderNode(leftNodes[1], 2, 'left')}
            </div>

            {/* Central Elevated Hub Card (Selected Experience Details + Education Foundation) */}
            <FadeInView delay={0.08} className="lg:col-span-6">
              <div className="relative rounded-[26px] border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                {/* Active Experience Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                      {String(activeIdx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[#0F172A]">
                        {t(`jobs.${activeExp.key}.role`)}
                      </p>
                      <p className="text-xs font-semibold text-[#2563EB]">
                        {t(`jobs.${activeExp.key}.company`)}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-mono font-semibold text-[#2563EB]">
                    {t(`jobs.${activeExp.key}.period`)}
                  </span>
                </div>

                {/* Active Role Description */}
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {t(`jobs.${activeExp.key}.description`)}
                </p>

                {/* Achievements */}
                <ul className="mt-4 space-y-2">
                  {activeExp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{t(`jobs.${activeExp.key}.${achievement}`)}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeExp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#334155]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Dual Summary Sub-Cards matching Reference Center Card */}
                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {t('education')}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F172A]">
                      {t('educationItems.bachelor.degree')}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {t('educationItems.bachelor.institution')}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {t('educationItems.bachelor.period')}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                      {t('educationItems.bachelor.details')}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInView>

            {/* Right Satellite Nodes (Work Experience 2 & 4) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:gap-8">
              {renderNode(rightNodes[0], 1, 'right')}
              {renderNode(rightNodes[1], 3, 'right')}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
