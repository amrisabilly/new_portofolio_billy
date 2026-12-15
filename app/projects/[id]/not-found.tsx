import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import Container from '@/app/components/ui/Container';

export default async function NotFound() {
  const t = await getTranslations('detail');

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFAF8] pt-24 pb-16">
      <Container>
        <div className="mx-auto max-w-md space-y-5 rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-mono font-semibold text-amber-900">
            404
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827]">
            {t('projectNotFoundTitle')}
          </h1>
          <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
            {t('projectNotFoundDescription')}
          </p>
          <div className="pt-2">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              <span aria-hidden="true">←</span>
              <span>{t('backToProjects')}</span>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
