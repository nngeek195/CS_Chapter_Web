'use client';

import React from 'react';
import styles from './christmas.module.css';

const BULB_COLORS = [
  styles.bulbRed,
  styles.bulbGold,
  styles.bulbGreen,
  styles.bulbBlue,
] as const;

const BULB_COUNT = 22;

/**
 * Delicate twinkling fairy-lights garland draped along the top edge of the viewport.
 */
export default function FestiveLights() {
  return (
    <div className={styles.lightsBar} aria-hidden="true">
      {/* Draped wire cord */}
      <svg
        className={styles.lightsCordSvg}
        viewBox="0 0 1200 22"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 2 Q100 18 200 2 Q300 18 400 2 Q500 18 600 2 Q700 18 800 2 Q900 18 1000 2 Q1100 18 1200 2"
          fill="none"
          stroke="#475569"
          strokeWidth="1.8"
        />
      </svg>

      {/* Glowing bulbs */}
      <div className={styles.lightsWire}>
        {Array.from({ length: BULB_COUNT }, (_, i) => {
          const colorClass = BULB_COLORS[i % BULB_COLORS.length];
          const twinkleDelay = `${((i * 0.37) % 2.1).toFixed(2)}s`;
          const swayDelay = `${((i * 0.43) % 3.2).toFixed(2)}s`;
          return (
            <div
              key={i}
              className={styles.bulbWrap}
              style={{ animationDelay: swayDelay }}
            >
              <span className={styles.bulbCap} />
              <span
                className={`${styles.bulbGlass} ${colorClass}`}
                style={{ animationDelay: twinkleDelay }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
