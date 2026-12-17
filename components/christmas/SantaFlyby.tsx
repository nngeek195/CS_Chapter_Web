'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { XMAS_EVENTS } from './config';
import styles from './christmas.module.css';

/**
 * Animated Santa Claus & Reindeer sleigh gliding across the upper sky.
 * Plays briefly shortly after load, repeats gently every ~50s, and can be
 * summoned anytime via `triggerSantaFlyby()`.
 */
export default function SantaFlyby() {
  const [flightKey, setFlightKey] = useState<number>(0);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const launchFlight = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    setFlightKey((k) => k + 1);
    setIsFlying(true);
    hideTimerRef.current = setTimeout(() => {
      setIsFlying(false);
    }, 13500);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    // Gentle initial greeting flyby after the boot screen clears
    const initialTimer = setTimeout(launchFlight, 3200);
    // Periodic flyby every 52 seconds
    const interval = setInterval(launchFlight, 52000);

    const onCustomTrigger = () => launchFlight();
    window.addEventListener(XMAS_EVENTS.SANTA_FLYBY, onCustomTrigger);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      window.removeEventListener(XMAS_EVENTS.SANTA_FLYBY, onCustomTrigger);
    };
  }, [launchFlight]);

  if (!isFlying) return null;

  return (
    <div className={styles.santaFlybyWrap} aria-hidden="true">
      <svg
        key={flightKey}
        className={styles.santaSleigh}
        viewBox="0 0 340 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Golden magic stardust trail behind sleigh */}
        <circle cx="14" cy="64" r="2.2" fill="#fde047" opacity="0.85" />
        <circle cx="28" cy="58" r="1.6" fill="#fef9c3" opacity="0.7" />
        <circle cx="38" cy="68" r="2" fill="#facc15" opacity="0.8" />
        <circle cx="52" cy="61" r="1.4" fill="#ffffff" opacity="0.75" />

        {/* Reins connecting sleigh to reindeer */}
        <path
          d="M126 52 Q178 60 296 42"
          stroke="#fde047"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          opacity="0.75"
        />

        {/* Sleigh Runners */}
        <path
          d="M42 78 Q50 86 68 84 L122 84 Q138 84 142 72"
          stroke="#facc15"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="68" y1="74" x2="66" y2="84" stroke="#facc15" strokeWidth="2.5" />
        <line x1="112" y1="74" x2="112" y2="84" stroke="#facc15" strokeWidth="2.5" />

        {/* Sleigh Body */}
        <path
          d="M52 50 C52 72, 62 76, 82 76 L116 76 C128 76, 134 66, 130 52 C122 52, 114 58, 102 58 L72 58 C62 58, 56 46, 52 50 Z"
          fill="#dc2626"
          stroke="#fca5a5"
          strokeWidth="1.2"
        />
        {/* Gold trim on sleigh */}
        <path d="M55 56 Q88 64 128 54" stroke="#facc15" strokeWidth="2" fill="none" />

        {/* Gift Sack */}
        <ellipse cx="76" cy="48" rx="14" ry="12" fill="#92400e" />
        <rect x="68" y="34" width="12" height="10" rx="2" fill="#22c55e" />
        <line x1="74" y1="34" x2="74" y2="44" stroke="#fde047" strokeWidth="2" />

        {/* Santa in the sleigh */}
        <circle cx="105" cy="45" r="10" fill="#dc2626" />
        {/* Santa Head & Beard */}
        <circle cx="106" cy="31" r="7" fill="#fed7aa" />
        <path d="M99 32 Q106 43 113 32 Z" fill="#ffffff" />
        {/* Santa Red Hat */}
        <path d="M98 28 C100 18, 111 16, 118 22 L113 28 Z" fill="#dc2626" />
        <rect x="97" y="26" width="17" height="4" rx="2" fill="#ffffff" />
        <circle cx="119" cy="22" r="2.6" fill="#ffffff" />

        {/* Reindeer #1 (back) */}
        <g transform="translate(175, 28)">
          <ellipse cx="22" cy="24" rx="13" ry="7" fill="#92400e" />
          <path d="M31 20 L38 10 L44 12 L40 22 Z" fill="#92400e" />
          <path d="M12 29 L6 39 M18 30 L16 40 M28 29 L33 39 M32 28 L39 36" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M37 10 L35 3 M37 7 L40 5 M40 10 L43 4" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="44" cy="12" r="1.5" fill="#1e293b" />
        </g>

        {/* Reindeer #2 (middle) */}
        <g transform="translate(225, 22)">
          <ellipse cx="22" cy="24" rx="13" ry="7" fill="#a16207" />
          <path d="M31 20 L38 10 L44 12 L40 22 Z" fill="#a16207" />
          <path d="M12 29 L5 38 M18 30 L14 39 M28 29 L35 38 M32 28 L41 34" stroke="#713f12" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M37 10 L35 3 M37 7 L40 5 M40 10 L43 4" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="44" cy="12" r="1.5" fill="#1e293b" />
        </g>

        {/* Reindeer #3 (Rudolph lead with glowing red nose!) */}
        <g transform="translate(275, 16)">
          <ellipse cx="22" cy="24" rx="13" ry="7" fill="#b45309" />
          <path d="M31 20 L38 10 L45 12 L40 22 Z" fill="#b45309" />
          <path d="M12 29 L6 38 M18 30 L15 40 M28 29 L34 39 M32 28 L40 35" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M37 10 L35 3 M37 7 L40 5 M40 10 L44 4" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
          {/* Glowing Rudolph nose */}
          <circle cx="46" cy="13" r="4.5" fill="rgba(239, 68, 68, 0.35)" />
          <circle cx="46" cy="13" r="2.3" fill="#ef4444" />
        </g>
      </svg>
    </div>
  );
}
