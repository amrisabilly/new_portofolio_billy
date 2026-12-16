'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { notFound } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import Container from '@/app/components/ui/Container';
import Footer from '@/app/components/sections/Footer';
import { EASE_SMOOTH, FadeInView } from '@/app/components/ui/MotionPrimitives';
import {
  activeProjects,
  getLocalizedProject,
  getProjectById,
} from '@/app/data/projects';

interface ProjectDetailClientProps {
  projectId: string;
}

export default function ProjectDetailClient({
  projectId,
}: ProjectDetailClientProps) {
  const t = useTranslations('detail');
  const common = useTranslations('common');
  const locale = useLocale();

  const projectIndex = activeProjects.findIndex((item) => item.id === projectId);
  const projectData = projectIndex >= 0 ? activeProjects[projectIndex] : getProjectById(projectId);

  const [selectedMockupIdx, setSelectedMockupIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  useEffect(() => {
    setSelectedMockupIdx(0);
    setShowAllFeatures(false);
  }, [projectId]);

  useEffect(() => {
    if (!lightboxSrc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxSrc]);

  if (!projectData) {
    notFound();
  }

  const project = getLocalizedProject(projectData, locale);
  const prevProjectData = projectIndex > 0 ? activeProjects[projectIndex - 1] : null;
  const nextProjectData =
    projectIndex >= 0 && projectIndex < activeProjects.length - 1
      ? activeProjects[projectIndex + 1]
      : null;
  const prevProject = prevProjectData
    ? getLocalizedProject(prevProjectData, locale)
    : null;
  const nextProject = nextProjectData
    ? getLocalizedProject(nextProjectData, locale)
    : null;

  const activeMockup = project.mockups[selectedMockupIdx] ?? project.mockups[0];
  const visibleFeatures = showAllFeatures
    ? project.features
    : project.features.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <main className="pt-24 pb-14 sm:pt-28 sm:pb-16">
        <Container>
          {/* Compact Top Action Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <span aria-hidden="true">←</span>
              <span>{t('backToProjects')}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  <span>{t('liveDemoShort')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.repository && (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                    project.liveDemo
                      ? 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]'
                      : 'bg-[#2563EB] text-white shadow-xs hover:bg-[#1D4ED8]'
                  }`}
                >
                  <span>{t('repositoryShort')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                {common('getInTouch')}
              </Link>
            </div>
          </div>

          {/* Unified KEWebStudio-Style Showcase Card */}
          <section className="rounded-[28px] border border-[#E2E8F0] bg-white p-5 shadow-[0_20px_55px_rgba(15,23,42,0.06)] sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Simple, Scannable Project Info */}
              <div className="space-y-6 lg:col-span-5">
                {/* Category + Meta Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-mono font-semibold text-[#0F172A]">
                    {project.year}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    • {project.duration}
                  </span>
                </div>

                {/* Title & Overview */}
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[34px] leading-[1.15]">
                    {project.title}
                  </h1>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    {project.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                    {project.longDescription}
                  </p>
                </div>

                {/* Skills & Tools Used */}
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    {t('technologies')}
                  </h2>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        <span className="truncate">{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights / Key Features Checklist */}
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    {t('features')}
                  </h2>
                  <ul className="mt-2.5 space-y-2">
                    {visibleFeatures.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm"
                      >
                        <span
                          className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]"
                          aria-hidden="true"
                        >
                          <svg className="h-2.5 w-2.5" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.42L8.5 12.086l6.793-6.796a1 1 0 011.411 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {project.features.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllFeatures((prev) => !prev)}
                      className="mt-2.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                    >
                      {showAllFeatures
                        ? common('showLess')
                        : `+${project.features.length - 5} ${t('features')}`}
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Large Laptop + Phone Studio Mockup + Compact Switcher */}
              <div className="space-y-4 lg:col-span-7">
                {activeMockup && (
                  <motion.button
                    key={activeMockup}
                    type="button"
                    onClick={() => setLightboxSrc(activeMockup)}
                    initial={{ opacity: 0.75, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] text-left shadow-sm cursor-zoom-in"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={activeMockup}
                        alt={`${project.title} mockup ${selectedMockupIdx + 1}`}
                        fill
                        priority
                        fetchPriority="high"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 680px"
                      />
                    </div>
                    <span className="absolute right-3 bottom-3 rounded-full border border-[#E2E8F0] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0F172A] backdrop-blur-xs shadow-xs">
                      {t('clickToEnlarge')}
                    </span>
                  </motion.button>
                )}

                {/* Compact Thumbnail Strip for Additional Screens */}
                {project.mockups.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.mockups.map((src, idx) => {
                      const isActive = idx === selectedMockupIdx;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setSelectedMockupIdx(idx)}
                          className={`relative h-14 w-24 overflow-hidden rounded-xl border transition-all duration-200 cursor-pointer ${
                            isActive
                              ? 'border-[#2563EB] ring-2 ring-[#DBEAFE]'
                              : 'border-[#E2E8F0] opacity-75 hover:opacity-100 hover:border-[#93C5FD]'
                          }`}
                          aria-label={`${t('mockups')} ${idx + 1}`}
                        >
                          <Image
                            src={src}
                            alt={`${project.title} preview ${idx + 1}`}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Bottom Informative Challenge & Solution Strip */}
                {project.challenges && project.solutions && (
                  <FadeInView className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <span className="inline-flex rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {t('challenge')}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                        {project.challenges}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-4">
                      <span className="inline-flex rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {t('solution')}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                        {project.solutions}
                      </p>
                    </div>
                  </FadeInView>
                )}
              </div>
            </div>

            {/* Bottom Blue Accent Strip inside Card */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-blue-showcase px-5 py-3.5 text-xs font-medium text-white">
              <span>
                {project.role} • {project.category} ({project.year})
              </span>
              <span>{project.duration}</span>
            </div>
          </section>

          {/* Compact Previous / Next Navigation */}
          {(prevProject || nextProject) && (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.id}`}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-sm"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    ← {t('previousProject')}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                    {prevProject.title}
                  </p>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-sm sm:text-right"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {t('nextProject')} →
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                    {nextProject.title}
                  </p>
                </Link>
              )}
            </div>
          )}
        </Container>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="truncate text-sm font-semibold text-[#0F172A]">
                {project.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-sm font-bold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                aria-label={t('closePreview')}
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
              <Image
                src={lightboxSrc}
                alt={project.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 95vw, 1024px"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
