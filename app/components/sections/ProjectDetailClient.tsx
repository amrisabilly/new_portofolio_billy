'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import Container from '@/app/components/ui/Container';
import Footer from '@/app/components/sections/Footer';
import { FadeInView } from '@/app/components/ui/MotionPrimitives';
import {
  getLocalizedProject,
  getProjectById,
  activeProjects,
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
  const [activeMockup, setActiveMockup] = useState<string | null>(null);

  const projectIndex = activeProjects.findIndex((item) => item.id === projectId);
  const projectData = projectIndex >= 0 ? activeProjects[projectIndex] : getProjectById(projectId);

  useEffect(() => {
    if (!activeMockup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMockup(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMockup]);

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

  const heroPreview = project.mockups[0];

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main>
        {/* Top Hero Summary */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] pt-28 pb-12 sm:pt-32 sm:pb-16">
          <div
            className="bg-soft-grid pointer-events-none absolute inset-0 opacity-65"
            aria-hidden="true"
          />

          <Container className="relative z-10">
            {/* Back Link */}
            <div className="mb-8">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <span aria-hidden="true">←</span>
                <span>{t('backToProjects')}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy */}
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-mono font-semibold text-[#0F172A]">
                    {project.year}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#475569]">
                    {project.duration}
                  </span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl leading-[1.12]">
                  {project.title}
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                  {project.description}
                </p>

                {/* Hero Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md"
                    >
                      <span>{t('liveDemo')}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                        project.liveDemo
                          ? 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]'
                          : 'bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8] hover:shadow-md'
                      }`}
                    >
                      <span>{t('repository')}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  <Link
                    href="/#contact"
                    className="inline-flex items-center px-3 py-2 text-sm font-semibold text-[#2563EB] underline decoration-[#93C5FD] decoration-2 underline-offset-4 transition-colors hover:text-[#1D4ED8]"
                  >
                    {common('getInTouch')}
                  </Link>
                </div>
              </div>

              {/* Right Featured Preview */}
              {heroPreview && (
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => setActiveMockup(heroPreview)}
                    className="group block w-full overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-2.5 text-left shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1 cursor-zoom-in"
                  >
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 pb-2 pt-1">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#93C5FD]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                      </div>
                      <span className="truncate max-w-[75%] text-[11px] font-mono text-[#64748B]">
                        {project.liveDemo
                          ? project.liveDemo.replace(/^https?:\/\//, '').replace(/\/$/, '')
                          : project.role}
                      </span>
                    </div>
                    <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                      <Image
                        src={heroPreview}
                        alt={project.title}
                        fill
                        priority
                        fetchPriority="high"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </button>
                </div>
              )}
            </div>
          </Container>
        </section>

        {/* Main Content + Sticky Sidebar */}
        <section className="bg-white py-14 md:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Main Column */}
              <div className="space-y-12 lg:col-span-8">
                {/* Overview */}
                <FadeInView className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                      {t('overview')}
                    </h2>
                  </div>
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7">
                    <p className="text-base leading-relaxed text-[#475569] sm:text-[17px]">
                      {project.longDescription}
                    </p>
                  </div>
                </FadeInView>

                {/* Mockups Gallery */}
                {project.mockups.length > 0 && (
                  <FadeInView className="space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="h-5 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                          {t('mockups')}
                        </h2>
                      </div>
                      <p className="text-xs font-medium text-[#64748B]">
                        {t('clickToEnlarge')}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {project.mockups.map((mockup, idx) => (
                        <button
                          key={mockup}
                          type="button"
                          onClick={() => setActiveMockup(mockup)}
                          className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-md cursor-zoom-in"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                            <Image
                              src={mockup}
                              alt={`${project.title} mockup ${idx + 1}`}
                              fill
                              loading={idx === 0 ? 'eager' : undefined}
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                              sizes="(max-width: 640px) 100vw, 45vw"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </FadeInView>
                )}

                {/* Key Features */}
                <FadeInView className="space-y-5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                      {t('features')}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {project.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#93C5FD]"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]"
                          aria-hidden="true"
                        >
                          <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.42L8.5 12.086l6.793-6.796a1 1 0 011.411 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        <span className="text-sm leading-relaxed text-[#334155]">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </FadeInView>

                {/* Challenges & Solutions */}
                {project.challenges && project.solutions && (
                  <FadeInView className="space-y-5">
                    <div className="flex items-center gap-2.5">
                      <span className="h-5 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                        {t('challenges')}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2">
                        <span className="inline-flex rounded-full bg-[#0F172A] px-3 py-1 text-xs font-semibold text-white">
                          {t('challenge')}
                        </span>
                        <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                          {project.challenges}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6 space-y-2">
                        <span className="inline-flex rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                          {t('solution')}
                        </span>
                        <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                          {project.solutions}
                        </p>
                      </div>
                    </div>
                  </FadeInView>
                )}
              </div>

              {/* Sticky Sidebar */}
              <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                {/* Project Info */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-5">
                  <h3 className="text-lg font-bold text-[#0F172A]">{t('projectInfo')}</h3>

                  <dl className="divide-y divide-[#E2E8F0] text-sm">
                    <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                      <dt className="text-[#64748B]">{t('role')}</dt>
                      <dd className="text-right font-semibold text-[#0F172A]">{project.role}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[#64748B]">{t('duration')}</dt>
                      <dd className="text-right font-semibold text-[#0F172A]">{project.duration}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[#64748B]">{t('year')}</dt>
                      <dd className="text-right font-mono font-semibold text-[#0F172A]">{project.year}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                      <dt className="text-[#64748B]">{t('category')}</dt>
                      <dd className="text-right font-semibold text-[#2563EB]">{project.category}</dd>
                    </div>
                  </dl>
                </div>

                {/* Technologies */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-4">
                  <h3 className="text-lg font-bold text-[#0F172A]">{t('technologies')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Links */}
                {(project.liveDemo || project.repository) && (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3">
                    <h3 className="text-lg font-bold text-[#0F172A]">{t('links')}</h3>
                    <div className="space-y-2.5">
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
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
                          className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                          <span>{t('repositoryShort')}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </Container>
        </section>

        {/* Previous / Next Project & Back to All Projects */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 md:py-16">
          <Container className="space-y-8">
            {(prevProject || nextProject) && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {prevProject ? (
                  <Link
                    href={`/projects/${prevProject.id}`}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      ← {t('previousProject')}
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                      {prevProject.title}
                    </p>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextProject && (
                  <Link
                    href={`/projects/${nextProject.id}`}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-md sm:text-right"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {t('nextProject')} →
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                      {nextProject.title}
                    </p>
                  </Link>
                )}
              </div>
            )}

            <div className="text-center space-y-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                {t('viewMoreProjects')}
              </h2>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <span>{t('backToAllProjects')}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {activeMockup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={() => setActiveMockup(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="truncate text-sm font-semibold text-[#0F172A]">
                {project.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveMockup(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-sm font-bold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                aria-label={t('closePreview')}
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
              <Image
                src={activeMockup}
                alt={project.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 95vw, 896px"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
