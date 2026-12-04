'use client';

import React, { useEffect, useRef } from 'react';
import { useMuseum } from '@/components/providers/MuseumProvider';

interface Star {
  x: number;
  y: number;
  r: number;
  s: number;
  a: number;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefs } = useMuseum();

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let stars: Star[] = [];
    let rafId = 0;

    const sizeStars = () => {
      cv.width = cv.offsetWidth || 800;
      cv.height = cv.offsetHeight || 400;
      const count = Math.max(25, Math.round((cv.width * cv.height) / 6000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        r: Math.random() * 1.6 + 0.2,
        s: Math.random() * 0.4 + 0.05,
        a: Math.random(),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const st of stars) {
        if (!prefs.calm) {
          st.x -= st.s;
          if (st.x < 0) st.x = cv.width;
          st.a += (Math.random() - 0.5) * 0.05;
        }
        ctx.globalAlpha = Math.min(1, Math.max(0.2, st.a));
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!prefs.calm) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    sizeStars();
    draw();
    window.addEventListener('resize', sizeStars);
    return () => {
      window.removeEventListener('resize', sizeStars);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefs.calm]);

  return <canvas ref={canvasRef} id="stars" aria-hidden="true" />;
}
