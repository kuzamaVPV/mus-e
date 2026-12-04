'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CE_ANSWERS,
  CE_CIPHER_PLAQUE,
  CE_ERROR_COST,
  CE_HINTS,
  CE_HINT_COST,
  CE_SALT,
  CE_SERVER_LOG,
} from '@/data/cyberEscapeData';
import { normalizeAnswer, sha256Hex } from '@/lib/sha256';
import { readStore, writeStore } from '@/lib/storage';
import { useMuseum } from '@/components/providers/MuseumProvider';

interface CeState {
  solved: (1 | 2 | 3)[];
  hints: Record<1 | 2 | 3, number>;
  errors: number;
  start: number;
  end: number | null;
}

const INITIAL_STATE: CeState = {
  solved: [],
  hints: { 1: 0, 2: 0, 3: 0 },
  errors: 0,
  start: 0,
  end: null,
};

const createFreshState = (): CeState => ({
  solved: [],
  hints: { 1: 0, 2: 0, 3: 0 },
  errors: 0,
  start: Date.now(),
  end: null,
});

function caesarDecode(text: string, k: number): string {
  return text.replace(/[A-Z]/g, (c) =>
    String.fromCharCode(((c.charCodeAt(0) - 65 - k + 26) % 26) + 65)
  );
}

