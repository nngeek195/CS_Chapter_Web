'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { CHRISTMAS_THEME_ENABLED, isChristmasExcludedRoute } from './config';
import styles from './christmas.module.css';

interface SantaHatProps {
  /** Placement style: perched on logo, hero title, or inline badge */
  variant?: 'logo' | 'hero' | 'inline';
  className?: string;
}

/**
 * Vector Santa Red Hat with fluffy white trim & pom-pom.
 * Automatically hides when `CHRISTMAS_THEME_ENABLED` is false or on admin/member routes.
 */
export default function SantaHat({ variant = 'inline', className }: SantaHatProps) {
  const pathname = usePathname();

  if (!CHRISTMAS_THEME_ENABLED || isChristmasExcludedRoute(pathname)) {
    return null;
  }

  const variantClass =
    variant === 'logo'
      ? styles.hatLogo
      : variant === 'hero'
        ? styles.hatHero
        : styles.hatInline;

  const gradId = `santa-hat-red-${variant}`;
  const furId = `santa-hat-fur-${variant}`;

  return (
    <svg
      viewBox="0 0 80 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`${variantClass}${className ? ` ${className}` : ''}`}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="50" x2="64" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="45%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#f87171" />
        </linearGradient>
        <linearGradient id={furId} x1="10" y1="44" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Main red hat cone drooping gently to the right */}
      <path
        d="M14 48 C18 22, 34 8, 56 14 C65 16, 70 23, 68 30 C64 26, 56 27, 50 32 C48 37, 50 43, 52 48 Z"
        fill={`url(#${gradId})`}
      />
      {/* Subtle highlight fold */}
      <path
        d="M22 44 C26 26, 38 15, 53 18"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Pom-pom at the tip */}
      <circle cx="68" cy="31" r="8.5" fill={`url(#${furId})`} />
      <circle cx="66" cy="29" r="3" fill="#ffffff" opacity="0.85" />
      {/* Fluffy white fur brim */}
      <rect x="8" y="45" width="49" height="15" rx="7.5" fill={`url(#${furId})`} />
      <circle cx="15" cy="52" r="5.5" fill="#ffffff" opacity="0.9" />
      <circle cx="27" cy="51" r="6" fill="#ffffff" opacity="0.95" />
      <circle cx="39" cy="52" r="6" fill="#ffffff" opacity="0.9" />
      <circle cx="50" cy="52" r="5.5" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}
