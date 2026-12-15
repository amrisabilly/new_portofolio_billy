'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { FadeInView } from '../ui/MotionPrimitives';
import Container from '../ui/Container';

const trustedOrganizations = [
  { name: 'Naga Cargo (JNE Cargo)', type: 'Logistics' },
  { name: 'PT Berbinar Insightful', type: 'Psychology Tech' },
  { name: 'Himasisfo UPNYK', type: 'Community' },
  { name: 'UPN Veteran Yogyakarta', type: 'Academic' },
  { name: 'Alibaba Cloud', type: 'Certified' },
  { name: 'Dicoding Indonesia', type: 'Training' },
  { name: 'Digital Talent Scholarship', type: 'FGA Komdigi' },
];

const techChips = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Laravel', category: 'Backend' },
  { name: 'PHP', category: 'Backend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'REST API', category: 'Backend' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'Dart', category: 'Mobile' },
  { name: 'Kotlin', category: 'Mobile' },
  { name: 'MySQL', category: 'Data' },
  { name: 'Git & CI/CD', category: 'DevOps' },
  { name: 'Figma', category: 'Design' },
];

export default function Skills() {
  const t = useTranslations('skills');

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-white py-12 md:py-16"
    >
      <Container>
        <FadeInView className="text-center">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl md:text-[28px]">
            {t('title')}{' '}
            <span className="text-[#2563EB]">{t('titleAccent')}</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#64748B]">
            {t('description')}
          </p>
        </FadeInView>
      </Container>

      {/* Band 2 Reference-Style Horizontal Pill Strip with Soft Side Fades */}
      <div
        className="relative mx-auto mt-8 max-w-[1380px] overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        {/* Row 1: Real Organizations & Credentials (Flowing Strip) */}
        <div className="flex w-max animate-flow-marquee gap-3 py-1.5">
          {[...trustedOrganizations, ...trustedOrganizations].map((org, idx) => (
            <div
              key={`${org.name}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-[#93C5FD]"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFF6FF] text-[10px] font-bold text-[#2563EB]"
                aria-hidden="true"
              >
                {org.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                {org.name}
              </span>
              <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-medium text-[#64748B]">
                {org.type}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Tech Stack Pills (Clean Accessible Grid/Wrap) */}
      <Container>
        <FadeInView delay={0.08} className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {techChips.map((chip) => (
            <span
              key={chip.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#334155] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>{chip.name}</span>
            </span>
          ))}
        </FadeInView>
      </Container>
    </section>
  );
}
