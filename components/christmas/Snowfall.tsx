'use client';

import React, { useEffect, useRef } from 'react';
import { XMAS_EVENTS } from './config';
import styles from './christmas.module.css';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  spin: number;
  spinSpeed: number;
  crystal: boolean;
  boosted?: boolean;
}

function createFlake(width: number, height: number, fromTop = false, boosted = false): Flake {
  const crystal = Math.random() < 0.22;
  return {
    x: Math.random() * width,
    y: fromTop ? -14 - Math.random() * 40 : Math.random() * height,
    r: crystal ? Math.random() * 3.2 + 2.8 : Math.random() * 2.4 + 1.1,
    vy: boosted ? Math.random() * 2.2 + 1.8 : Math.random() * 1.15 + 0.45,
    vx: (Math.random() - 0.5) * 0.45,
    alpha: Math.random() * 0.55 + 0.35,
    phase: Math.random() * Math.PI * 2,
    spin: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.025,
    crystal,
    boosted,
  };
}

function drawCrystal(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, spin: number, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle) * r * 1.5;
    const dy = Math.sin(angle) * r * 1.5;
    ctx.moveTo(0, 0);
    ctx.lineTo(dx, dy);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Full-screen HTML5 Canvas snowfall overlay with gentle wind drift and burst support.
 */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 48 : width < 1024 ? 75 : 105;
      flakes = Array.from({ length: targetCount }, () => createFlake(width, height, false));
    };

    const handleBurst = () => {
      const burstCount = width < 640 ? 30 : 55;
      for (let i = 0; i < burstCount; i++) {
        flakes.push(createFlake(width, height, true, true));
      }
      // Trim excess boosted flakes once array grows too large
      if (flakes.length > 220) {
        flakes = flakes.slice(flakes.length - 180);
      }
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.001;

        for (let i = flakes.length - 1; i >= 0; i--) {
          const f = flakes[i];
          f.y += f.vy * dt * 60;
          f.x += (f.vx + Math.sin(t * 0.9 + f.phase) * 0.35) * dt * 60;
          f.spin += f.spinSpeed * dt * 60;

          if (f.y > height + 16) {
            if (f.boosted) {
              flakes.splice(i, 1);
              continue;
            }
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 16) f.x = -12;
          if (f.x < -16) f.x = width + 12;

          if (f.crystal) {
            drawCrystal(ctx, f.x, f.y, f.r, f.spin, f.alpha);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    setup();
    rafId = requestAnimationFrame(render);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setup, 150);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener(XMAS_EVENTS.SNOW_BURST, handleBurst);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener(XMAS_EVENTS.SNOW_BURST, handleBurst);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.snowCanvas} aria-hidden="true" />;
}
