'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import Container from '../ui/Container';
import { certificates, getLocalizedCertificate } from '@/app/data/certificates';
import { EASE_SMOOTH, FadeInView, SectionPillBadge } from '../ui/MotionPrimitives';

export default function Certificates() {
  const t = useTranslations('certificates');
  const common = useTranslations('common');
  const detail = useTranslations('detail');
  const locale = useLocale();

  const [selectedIdx, setSelectedIdx] = useState(1); // Default to Alibaba Cloud Certified Developer or first
  const [showAll, setShowAll] = useState(false);

  const localizedCertificates = certificates.map((certificate) =>
    getLocalizedCertificate(certificate, locale)
  );
  const featuredCert = localizedCertificates[selectedIdx] ?? localizedCertificates[0];
  const quickHighlights = localizedCertificates.slice(0, 4);

  return (
    <section
      id="certificates"
      className="relative scroll-mt-24 overflow-hidden bg-[#F8FAFC]/70 py-16 md:py-24"
    >
      <Container>
        {/* Reference Band 6: 2-Column Asymmetric Split */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy, Toggle & 4 Bottom Icon Pills */}
          <FadeInView className="space-y-6 lg:col-span-6">
            <SectionPillBadge label={t('badge')} />

            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-[1.14]">
              {t('title')}{' '}
              <span className="text-[#2563EB]">{t('titleAccent')}</span>
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
              {t('description')}
            </p>

            {/* Interactive Quick Credential Pills (4 pills matching reference bottom-left strip) */}
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Featured Credentials
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {quickHighlights.map((cert, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#2563EB] bg-white text-[#2563EB] shadow-[0_6px_18px_rgba(37,99,235,0.12)]'
                          : 'border-[#E2E8F0] bg-white/90 text-[#334155] hover:border-[#93C5FD] hover:text-[#0F172A]'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EFF6FF] text-[#2563EB]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{cert.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expand All Credentials Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B] cursor-pointer"
              >
                <span>
                  {showAll
                    ? common('showLess')
                    : `${common('viewAllCredentials')} (${localizedCertificates.length})`}
                </span>
                <span aria-hidden="true">{showAll ? '↑' : '→'}</span>
              </button>
            </div>
          </FadeInView>

          {/* Right Column: Elevated Credential Preview Card matching Reference Band 6 */}
          <FadeInView delay={0.08} className="lg:col-span-6">
            <motion.div
              key={featuredCert.id}
              initial={{ opacity: 0.75, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_SMOOTH }}
              className="mx-auto max-w-md rounded-[26px] border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(15,23,42,0.09)]"
            >
              {/* Top Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white shadow-xs">
                    {String(selectedIdx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0F172A]">
                      {featuredCert.issuer}
                    </p>
                    <p className="text-[11px] font-mono text-[#64748B]">
                      {common('issued')} {featuredCert.year}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[10px] font-mono font-semibold text-[#2563EB]">
                  Verified
                </span>
              </div>

              {/* Prominent Title & Credential ID */}
              <div className="mt-4">
                <h3 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                  {featuredCert.title}
                </h3>
                <p
                  className="mt-1 truncate text-xs font-mono text-[#64748B]"
                  title={featuredCert.shortId}
                >
                  ID: {featuredCert.shortId}
                </p>
              </div>

              {/* Certificate Image Preview */}
              <Link
                href={`/certificates/${featuredCert.id}`}
                className="group relative mt-4 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]"
              >
                <Image
                  src={featuredCert.image}
                  alt={featuredCert.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 90vw, 420px"
                />
              </Link>

              {/* Skills Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {featuredCert.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Bottom Pill Action Bar matching Reference Right Card Footer */}
              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <Link
                  href={`/certificates/${featuredCert.id}`}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8]"
                >
                  <span>{common('viewDetails')}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                {featuredCert.credentialUrl && (
                  <a
                    href={featuredCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    {detail('verify')} ↗
                  </a>
                )}
              </div>
            </motion.div>
          </FadeInView>
        </div>

        {/* Expandable Grid of All 9 Certificates */}
        {showAll && (
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localizedCertificates.map((cert, idx) => (
              <FadeInView key={cert.id} delay={(idx % 3) * 0.05}>
                <Link
                  href={`/certificates/${cert.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_14px_30px_rgba(37,99,235,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 items-center rounded-full bg-[#2563EB] px-2.5 text-xs font-mono font-semibold text-white">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="min-w-0 truncate rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-mono text-[#64748B]"
                        title={cert.shortId}
                      >
                        {cert.shortId}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#E2E8F0] pt-3.5">
                    <div>
                      <p className="text-xs font-semibold text-[#334155]">
                        {cert.issuer}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {common('issued')} {cert.year}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#2563EB]">
                      {common('viewDetails')} →
                    </span>
                  </div>
                </Link>
              </FadeInView>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
