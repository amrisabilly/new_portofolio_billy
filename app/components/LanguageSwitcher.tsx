'use client';

import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';

interface LanguageSwitcherProps {
  className?: string;
  tone?: 'light' | 'dark';
}

export default function LanguageSwitcher({
  className = '',
  tone = 'light',
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();

  const changeLocale = (nextLocale: 'en' | 'id') => {
    if (nextLocale === locale) return;
    document.cookie = `portfolio-locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  const containerStyle =
    tone === 'dark'
      ? 'border-white/30 bg-white/15 text-white backdrop-blur-md'
      : 'border-[#E2E8F0] bg-white text-[#0F172A] shadow-xs';

  const activeStyle =
    tone === 'dark' ? 'bg-[#0F172A] text-white' : 'bg-[#2563EB] text-white';

  const inactiveStyle =
    tone === 'dark'
      ? 'text-white/85 hover:bg-white/15 hover:text-white'
      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]';

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border p-0.5 text-xs font-semibold transition-colors duration-200 ${containerStyle} ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => changeLocale('en')}
        className={`rounded-full px-2.5 py-1 transition-colors duration-200 cursor-pointer ${
          locale === 'en' ? activeStyle : inactiveStyle
        }`}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => changeLocale('id')}
        className={`rounded-full px-2.5 py-1 transition-colors duration-200 cursor-pointer ${
          locale === 'id' ? activeStyle : inactiveStyle
        }`}
        aria-pressed={locale === 'id'}
      >
        ID
      </button>
    </div>
  );
}