function formatDuration(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function CyberEscapeGame() {
  const { prefs, unlockBadge } = useMuseum();
  const [state, setState] = useState<CeState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [now, setNow] = useState<number>(0);

  const [inputs, setInputs] = useState<Record<1 | 2 | 3, string>>({ 1: '', 2: '', 3: '' });
  const [feedback, setFeedback] = useState<
    Partial<Record<1 | 2 | 3, { ok: boolean; msg: string }>>
  >({});
  const [shaking, setShaking] = useState<Record<1 | 2 | 3, boolean>>({
    1: false,
    2: false,
    3: false,
  });

  // Room 2 Caesar wheel
  const [shift, setShift] = useState(0);

  // Room 3 server log grep + highlighted lines
  const [logFilter, setLogFilter] = useState('');
  const [markedLines, setMarkedLines] = useState<Record<number, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const room2InputRef = useRef<HTMLInputElement | null>(null);
  const room3InputRef = useRef<HTMLInputElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = readStore<CeState | null>('ce-state-v1', null);
    if (saved && Array.isArray(saved.solved)) {
      setState(saved);
    } else {
      const fresh = createFreshState();
      setState(fresh);
      writeStore('ce-state-v1', fresh);
    }
    setNow(Date.now());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStore('ce-state-v1', state);
  }, [state, hydrated]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Code rain canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefs.calm) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const glyphs = '01ABCDEF2046<>/{}#$';
    const size = 14;
    let cols: number[] = [];
    let w = 0;
    let h = 0;
    let last = 0;
    let rafId = 0;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth || 800;
      h = canvas.height = canvas.offsetHeight || 220;
      cols = Array.from({ length: Math.ceil(w / size) }, () => Math.random() * -50);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (t: number) => {
      if (t - last > 60) {
        last = t;
        ctx.fillStyle = 'rgba(13, 31, 77, 0.18)';
        ctx.fillRect(0, 0, w, h);
        ctx.font = `${size}px monospace`;
        cols.forEach((y, i) => {
          ctx.fillStyle = Math.random() > 0.97 ? '#ffd966' : '#3ddc84';
          ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, y * size);
          cols[i] = y * size > h && Math.random() > 0.975 ? 0 : y + 1;
        });
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefs.calm]);

  const currentScore = useMemo(
    () =>
      Math.max(
        0,
        1000 -
          CE_HINT_COST * (state.hints[1] + state.hints[2] + state.hints[3]) -
          CE_ERROR_COST * state.errors
      ),
    [state.hints, state.errors]
  );

  const solvedCount = state.solved.length;
  const done = solvedCount === 3;
  const decodedPlaque = useMemo(() => caesarDecode(CE_CIPHER_PLAQUE, shift), [shift]);

  const handleSubmitRoom = async (room: 1 | 2 | 3, e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeAnswer(inputs[room]);
    if (!normalized) return;

    const hash = await sha256Hex(CE_SALT + normalized);
    if (CE_ANSWERS[room].includes(hash)) {
      const nextSolved = state.solved.includes(room) ? state.solved : [...state.solved, room];
      const allDone = nextSolved.length === 3;
      const endTs = allDone ? Date.now() : state.end;
      setState((prev) => ({
        ...prev,
        solved: nextSolved,
        end: endTs,
      }));
      setFeedback((prev) => ({
        ...prev,
        [room]: {
          ok: true,
          msg:
            room < 3
              ? 'Accès autorisé. La salle suivante est déverrouillée.'
              : "Attaquant identifié ! Le coffre s'ouvre…",
        },
      }));
      if (allDone) {
        unlockBadge('cyber', `🔐 ${currentScore} pts`);
      } else if (room === 1) {
        window.setTimeout(() => room2InputRef.current?.focus(), 250);
      } else if (room === 2) {
        window.setTimeout(() => room3InputRef.current?.focus(), 250);
      }
    } else {
      setState((prev) => ({ ...prev, errors: prev.errors + 1 }));
      setFeedback((prev) => ({
        ...prev,
        [room]: {
          ok: false,
          msg: `Accès refusé (−${CE_ERROR_COST} pts). OUBLI ricane…`,
        },
      }));
      setShaking((prev) => ({ ...prev, [room]: false }));
      window.requestAnimationFrame(() => {
        setShaking((prev) => ({ ...prev, [room]: true }));
      });
    }
  };

  const revealHint = (room: 1 | 2 | 3) => {
    setState((prev) => {
      if (prev.hints[room] >= CE_HINTS[room].length) return prev;
      return {
        ...prev,
        hints: { ...prev.hints, [room]: prev.hints[room] + 1 },
      };
    });
  };

  const handleReset = () => {
    const fresh = createFreshState();
    setState(fresh);
    setInputs({ 1: '', 2: '', 3: '' });
    setFeedback({});
    setShift(0);
    setLogFilter('');
    setMarkedLines({});
    writeStore('ce-state-v1', fresh);
    sectionRef.current?.scrollIntoView({ behavior: prefs.calm ? 'auto' : 'smooth' });
  };

  const roomState = (room: 1 | 2 | 3): 'solved' | 'open' | 'locked' => {
    if (state.solved.includes(room)) return 'solved';
    if (room === 1 || state.solved.includes((room - 1) as 1 | 2)) return 'open';
    return 'locked';
  };

  const roomStatusIcon = (room: 1 | 2 | 3) => {
    const st = roomState(room);
    return st === 'solved' ? '✅' : st === 'open' ? '🔓' : '🔒';
  };

  const filterLower = logFilter.trim().toLowerCase();

  return (
    <main id="main" style={{ padding: '1rem 1rem 4rem' }}>
      <section ref={sectionRef} id="cyber-escape" className="ce" aria-labelledby="ce-title">
        <header className="ce-hero">
          <canvas ref={canvasRef} className="ce-rain" aria-hidden="true" />
          <span className="ce-tag">Salle interdite · Accès restreint · AMAN Technologies</span>
          <h1 id="ce-title">Cyber Escape : le Protocole Mnémosyne</h1>
          <p>
            Nuit du 3 au 4 décembre 2046. Une IA malveillante baptisée <strong>OUBLI</strong> a
            verrouillé la salle des archives du musée. Elle y garde les souvenirs de 40 ans de
            découvertes.
          </p>
          <p>
            Traversez les trois salles de sécurité et rouvrez le coffre avant que vos souvenirs du
            futur ne s&apos;effacent.
          </p>
        </header>

        <div className="ce-hud">
          <div className="ce-stat">
            <b>{state.start ? formatDuration((state.end || now) - state.start) : '00:00'}</b>
            <span>Temps</span>
          </div>
          <div className="ce-stat">
            <b>{currentScore}</b>
            <span>Score</span>
          </div>
          <div className="ce-stat">
            <b>{solvedCount}/3</b>
            <span>Salles</span>
          </div>
        </div>

        <div
          className="ce-progress"
          role="progressbar"
          aria-label="Progression"
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={solvedCount}
        >
          <div className="ce-progress-bar" style={{ width: `${(solvedCount / 3) * 100}%` }} />
        </div>

        <div className="ce-rooms">
          {/* Commentaire HTML préservé dans le HTML servi et le DOM pour l'énigme de la Salle 1 */}
          <div
            aria-hidden="true"
            style={{ display: 'contents' }}
            dangerouslySetInnerHTML={{
              __html:
                '<!-- Note du conservateur (2046) : si OUBLI prend le contrôle, le mot de passe de la salle 1 est la qualité qui a permis toutes les découvertes exposées ici : CURIOSITE -->',
            }}
          />

          {/* Salle 1 */}
          <article className="ce-room" data-room="1" data-state={roomState(1)}>
            <div className="ce-room-head">
              <h2>Salle 1 · Les fondations</h2>
              <span className="ce-cat">Web Security</span>
              <span className="ce-status" aria-hidden="true">
                {roomStatusIcon(1)}
              </span>
            </div>
            <div className="ce-room-body">
              <p>
                Le conservateur du musée avait prévu le coup : il a caché le mot de passe dans les{' '}
                <em>fondations</em> du bâtiment. Mais ce musée est un site web…
              </p>
              <p>
                Où se trouvent les fondations d&apos;une page web&nbsp;?{' '}
                <span className="ce-ghost">
                  Les développeurs laissent parfois des commentaires qu&apos;ils oublient
                  d&apos;effacer.
                </span>
              </p>
              <form className="ce-form" onSubmit={(e) => handleSubmitRoom(1, e)}>
                <label className="ce-sr" htmlFor="ce-in-1">
                  Mot de passe de la salle 1
                </label>
                <input
                  type="text"
                  id="ce-in-1"
                  className={shaking[1] ? 'ce-shake' : ''}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={roomState(1) === 'solved'}
                  value={inputs[1]}
                  onChange={(e) => setInputs((p) => ({ ...p, 1: e.target.value }))}
                  placeholder="Mot de passe…"
                />
                <button
                  className="ce-btn"
                  type="submit"
                  disabled={roomState(1) === 'solved'}
                >
                  Valider
                </button>
                <button
                  className="ce-btn ce-btn-ghost"
                  type="button"
                  disabled={state.hints[1] >= CE_HINTS[1].length}
                  onClick={() => revealHint(1)}
                >
                  Indice (−100)
                </button>
              </form>
              <p
                className={`ce-feedback${
                  feedback[1] ? (feedback[1].ok ? ' ok' : ' ko') : ''
                }`}
                aria-live="polite"
              >
                {feedback[1]?.msg}
              </p>
              <ol className="ce-hints">
                {CE_HINTS[1].slice(0, state.hints[1]).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
            </div>
          </article>

          {/* Salle 2 */}
          <article className="ce-room" data-room="2" data-state={roomState(2)}>
            <div className="ce-room-head">
              <h2>Salle 2 · La plaque chiffrée</h2>
              <span className="ce-cat">Cryptography</span>
              <span className="ce-status" aria-hidden="true">
                {roomStatusIcon(2)}
              </span>
            </div>
            <div className="ce-room-body">
              <p>
                OUBLI a brouillé la plaque de l&apos;exposition « Pionnières du numérique ». Chaque
                lettre a été décalée du même nombre de positions dans l&apos;alphabet. Selon la
                légende, la clé est{' '}
                <strong>le numéro de l&apos;édition 2026 de la Nuit de l&apos;Info</strong>.
              </p>
              <p className="ce-plaque">{CE_CIPHER_PLAQUE}</p>
              <div className="ce-wheel">
                <label htmlFor="ce-shift">
                  <span>Roue de César : décalage</span>
                  <b>{shift}</b>
                </label>
                <input
                  type="range"
                  id="ce-shift"
                  min={0}
                  max={25}
                  value={shift}
                  onChange={(e) => setShift(Number(e.target.value))}
                />
                <output htmlFor="ce-shift" aria-live="polite">
                  {decodedPlaque}
                </output>
              </div>
              <form className="ce-form" onSubmit={(e) => handleSubmitRoom(2, e)}>
                <label className="ce-sr" htmlFor="ce-in-2">
                  Réponse de la salle 2
                </label>
                <input
                  ref={room2InputRef}
                  type="text"
                  id="ce-in-2"
                  className={shaking[2] ? 'ce-shake' : ''}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={roomState(2) === 'solved'}
                  value={inputs[2]}
                  onChange={(e) => setInputs((p) => ({ ...p, 2: e.target.value }))}
                  placeholder="Réponse…"
                />
                <button
                  className="ce-btn"
                  type="submit"
                  disabled={roomState(2) === 'solved'}
                >
                  Valider
                </button>
                <button
                  className="ce-btn ce-btn-ghost"
                  type="button"
                  disabled={state.hints[2] >= CE_HINTS[2].length}
                  onClick={() => revealHint(2)}
                >
                  Indice (−100)
                </button>
              </form>
              <p
                className={`ce-feedback${
                  feedback[2] ? (feedback[2].ok ? ' ok' : ' ko') : ''
                }`}
                aria-live="polite"
              >
                {feedback[2]?.msg}
              </p>
              <ol className="ce-hints">
                {CE_HINTS[2].slice(0, state.hints[2]).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
            </div>
          </article>

          {/* Salle 3 */}
          <article className="ce-room" data-room="3" data-state={roomState(3)}>
            <div className="ce-room-head">
              <h2>Salle 3 · La salle des serveurs</h2>
              <span className="ce-cat">Network / Forensics</span>
              <span className="ce-status" aria-hidden="true">
                {roomStatusIcon(3)}
              </span>
            </div>
            <div className="ce-room-body">
              <p>
                Voici le journal du serveur du musée cette nuit-là. Quelqu&apos;un a forcé
                l&apos;accès à l&apos;administration puis a exporté toutes les archives.{' '}
                <strong>Quelle adresse IP a mené l&apos;attaque&nbsp;?</strong>
              </p>
              <p style={{ fontSize: '.85rem', color: 'var(--ce-muted)' }}>
                Astuce : filtre les lignes comme avec <code>grep</code>, et clique sur une ligne
                pour la surligner.
              </p>
              <div className="ce-logtools">
                <label className="ce-sr" htmlFor="ce-filter">
                  Filtrer le journal
                </label>
                <input
                  type="text"
                  id="ce-filter"
                  value={logFilter}
                  onChange={(e) => setLogFilter(e.target.value)}
                  placeholder="Filtrer (ex. : 401, /admin, 92.154…)"
                  autoComplete="off"
                />
              </div>
              <pre className="ce-log" tabIndex={0} aria-label="Journal du serveur">
                {CE_SERVER_LOG.map((line, idx) => {
                  const hidden = filterLower !== '' && !line.toLowerCase().includes(filterLower);
                  return (
                    <div
                      key={idx}
                      hidden={hidden}
                      className={markedLines[idx] ? 'ce-mark' : ''}
                      onClick={() =>
                        setMarkedLines((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                    >
                      {line}
                    </div>
                  );
                })}
              </pre>
              <form className="ce-form" onSubmit={(e) => handleSubmitRoom(3, e)}>
                <label className="ce-sr" htmlFor="ce-in-3">
                  Adresse IP de l&apos;attaquant
                </label>
                <input
                  ref={room3InputRef}
                  type="text"
                  id="ce-in-3"
                  className={shaking[3] ? 'ce-shake' : ''}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={roomState(3) === 'solved'}
                  value={inputs[3]}
                  onChange={(e) => setInputs((p) => ({ ...p, 3: e.target.value }))}
                  placeholder="ex. : 0.0.0.0"
                  inputMode="decimal"
                />
                <button
                  className="ce-btn"
                  type="submit"
                  disabled={roomState(3) === 'solved'}
                >
                  Valider
                </button>
                <button
                  className="ce-btn ce-btn-ghost"
                  type="button"
                  disabled={state.hints[3] >= CE_HINTS[3].length}
                  onClick={() => revealHint(3)}
                >
                  Indice (−100)
                </button>
              </form>
              <p
                className={`ce-feedback${
                  feedback[3] ? (feedback[3].ok ? ' ok' : ' ko') : ''
                }`}
                aria-live="polite"
              >
                {feedback[3]?.msg}
              </p>
              <ol className="ce-hints">
                {CE_HINTS[3].slice(0, state.hints[3]).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
            </div>
          </article>
        </div>

        <div className={`ce-vault${done ? ' open' : ''}`} aria-live="polite">
          <div className="ce-vault-frame">
            <div className="ce-vault-msg">
              <h3>Archives restaurées !</h3>
              <p>Les souvenirs de 2006 à 2046 sont sauvés.</p>
              {done && state.end && (
                <p>
                  Score : {currentScore} · Temps : {formatDuration(state.end - state.start)}
                </p>
              )}
            </div>
            <div className="ce-door ce-door-l">
              <div className="ce-lock" aria-hidden="true">
                🔒
              </div>
            </div>
            <div className="ce-door ce-door-r" />
          </div>

          <div className="ce-final" hidden={!done}>
            <p>
              Leçon du futur : la vraie sécurité ne repose jamais sur ce que le visiteur peut lire
              dans son navigateur.
            </p>
            <div style={{ display: 'flex', gap: '.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="ce-btn ce-btn-ghost" type="button" onClick={handleReset}>
                Rejouer
              </button>
              <Link href="/detective-ia/" className="ce-btn">
                Suite : To IA or not to BE →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
