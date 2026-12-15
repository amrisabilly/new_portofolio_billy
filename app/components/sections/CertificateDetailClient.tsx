'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { getCertificateById, getLocalizedCertificate } from '@/app/data/certificates';
import Container from '../ui/Container';
import Footer from './Footer';
import { EASE_SMOOTH, FadeInView, SectionPillBadge } from '../ui/MotionPrimitives';
import { useLocale, useTranslations } from 'next-intl';

interface CertificateDetailClientProps {
  certificateId: string;
}

export default function CertificateDetailClient({
  certificateId,
}: CertificateDetailClientProps) {
  const t = useTranslations('detail');
  const locale = useLocale();
  const certificateData = getCertificateById(certificateId);

  if (!certificateData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-[#0F172A]">
        <p className="text-xl font-semibold">{t('notFound')}</p>
      </div>
    );
  }
  const certificate = getLocalizedCertificate(certificateData, locale);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main>
        {/* Top Blue Hero Banner matching main portfolio aesthetic */}
        <section className="px-2.5 pt-2.5 sm:px-4 sm:pt-4 lg:px-6 lg:pt-5">
          <div className="bg-blue-showcase relative mx-auto max-w-[1440px] overflow-hidden rounded-[24px] sm:rounded-[32px] pt-24 pb-12 sm:pt-28 sm:pb-16 text-white shadow-[0_20px_50px_rgba(37,99,235,0.18)]">
            <Container className="relative z-10">
              <div className="mb-6">
                <Link
                  href="/#certificates"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  <span aria-hidden="true">←</span>
                  <span>{t('backToCertificates')}</span>
                </Link>
              </div>

              <SectionPillBadge variant="glass" label={certificate.shortId} />

              <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.12]">
                {certificate.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-blue-50 sm:text-base">
                <span>
                  <span className="font-mono opacity-80">{t('issuedBy')}:</span>{' '}
                  <strong className="font-semibold text-white">{certificate.issuer}</strong>
                </span>
                <span className="opacity-50">•</span>
                <span>
                  <span className="font-mono opacity-80">{t('year')}:</span>{' '}
                  <strong className="font-semibold text-white">{certificate.year}</strong>
                </span>
              </div>
            </Container>
          </div>
        </section>

        {/* Main Content */}
        <Container>
          <div className="py-12 md:py-20">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Certificate Image */}
              <FadeInView className="lg:col-span-6">
                <div className="rounded-[26px] border border-[#E2E8F0] bg-white p-3 sm:p-4 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                    <Image
                      src={certificate.image}
                      alt={certificate.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                {certificate.credentialUrl && (
                  <motion.a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>{t('verify')}</span>
                    <span aria-hidden="true">↗</span>
                  </motion.a>
                )}
              </FadeInView>

              {/* Certificate Info */}
              <FadeInView delay={0.08} className="space-y-8 lg:col-span-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                    {t('about')}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {certificate.description}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                    {t('skillsCovered')}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {certificate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certificate Details Card */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {t('certificateDetails')}
                  </h3>
                  <dl className="mt-4 divide-y divide-[#E2E8F0] text-sm">
                    <div className="flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:justify-between">
                      <dt className="text-[#64748B]">{t('certificateId')}</dt>
                      <dd className="font-mono text-xs sm:text-sm font-semibold text-[#0F172A] break-all">
                        {certificate.shortId}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#64748B]">{t('issuedBy')}</dt>
                      <dd className="font-semibold text-[#0F172A]">{certificate.issuer}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:justify-between">
                      <dt className="text-[#64748B]">{t('yearObtained')}</dt>
                      <dd className="font-mono font-semibold text-[#2563EB]">{certificate.year}</dd>
                    </div>
                  </dl>
                </div>
              </FadeInView>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
