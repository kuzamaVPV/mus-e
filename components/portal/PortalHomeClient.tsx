'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useMuseum } from '@/components/providers/MuseumProvider';

const FLOATER_ICONS = [
  '🧬', '💊', '🩺', '🚀', '🛰️', '🌱', '🌍', '☀️', '🤖', '💡', '🔬', '🌊', '🔋', '🪐',
];

export function PortalHomeClient() {
  const { prefs } = useMuseum();
  const [openCard, setOpenCard] = useState<string | null>(null);
  const starsRef = useRef<HTMLCanvasElement | null>(null);
  const dnaRef = useRef<SVGSVGElement | null>(null);
  const cityRef = useRef<SVGSVGElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Starfield canvas
  useEffect(() => {
    const c = starsRef.current;
    if (!c) return;
    const x = c.getContext('2d');
    if (!x) return;

    let W = 0;
    let H = 0;
    let S: { x: number; y: number; r: number; p: number }[] = [];
    let rafId = 0;

    const init = () => {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight * 0.7;
      S = Array.from({ length: Math.min(170, ((W * H) / 7000) | 0) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        p: Math.random() * 6,
      }));
    };

    const draw = (t: number) => {
      x.clearRect(0, 0, W, H);
      for (const s of S) {
        x.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / 1100 + s.p));
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(s.x, s.y, s.r, 0, 6.3);
        x.fill();
      }
      if (!prefs.calm) rafId = window.requestAnimationFrame(draw);
    };

    init();
    draw(0);
    window.addEventListener('resize', init);
    return () => {
      window.removeEventListener('resize', init);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefs.calm]);

  // Animated DNA helix SVG
  useEffect(() => {
    const svg = dnaRef.current;
    if (!svg) return;
    svg.innerHTML = '';
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (p: Element, t: string, a: Record<string, string | number>) => {
      const e = document.createElementNS(NS, t);
      for (const k in a) e.setAttribute(k, String(a[k]));
      p.appendChild(e);
      return e;
    };

    const N = 26;
    const items: { l: Element; a: Element; b: Element }[] = [];
    for (let i = 0; i < N; i++) {
      const l = mk(svg, 'line', { stroke: 'rgba(255,255,255,.45)', 'stroke-width': 2 });
      const a = mk(svg, 'circle', { fill: '#7dffc8' });
      const b = mk(svg, 'circle', { fill: '#ff8fd0' });
      items.push({ l, a, b });
    }

    let rafId = 0;
    const draw = (t: number) => {
      const ph = t / 700;
      items.forEach((o, i) => {
        const y = 12 + i * (376 / (N - 1));
        const s = Math.sin(ph + i * 0.5);
        const c = Math.cos(ph + i * 0.5);
        const x1 = 55 + 42 * s;
        const x2 = 55 - 42 * s;
        o.l.setAttribute('x1', String(x1));
        o.l.setAttribute('x2', String(x2));
        o.l.setAttribute('y1', String(y));
        o.l.setAttribute('y2', String(y));
        o.a.setAttribute('cx', String(x1));
        o.a.setAttribute('cy', String(y));
        o.a.setAttribute('r', String(5 + 2.5 * c));
        o.b.setAttribute('cx', String(x2));
        o.b.setAttribute('cy', String(y));
        o.b.setAttribute('r', String(5 - 2.5 * c));
      });
      if (!prefs.calm) rafId = window.requestAnimationFrame(draw);
    };
    draw(0);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefs.calm]);

  // Procedural futuristic green city skyline SVG
  useEffect(() => {
    const svg = cityRef.current;
    if (!svg) return;
    svg.innerHTML = '';
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (p: Element, t: string, a: Record<string, string | number>) => {
      const e = document.createElementNS(NS, t);
      for (const k in a) e.setAttribute(k, String(a[k]));
      p.appendChild(e);
      return e;
    };
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const defs = mk(svg, 'defs', {});
    const g = mk(defs, 'linearGradient', { id: 'pt-tree', x1: 0, y1: 0, x2: 0, y2: 1 });
    mk(g, 'stop', { offset: 0, 'stop-color': '#7dffb0' });
    mk(g, 'stop', { offset: 1, 'stop-color': '#12945a' });

    const layer = (
      color: string,
      hmin: number,
      hmax: number,
      op: number,
      wmin: number,
      wmax: number,
      win: boolean
    ) => {
      let x = -10;
      while (x < 1450) {
        const w = wmin + rnd() * (wmax - wmin);
        const h = hmin + rnd() * (hmax - hmin);
        mk(svg, 'rect', { x, y: 292 - h, width: w, height: h, fill: color, opacity: op });
        if (rnd() > 0.7)
          mk(svg, 'rect', {
            x: x + w / 2 - 1.5,
            y: 292 - h - 22,
            width: 3,
            height: 22,
            fill: color,
            opacity: op,
          });
        if (win) {
          for (let wy = 292 - h + 8; wy < 282; wy += 12) {
            for (let wx = x + 6; wx < x + w - 8; wx += 10) {
              if (rnd() > 0.72) {
                mk(svg, 'rect', {
                  x: wx,
                  y: wy,
                  width: 4,
                  height: 5,
                  fill: rnd() > 0.5 ? '#ffe9a0' : '#8cf5ff',
                  class: rnd() > 0.6 ? 'pt-win' : '',
                  style: `animation-delay:${(rnd() * 3).toFixed(1)}s`,
                  opacity: 0.9,
                });
              }
            }
          }
        }
        x += w + 2 + rnd() * 4;
      }
    };

    layer('#4b2f9c', 90, 210, 0.55, 38, 70, false);
    layer('#1a1458', 50, 150, 0.95, 34, 66, true);
    mk(svg, 'rect', { x: 700, y: 70, width: 16, height: 222, fill: '#120e45' });
    mk(svg, 'ellipse', {
      cx: 708,
      cy: 120,
      rx: 46,
      ry: 10,
      fill: 'none',
      stroke: '#7dffc8',
      'stroke-width': 3,
      class: 'pt-glowring',
    });
    mk(svg, 'ellipse', {
      cx: 708,
      cy: 160,
      rx: 30,
      ry: 7,
      fill: 'none',
      stroke: '#ff8fd0',
      'stroke-width': 3,
      class: 'pt-glowring',
      style: 'animation-delay:1s',
    });
    mk(svg, 'circle', { cx: 708, cy: 66, r: 6, fill: '#ffe9a0' });
    mk(svg, 'path', { d: 'M0 292Q360 276 720 290T1440 284V320H0Z', fill: '#0d6b4a' });
    mk(svg, 'rect', { x: 0, y: 304, width: 1440, height: 16, fill: '#083d2d' });

    [150, 430, 980, 1290].forEach((x, i) => {
      const y = 286;
      const h = 96 - (i % 2) * 14;
      mk(svg, 'path', {
        d: `M${x - 3} ${y}L${x - 1.5} ${y - h}H${x + 1.5}L${x + 3} ${y}Z`,
        fill: '#f1f6ff',
      });
      const b = mk(svg, 'g', { class: 'pt-blade', style: `animation-duration:${4 + i}s` });
      [0, 120, 240].forEach((a) =>
        mk(b, 'path', {
          d: `M${x} ${y - h}L${x - 2.5} ${y - h - 34}L${x + 2.5} ${y - h - 34}Z`,
          fill: '#fff',
          transform: `rotate(${a} ${x} ${y - h})`,
        })
      );
      mk(svg, 'circle', { cx: x, cy: y - h, r: 3.5, fill: '#ffd27a' });
    });

    for (let x = 20; x < 1440; x += 34 + rnd() * 60) {
      const s = 0.7 + rnd() * 0.7;
      mk(svg, 'rect', { x: x - 2 * s, y: 292 - 14 * s, width: 4 * s, height: 16 * s, fill: '#5b3a1e' });
      mk(svg, 'circle', { cx: x, cy: 292 - 24 * s, r: 13 * s, fill: 'url(#pt-tree)' });
      mk(svg, 'circle', { cx: x - 9 * s, cy: 292 - 17 * s, r: 9 * s, fill: 'url(#pt-tree)' });
      mk(svg, 'circle', { cx: x + 9 * s, cy: 292 - 17 * s, r: 9 * s, fill: 'url(#pt-tree)' });
    }
  }, []);

  // Close polaroid cards on Escape or outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement)?.closest('.pt-card')) setOpenCard(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenCard(null);
    };
    document.addEventListener('click', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const toggleCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenCard((prev) => (prev === id ? null : id));
  };

  return (
    <div className="portal-home">
      <div className="pt-scene" aria-hidden="true">
        <canvas ref={starsRef} className="pt-stars" />
        <div className="pt-aurora a1" />
        <div className="pt-aurora a2" />
        <div className="pt-planet" />
        <div className="pt-orbit">
          <span>🛰️</span>
        </div>
        <div className="pt-earth" />
        <div className="pt-rocket-wrap">
          <svg viewBox="0 0 40 80">
            <path d="M20 0C30 14 32 34 28 52H12C8 34 10 14 20 0Z" fill="#fff" />
            <path d="M20 0C26 10 28 18 28 24H12C12 18 14 10 20 0Z" fill="#ff4f7a" />
            <circle cx="20" cy="30" r="5" fill="#7ad7ff" stroke="#333" strokeWidth="1.5" />
            <path d="M12 40L2 58L12 52ZM28 40L38 58L28 52Z" fill="#ff4f7a" />
            <path d="M14 52Q20 80 26 52Z" fill="#ffb347" />
          </svg>
        </div>
        <svg ref={dnaRef} className="pt-dna" viewBox="0 0 110 400" preserveAspectRatio="none" />
        <svg className="pt-circuit" viewBox="0 0 600 300" preserveAspectRatio="xMaxYMid meet">
          <path d="M600 40H430L400 70H300L270 100H160" />
          <path d="M600 130H500L470 160H330L300 190H210" />
          <path d="M600 230H460L430 200H360" />
          <path d="M600 280H380L350 250H250L220 220H120" />
          <circle cx="160" cy="100" r="5" />
          <circle cx="210" cy="190" r="5" />
          <circle cx="360" cy="200" r="5" />
          <circle cx="120" cy="220" r="5" />
          <circle cx="300" cy="70" r="4" />
        </svg>
        <div className="pt-floaters">
          {FLOATER_ICONS.map((icon, i) => (
            <span
              key={icon + i}
              className="pt-float"
              style={{
                left: `${(i * 7.3 + 4) % 96}vw`,
                fontSize: `${1.2 + (i % 3) * 0.45}rem`,
                animationDuration: `${16 + (i % 5) * 3}s`,
                animationDelay: `-${(i * 2.1) % 20}s`,
              }}
            >
              {icon}
            </span>
          ))}
        </div>
        <svg ref={cityRef} className="pt-city" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" />
      </div>

      <main id="main" className="pt-main">
        <div ref={panelRef} className="pt-panel">
          <p className="pt-badge">
            ISETCH <span className="x" aria-hidden="true">×</span>{' '}
            <span className="gc">Google Club ISETCH</span>
          </p>
          <p className="pt-welcome">Welcome to the</p>
          <h1>Museum of the Future</h1>
          <div className="pt-story">
            <p>
              You typed <strong>anything</strong> into the prompt of an obscure AI, and the world
              blurred. Twenty years rushed past in a heartbeat.
            </p>
            <p>
              In <strong>2046</strong>, you saw humanity healing its people, reaching for the stars
              and repairing its planet — wiser, and kinder.
            </p>
            <p>
              Now you are back in 2026, but the memories are fading fast. Hover or tap a door below
              to peek at what you saw — <strong>before it vanishes</strong>.
            </p>
          </div>

          <div className="pt-cards">
            {/* HEALTH */}
            <div
              className={`pt-card${openCard === 'health' ? ' open' : ''}`}
              style={{ '--c': '#ff7aa8', '--cc': '#d81b5b' } as React.CSSProperties}
            >
              <button
                className="pt-chip"
                type="button"
                aria-expanded={openCard === 'health'}
                aria-controls="p-health"
                onClick={(e) => toggleCard('health', e)}
              >
                <span className="ic" aria-hidden="true">🧬</span>
                <span>
                  <b>Health</b>
                  <small>Heal</small>
                </span>
              </button>
              <div className="pt-pop" id="p-health">
                <div className="pt-shot">
                  <svg viewBox="0 0 250 140" aria-hidden="true">
                    <defs>
                      <linearGradient id="gh" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ffe6f0" />
                        <stop offset="1" stopColor="#ff9fc2" />
                      </linearGradient>
                    </defs>
                    <rect width="250" height="140" fill="url(#gh)" />
                    <g transform="translate(125 60)">
                      <path
                        d="M0 -6C-4 -16-18 -13-18 -1C-18 11 0 19 0 25C0 19 18 11 18 -1C18-13 4-16 0-6Z"
                        fill="#e0245e"
                      />
                    </g>
                  </svg>
                  <div className="pt-tint" />
                  <div className="pt-lines" />
                  <div className="pt-frame" />
                </div>
                <h3>HEALTH · 2046</h3>
                <p>Medicine that predicts, repairs and reaches everyone, even without a hospital nearby.</p>
                <div className="then">
                  <b>2020</b> mRNA vaccines <span>→</span> <b>2046</b> care for all
                </div>
                <Link href="/salles/sante/">Enter the room →</Link>
              </div>
            </div>

            {/* SPACE */}
            <div
              className={`pt-card${openCard === 'space' ? ' open' : ''}`}
              style={{ '--c': '#7aa8ff', '--cc': '#3b5bdb' } as React.CSSProperties}
            >
              <button
                className="pt-chip"
                type="button"
                aria-expanded={openCard === 'space'}
                aria-controls="p-space"
                onClick={(e) => toggleCard('space', e)}
              >
                <span className="ic" aria-hidden="true">🚀</span>
                <span>
                  <b>Space</b>
                  <small>Explore</small>
                </span>
              </button>
              <div className="pt-pop" id="p-space">
                <div className="pt-shot">
                  <svg viewBox="0 0 250 140" aria-hidden="true">
                    <defs>
                      <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#090e3a" />
                        <stop offset="1" stopColor="#4b2a9a" />
                      </linearGradient>
                      <radialGradient id="ea" cx=".3" cy=".3">
                        <stop offset="0" stopColor="#b9fff0" />
                        <stop offset=".5" stopColor="#26c6a0" />
                        <stop offset="1" stopColor="#1760d6" />
                      </radialGradient>
                    </defs>
                    <rect width="250" height="140" fill="url(#gs)" />
                    <circle cx="125" cy="70" r="40" fill="url(#ea)" />
                  </svg>
                  <div className="pt-tint" />
                  <div className="pt-lines" />
                  <div className="pt-frame" />
                </div>
                <h3>SPACE · 2046</h3>
                <p>The sky becomes a shared home: the Moon, Mars, and internet for every village.</p>
                <div className="then">
                  <b>2015</b> first rocket lands itself <span>→</span> <b>2046</b> Mars
                </div>
                <Link href="/salles/espace/">Enter the room →</Link>
              </div>
            </div>

            {/* ENVIRONMENT */}
            <div
              className={`pt-card${openCard === 'env' ? ' open' : ''}`}
              style={{ '--c': '#5ee09a', '--cc': '#1f9d55' } as React.CSSProperties}
            >
              <button
                className="pt-chip"
                type="button"
                aria-expanded={openCard === 'env'}
                aria-controls="p-env"
                onClick={(e) => toggleCard('env', e)}
              >
                <span className="ic" aria-hidden="true">🌍</span>
                <span>
                  <b>Environment</b>
                  <small>Restore</small>
                </span>
              </button>
              <div className="pt-pop" id="p-env">
                <div className="pt-shot">
                  <svg viewBox="0 0 250 140" aria-hidden="true">
                    <defs>
                      <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#9fe6ff" />
                        <stop offset="1" stopColor="#eaffd6" />
                      </linearGradient>
                    </defs>
                    <rect width="250" height="140" fill="url(#ge)" />
                    <path d="M0 140V105Q60 80 120 105T250 100V140Z" fill="#6fd98f" />
                  </svg>
                  <div className="pt-tint" />
                  <div className="pt-lines" />
                  <div className="pt-frame" />
                </div>
                <h3>ENVIRONMENT · 2046</h3>
                <p>Cities that breathe, oceans that heal and deserts that turn green again.</p>
                <div className="then">
                  <b>2015</b> Paris Agreement <span>→</span> <b>2046</b> net zero
                </div>
                <Link href="/salles/environnement/">Enter the room →</Link>
              </div>
            </div>

            {/* TECHNOLOGY */}
            <div
              className={`pt-card${openCard === 'tech' ? ' open' : ''}`}
              style={{ '--c': '#b99bff', '--cc': '#6d3be0' } as React.CSSProperties}
            >
              <button
                className="pt-chip"
                type="button"
                aria-expanded={openCard === 'tech'}
                aria-controls="p-tech"
                onClick={(e) => toggleCard('tech', e)}
              >
                <span className="ic" aria-hidden="true">🤖</span>
                <span>
                  <b>Technology</b>
                  <small>Empower</small>
                </span>
              </button>
              <div className="pt-pop" id="p-tech">
                <div className="pt-shot">
                  <svg viewBox="0 0 250 140" aria-hidden="true">
                    <defs>
                      <linearGradient id="gt" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#070b26" />
                        <stop offset="1" stopColor="#2a1170" />
                      </linearGradient>
                    </defs>
                    <rect width="250" height="140" fill="url(#gt)" />
                    <rect x="100" y="45" width="50" height="50" rx="9" fill="#131a4d" stroke="#7dfcff" strokeWidth="2.2" />
                  </svg>
                  <div className="pt-tint" />
                  <div className="pt-lines" />
                  <div className="pt-frame" />
                </div>
                <h3>TECHNOLOGY · 2046</h3>
                <p>AI that serves people: open, ethical, frugal and understood by everyone.</p>
                <div className="then">
                  <b>2007</b> the smartphone era <span>→</span> <b>2046</b> AI for all
                </div>
                <Link href="/salles/technologie/">Enter the room →</Link>
              </div>
            </div>
          </div>

          <div className="pt-actions">
            <Link className="pt-cta" href="/musee/">
              Begin visit (Musée 2006–2046) <span aria-hidden="true">→</span>
            </Link>
            <Link className="pt-cta pt-cta-alt" href="/time-shift/">
              TIME//SHIFT
            </Link>
            <Link className="pt-cta pt-cta-alt" href="/chronos/">
              CHRONOS
            </Link>
            <Link className="pt-cta pt-cta-alt" href="/cyber-escape">
              Cyber Escape
            </Link>
            <Link className="pt-cta pt-cta-alt" href="/inspecteur-pixel">
              Inspecteur Pixel
            </Link>
            <Link className="pt-cta pt-cta-alt" href="/detective-ia">
              Turing-46
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
