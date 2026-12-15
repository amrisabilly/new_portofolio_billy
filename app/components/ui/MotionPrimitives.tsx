'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Detects whether full parallax should be enabled (desktop/tablet >= 768px and reduced motion not preferred).
 */
export function useAllowParallax(): boolean {
  const prefersReduced = useReducedMotion();
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktopOrTablet(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return !prefersReduced && isDesktopOrTablet;
}

interface SectionPillBadgeProps {
  label: string;
  variant?: 'light' | 'glass';
  className?: string;
}

/**
 * Reference-style top pill badge with a circular blue icon dot.
 */
export function SectionPillBadge({
  label,
  variant = 'light',
  className = '',
}: SectionPillBadgeProps) {
  const styles =
    variant === 'glass'
      ? 'border-white/35 bg-white/15 text-white backdrop-blur-md shadow-[0_4px_16px_rgba(15,23,42,0.08)]'
      : 'border-[#E2E8F0] bg-white text-[#334155] shadow-[0_2px_10px_rgba(15,23,42,0.04)]';

  const dotBg = variant === 'glass' ? 'bg-white text-[#2563EB]' : 'bg-[#2563EB] text-white';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-tight ${styles} ${className}`}
    >
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${dotBg}`}
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      <span>{label}</span>
    </span>
  );
}

interface FadeInViewProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered fade + subtle translateY using opacity & transform only (max 0.6s).
 */
export function FadeInView({
  children,
  delay = 0,
  y = 18,
  className = '',
}: FadeInViewProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.55,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_SMOOTH,
      }}
    >
      {children}
    </motion.div>
  );
}
