'use client';

import React, { useEffect, useState } from 'react';
import {
  CHRISTMAS_THEME_ENABLED,
  triggerSantaFlyby,
  triggerSnowBurst,
} from './config';
import SantaHat from './SantaHat';
import styles from './christmas.module.css';

interface TimeLeft {
  mode: 'countdown' | 'christmas_day' | 'new_year_week';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CHEER_MESSAGES = [
  'Ho Ho Ho! Merry Christmas!',
  'Warm Wishes to IEEE CS SUSL!',
  'Happy Coding & Happy Holidays!',
];

function computeChristmasTime(): TimeLeft {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed (11 = December)
  const day = now.getDate();

  if (month === 11 && day === 25) {
    return { mode: 'christmas_day', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (month === 11 && day > 25) {
    return { mode: 'new_year_week', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const target = new Date(year, 11, 25, 0, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { mode: 'countdown', days, hours, minutes, seconds };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Dedicated Christmas Season section featuring a live holiday countdown,
 * illustrated waving Santa Claus & decorated Christmas tree, and interactive
 * snow/sleigh triggers tailored to IEEE CS SUSL.
 */
export default function ChristmasSection() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    mode: 'countdown',
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [cheerIdx, setCheerIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeChristmasTime());
    const timer = setInterval(() => {
      setTimeLeft(computeChristmasTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!CHRISTMAS_THEME_ENABLED) {
    return null;
  }

  const handleCheerClick = () => {
    setCheerIdx((prev) => (prev + 1) % CHEER_MESSAGES.length);
    triggerSnowBurst();
  };

  return (
    <section className={styles.xmasSection} aria-label="Christmas Season Greetings">
      <div className={styles.starsLayer} aria-hidden="true" />

      <div className="container">
        <div className={styles.sectionGrid}>
          {/* Left Column: Holiday Message, Countdown & Interactive Triggers */}
          <div>
            <div className={styles.festiveEyebrow}>
              <SantaHat variant="inline" />
              <span>Season&apos;s Greetings · Christmas Edition</span>
            </div>

            <h2 className={styles.sectionHeading}>
              Merry Christmas &amp;{' '}
              <span className={styles.headingGold}>Happy Holidays.</span>
            </h2>

            <p className={styles.sectionCopy}>
              From everyone at the IEEE Computer Society Chapter of Sabaragamuwa
              University of Sri Lanka — thank you for building, collaborating,
              and innovating with us all year. May your holidays be bright with
              joy, warmth, and inspired ideas for the year ahead.
            </p>

            {/* Live Countdown to Dec 25 */}
            <div className={styles.countdownWrap}>
              <div className={styles.countdownLabel}>
                {timeLeft.mode === 'christmas_day'
                  ? 'Holiday Celebration'
                  : timeLeft.mode === 'new_year_week'
                    ? 'Festive Season'
                    : 'Countdown to Christmas Day'}
              </div>

              {mounted && timeLeft.mode === 'christmas_day' ? (
                <div className={styles.holidayStatusBanner}>
                  <span>🎄</span>
                  <span>Merry Christmas! Wishing you joy &amp; peace today!</span>
                </div>
              ) : mounted && timeLeft.mode === 'new_year_week' ? (
                <div className={styles.holidayStatusBanner}>
                  <span>✨</span>
                  <span>Season&apos;s Greetings &amp; Best Wishes for the New Year!</span>
                </div>
              ) : (
                <div className={styles.countdownGrid}>
                  <div className={styles.countBox}>
                    <div className={styles.countNum}>
                      {mounted ? pad2(timeLeft.days) : '--'}
                    </div>
                    <div className={styles.countUnit}>Days</div>
                  </div>
                  <div className={styles.countBox}>
                    <div className={styles.countNum}>
                      {mounted ? pad2(timeLeft.hours) : '--'}
                    </div>
                    <div className={styles.countUnit}>Hours</div>
                  </div>
                  <div className={styles.countBox}>
                    <div className={styles.countNum}>
                      {mounted ? pad2(timeLeft.minutes) : '--'}
                    </div>
                    <div className={styles.countUnit}>Mins</div>
                  </div>
                  <div className={styles.countBox}>
                    <div className={styles.countNum}>
                      {mounted ? pad2(timeLeft.seconds) : '--'}
                    </div>
                    <div className={styles.countUnit}>Secs</div>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.actionsRow}>
              <button
                type="button"
                className={styles.btnFestiveRed}
                onClick={() => {
                  triggerSantaFlyby();
                  triggerSnowBurst();
                }}
              >
                <span>🛷</span>
                <span>Summon Santa Sleigh</span>
              </button>

              <button
                type="button"
                className={styles.btnFestiveFrost}
                onClick={() => triggerSnowBurst()}
              >
                <span>❄️</span>
                <span>Make It Snow</span>
              </button>
            </div>
          </div>

          {/* Right Column: Illustrated Santa Claus & Decorated Christmas Tree */}
          <div className={styles.sceneCard}>
            <div className={styles.sceneCardHeader}>
              <span className={styles.sceneTag}>Winter Wonderland · SUSL</span>
              <button
                type="button"
                className={styles.cheerBadge}
                onClick={handleCheerClick}
                title="Click for holiday cheer & snow burst"
              >
                {CHEER_MESSAGES[cheerIdx]}
              </button>
            </div>

            <div className={styles.illustrationStage}>
              <svg
                className={styles.sceneSvg}
                viewBox="0 0 420 310"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Illustration of a waving Santa Claus next to a decorated Christmas tree with presents"
              >
                <defs>
                  <radialGradient id="xmas-tree-glow" cx="50%" cy="45%" r="50%">
                    <stop offset="0%" stopColor="rgba(250, 204, 21, 0.28)" />
                    <stop offset="100%" stopColor="rgba(250, 204, 21, 0)" />
                  </radialGradient>
                  <linearGradient id="xmas-snow-ground" x1="0" y1="255" x2="0" y2="310" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f8fafc" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                  </linearGradient>
                  <linearGradient id="xmas-pine-1" x1="295" y1="70" x2="295" y2="245" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#14532d" />
                  </linearGradient>
                </defs>

                {/* Warm ambient glow behind tree */}
                <circle cx="292" cy="155" r="115" fill="url(#xmas-tree-glow)" />

                {/* Crescent moon & stars */}
                <path
                  d="M52 38 A20 20 0 1 0 74 62 A16 16 0 1 1 52 38 Z"
                  fill="#fef08a"
                  opacity="0.9"
                />
                <circle cx="118" cy="36" r="2.2" fill="#fff" opacity="0.85" />
                <circle cx="204" cy="28" r="2.5" fill="#fde047" opacity="0.85" />
                <circle cx="378" cy="48" r="2.2" fill="#fff" opacity="0.85" />

                {/* Snow-covered ground hill */}
                <path
                  d="M0 264 Q105 244 215 258 T420 252 L420 310 L0 310 Z"
                  fill="url(#xmas-snow-ground)"
                />

                {/* ── Decorated Christmas Tree ── */}
                {/* Trunk */}
                <rect x="278" y="226" width="28" height="36" rx="4" fill="#78350f" />
                {/* Bottom tier */}
                <path d="M292 140 L212 232 L372 232 Z" fill="url(#xmas-pine-1)" />
                {/* Middle tier */}
                <path d="M292 98 L226 178 L358 178 Z" fill="#16a34a" />
                {/* Top tier */}
                <path d="M292 58 L244 128 L340 128 Z" fill="#22c55e" />

                {/* Tree Garland */}
                <path
                  d="M254 118 Q292 132 328 118"
                  stroke="#fde047"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.9"
                />
                <path
                  d="M236 166 Q292 184 348 166"
                  stroke="#fca5a5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.9"
                />
                <path
                  d="M220 216 Q292 236 364 216"
                  stroke="#fde047"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.9"
                />

                {/* Golden Tree Star */}
                <polygon
                  points="292,36 297,49 311,49 300,57 304,70 292,62 280,70 284,57 273,49 287,49"
                  fill="#facc15"
                  stroke="#fef08a"
                  strokeWidth="1.5"
                />

                {/* Twinkling Ornaments */}
                <g className={styles.treeOrnamentGlow}>
                  <circle cx="276" cy="108" r="5.5" fill="#ef4444" />
                  <circle cx="308" cy="112" r="5" fill="#38bdf8" />
                  <circle cx="262" cy="154" r="6" fill="#facc15" />
                  <circle cx="294" cy="148" r="5.5" fill="#ef4444" />
                  <circle cx="324" cy="158" r="5.5" fill="#a855f7" />
                  <circle cx="244" cy="204" r="6" fill="#38bdf8" />
                  <circle cx="278" cy="202" r="6.5" fill="#ef4444" />
                  <circle cx="312" cy="196" r="5.5" fill="#facc15" />
                  <circle cx="342" cy="208" r="6" fill="#f43f5e" />
                </g>

                {/* Wrapped Gifts under tree */}
                <g transform="translate(226, 232)">
                  <rect x="0" y="6" width="34" height="26" rx="4" fill="#dc2626" />
                  <rect x="14" y="6" width="6" height="26" fill="#facc15" />
                  <rect x="0" y="16" width="34" height="6" fill="#facc15" />
                </g>
                <g transform="translate(318, 236)">
                  <rect x="0" y="4" width="32" height="24" rx="4" fill="#0284c7" />
                  <rect x="13" y="4" width="6" height="24" fill="#ffffff" />
                  <rect x="0" y="13" width="32" height="6" fill="#ffffff" />
                </g>

                {/* ── Cheerful Waving Santa Claus ── */}
                {/* Boots */}
                <rect x="92" y="242" width="22" height="16" rx="7" fill="#1e293b" />
                <rect x="128" y="242" width="22" height="16" rx="7" fill="#1e293b" />

                {/* Santa Suit Body */}
                <rect x="84" y="166" width="74" height="80" rx="34" fill="#dc2626" />
                {/* Vertical fur strip */}
                <rect x="115" y="168" width="12" height="72" rx="6" fill="#f8fafc" />
                {/* Black Belt & Gold Buckle */}
                <rect x="84" y="206" width="74" height="11" rx="3" fill="#0f172a" />
                <rect x="111" y="204" width="20" height="15" rx="3" fill="none" stroke="#facc15" strokeWidth="3.5" />
                {/* Bottom fur trim */}
                <rect x="81" y="236" width="80" height="13" rx="6.5" fill="#f8fafc" />

                {/* Left Arm (holding tiny IEEE CS gift) */}
                <path
                  d="M88 182 Q66 196 68 214"
                  stroke="#dc2626"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="68" cy="216" r="8" fill="#f8fafc" />
                <rect x="48" y="206" width="24" height="20" rx="3" fill="#00629B" stroke="#7dd3fc" strokeWidth="1.2" />
                <rect x="57" y="206" width="5" height="20" fill="#FF6C0C" />

                {/* Right Arm (animated waving!) */}
                <g className={styles.santaWaveArm}>
                  <path
                    d="M150 184 Q174 166 180 146"
                    stroke="#dc2626"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <circle cx="180" cy="144" r="8.5" fill="#f8fafc" />
                  <circle cx="180" cy="138" r="7" fill="#dc2626" />
                </g>

                {/* Santa Head */}
                <circle cx="121" cy="138" r="24" fill="#fed7aa" />
                {/* Rosy cheeks */}
                <circle cx="108" cy="142" r="4.5" fill="#fb7185" opacity="0.55" />
                <circle cx="134" cy="142" r="4.5" fill="#fb7185" opacity="0.55" />
                {/* Eyes */}
                <circle cx="113" cy="133" r="2.7" fill="#0f172a" />
                <circle cx="129" cy="133" r="2.7" fill="#0f172a" />
                {/* Fluffy White Beard & Mustache */}
                <path
                  d="M97 142 C96 172, 112 184, 121 184 C130 184, 146 172, 145 142 C137 148, 129 150, 121 150 C113 150, 105 148, 97 142 Z"
                  fill="#ffffff"
                />
                {/* Nose */}
                <circle cx="121" cy="138" r="4" fill="#f87171" />
                {/* Mustache */}
                <path
                  d="M107 144 Q115 139 121 144 Q127 139 135 144 Q127 151 121 147 Q115 151 107 144 Z"
                  fill="#f8fafc"
                />

                {/* Santa Red Hat on Santa */}
                <path
                  d="M96 125 C100 96, 124 88, 148 98 C158 102, 160 112, 155 117 C148 112, 141 115, 138 124 Z"
                  fill="#dc2626"
                />
                <circle cx="157" cy="117" r="7" fill="#ffffff" />
                <rect x="93" y="118" width="56" height="12" rx="6" fill="#ffffff" />
              </svg>
            </div>

            <div className={styles.sceneFooterCaption}>
              <span>🎄 Tap &ldquo;Ho Ho Ho!&rdquo; or summon Santa&apos;s sleigh</span>
              <span>IEEE CS · SUSL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Soft Snowdrift Bottom Wave */}
      <svg
        className={styles.snowdriftBottom}
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0 36 Q240 6 480 34 T960 28 T1440 36 L1440 70 L0 70 Z"
          fill="#f7f9fb"
          opacity="0.32"
        />
        <path
          d="M0 48 Q320 18 680 46 T1440 42 L1440 70 L0 70 Z"
          fill="#f7f9fb"
        />
      </svg>
    </section>
  );
}
