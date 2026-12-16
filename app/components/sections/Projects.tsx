'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import Container from '../ui/Container';
import { activeProjects, getLocalizedProject } from '@/app/data/projects';
import {
  EASE_SMOOTH,
  FadeInView,
  SectionPillBadge,
  useAllowParallax,
} from '../ui/MotionPrimitives';

export default function Projects() {
  const t = useTranslations('projects');
  const common = useTranslations('common');
  const detail = useTranslations('detail');
  const locale = useLocale();

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const allowParallax = useAllowParallax();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-24, allowParallax ? 24 : -24]);

  const localizedProjects = activeProjects.map((project) => getLocalizedProject(project, locale));
  const featured = localizedProjects[selectedIdx] ?? localizedProjects[0];
  const gridProjects = showAll ? localizedProjects : localizedProjects.slice(0, 4);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative scroll-mt-24 overflow-hidden bg-[#F8FAFC]/70 py-16 md:py-24"
    >
      {/* Subtle Parallax Geometric Connector Grid */}
      <motion.div
        style={{ y: allowParallax ? bgParallaxY : 0 }}
        className="bg-soft-grid pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Centered Header matching Reference Band 4 */}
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

        {/* Project Switcher Pills */}
        <FadeInView delay={0.06} className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {localizedProjects.slice(0, 4).map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] shadow-2xs'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#93C5FD] hover:text-[#0F172A]'
                }`}
              >
                <span className="font-mono text-[11px] opacity-80">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="max-w-[160px] truncate">{item.title}</span>
              </button>
            );
          })}
        </FadeInView>

        {/* Reference-Style Wide Centered Showcase Card */}
        <FadeInView delay={0.1} className="relative mx-auto mt-7 max-w-4xl">
          {/* Decorative Thin Side Lines matching Reference Band 4 */}
          <div
            className="pointer-events-none absolute top-1/2 -left-16 hidden h-px w-16 bg-gradient-to-r from-transparent to-[#CBD5E1] lg:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-1/2 -right-16 hidden h-px w-16 bg-gradient-to-l from-transparent to-[#CBD5E1] lg:block"
            aria-hidden="true"
          />

          <motion.div
            key={featured.id}
            initial={{ opacity: 0.7, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_SMOOTH }}
            className="rounded-[26px] border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
          >
            {/* Card Header Row (like Reference Invoice Top Row) */}
            <div className="flex flex-col gap-3 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white shadow-xs">
                  {String(selectedIdx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                    {featured.title}
                  </h3>
                  <p className="text-xs font-medium text-[#64748B]">
                    {featured.category} • {featured.role}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-base sm:text-lg font-extrabold font-mono text-[#0F172A]">
                  {featured.year}
                </p>
                <p className="text-xs font-medium text-[#64748B]">
                  {featured.duration}
                </p>
              </div>
            </div>

            {/* Inner Showcase Grid: Mockup + Details */}
            <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              {/* Mockup Image */}
              <Link
                href={`/projects/${featured.id}`}
                className="group relative block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] lg:col-span-7"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {featured.mockups[0] ? (
                    <Image
                      src={featured.mockups[0]}
                      alt={featured.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 540px"
                    />
                  ) : null}
                </div>
              </Link>

              {/* Metadata & Tech */}
              <div className="space-y-4 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#475569]">
                  {featured.description}
                </p>

                {/* Reference-like Field Rows */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {detail('role')}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-bold text-[#0F172A]">
                      {featured.role}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {detail('category')}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-bold text-[#0F172A]">
                      {featured.category}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {t('techLabel')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#2563EB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Primary Blue CTA Bar matching Reference */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href={`/projects/${featured.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md"
              >
                <span>{common('viewDetails')}</span>
                <span aria-hidden="true">→</span>
              </Link>

              {featured.liveDemo && (
                <a
                  href={featured.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <span>{detail('liveDemoShort')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {!featured.liveDemo && featured.repository && (
                <a
                  href={featured.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <span>{detail('repositoryShort')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </motion.div>
        </FadeInView>

        {/* Compact All-Projects Grid */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <FadeInView
              key={project.id}
              delay={(idx % 2) * 0.06}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_16px_36px_rgba(37,99,235,0.09)]"
            >
              <div>
                <Link
                  href={`/projects/${project.id}`}
                  className="relative mb-4 block aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]"
                >
                  {project.mockups[0] ? (
                    <Image
                      src={project.mockups[0]}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, 480px"
                    />
                  ) : null}
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                  <Link href={`/projects/${project.id}`}>{project.title}</Link>
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm text-[#475569]">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.id}`}
                  className="shrink-0 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  {common('viewDetails')} →
                </Link>
              </div>
            </FadeInView>
          ))}
        </div>

        {/* Toggle All Projects (8) */}
        {localizedProjects.length > 4 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-7 py-3 text-sm font-semibold text-[#0F172A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
            >
              <span>
                {showAll
                  ? common('showLess')
                  : `${common('viewAllProjects')} (${localizedProjects.length})`}
              </span>
              <span aria-hidden="true">{showAll ? '↑' : '→'}</span>
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
