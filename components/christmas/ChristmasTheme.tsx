'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  CHRISTMAS_THEME_ENABLED,
  isChristmasExcludedRoute,
  triggerSantaFlyby,
  triggerSnowBurst,
} from './config';
import FestiveLights from './FestiveLights';
import Snowfall from './Snowfall';
import SantaFlyby from './SantaFlyby';
import styles from './christmas.module.css';

/**
 * Global Christmas atmosphere orchestrator mounted once in `app/layout.tsx`.
 * Renders snowfall, twinkling fairy lights, Santa sleigh sky flybys, and a
 * compact holiday toggle pill in the bottom-right corner on public pages.
 */
export default function ChristmasTheme() {
  const pathname = usePathname();
  const [effectsOn, setEffectsOn] = useState(true);

  if (!CHRISTMAS_THEME_ENABLED || isChristmasExcludedRoute(pathname)) {
    return null;
  }

  return (
    <>
      {effectsOn && (
        <>
          <FestiveLights />
          <Snowfall />
          <SantaFlyby />
        </>
      )}

      {/* Compact Holiday Control Pill */}
      <div className={styles.controlPill} role="region" aria-label="Holiday effects controls">
        <button
          type="button"
          className={styles.pillBtn}
          onClick={() => setEffectsOn((v) => !v)}
          aria-pressed={effectsOn}
          title={effectsOn ? 'Pause snow & lights' : 'Enable snow & lights'}
        >
          <span className={`${styles.pillDot} ${effectsOn ? '' : styles.pillDotOff}`} />
          <span>{effectsOn ? '❄️ Holiday On' : '❄️ Holiday Off'}</span>
        </button>

        {effectsOn && (
          <>
            <span className={styles.pillDivider} aria-hidden="true" />
            <button
              type="button"
              className={styles.pillBtn}
              onClick={() => {
                triggerSantaFlyby();
                triggerSnowBurst();
              }}
              title="Summon Santa & Reindeer sleigh"
            >
              <span>🎅</span>
              <span>Santa</span>
            </button>
          </>
        )}
      </div>
    </>
  );
}
