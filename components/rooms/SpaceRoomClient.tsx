'use client';

import React, { useMemo, useState } from 'react';
import { SPACE_MISSIONS, SPACE_QUIZ } from '@/data/spaceMissions';
import { useMuseum } from '@/components/providers/MuseumProvider';
import { speakText } from '@/lib/speech';
import { RoomFloatingNav } from '@/components/layout/RoomFloatingNav';

const SPACE_CONFETTI = ['🚀', '🛰️', '🌕', '🪐', '⭐', '☄️', '🌌', '🛸'];
const BG_EMOJIS = ['🚀', '🛰️', '🌕', '🪐', '☄️', '🔭', '👩‍🚀', '🌍', '🛸', '⭐', '🌌', '☀️'];

interface CapsulePaper {
  id: number;
  title: string;
  left: number;
  bottom: number;
  rot: number;
}

export function SpaceRoomClient() {
  const { prefs, unlockBadge } = useMuseum();
  const [openMissions, setOpenMissions] = useState<Record<number, boolean>>({});
  const [allOpen, setAllOpen] = useState(false);

  // Star wish capsule
  const [wishText, setWishText] = useState('');
  const [capsuleOut, setCapsuleOut] = useState('');
  const [wishCount, setWishCount] = useState(0);
  const [papers, setPapers] = useState<CapsulePaper[]>([]);

  // Quiz
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [locked, setLocked] = useState<Record<number, boolean>>({});
  const [feedback, setFeedback] = useState<Record<number, { ok: boolean; text: string }>>({});
  const [used, setUsed] = useState(0);
  const [best, setBest] = useState(0);
  const [scoreText, setScoreText] = useState('');
  const [finished, setFinished] = useState(false);

  // Deterministic decorative stars so SSR/client hydration matches cleanly
  const decorativeStars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, k) => ({
        left: ((k * 37) % 97) + 1,
        top: ((k * 53) % 95) + 2,
        size: 1 + (k % 3),
        delay: -((k * 0.4) % 3),
        duration: 2 + (k % 3),
      })),
    []
  );

  const toggleAll = () => {
    const next = !allOpen;
    setAllOpen(next);
    const map: Record<number, boolean> = {};
    SPACE_MISSIONS.forEach((_, i) => {
      map[i] = next;
    });
    setOpenMissions(map);
  };

  const launchWish = () => {
    const v = wishText.trim();
    if (!v) {
      setCapsuleOut('Write a wish first.');
      return;
    }
    setPapers((prev) => {
      const trimmed = prev.length >= 10 ? prev.slice(1) : prev;
      const n = trimmed.length;
      return [
        ...trimmed,
        {
          id: Date.now() + Math.random(),
          title: v,
          left: Math.round(30 + Math.random() * 80),
          bottom: Math.round(10 + (n % 7) * 15),
          rot: Math.round(Math.random() * 50 - 25),
        },
      ];
    });
    setWishCount((c) => c + 1);
    setWishText('');
    setCapsuleOut(
      `Message from the year 2046 (fiction): “We kept your wish: “${v}”. Space is still big, and there is room for it.”`
    );
  };

  const launchConfetti = () => {
    if (prefs.calm || typeof document === 'undefined') return;
    for (let k = 0; k < 30; k++) {
      const cf = document.createElement('span');
      cf.setAttribute('aria-hidden', 'true');
      cf.textContent = SPACE_CONFETTI[k % SPACE_CONFETTI.length];
      cf.style.cssText = `position:fixed;top:-30px;left:${Math.random() * 95}vw;font-size:24px;pointer-events:none;z-index:99`;
      document.body.appendChild(cf);
      const anim = cf.animate(
        [
          { transform: 'translateY(0) rotate(0)', opacity: 1 },
          { transform: 'translateY(110vh) rotate(360deg)', opacity: 0.8 },
        ],
        { duration: 1800 + Math.random() * 1500, easing: 'ease-in' }
      );
      anim.onfinish = () => cf.remove();
    }
  };

  const checkQuiz = () => {
    const answered = SPACE_QUIZ.filter((_, i) => selected[i] !== undefined).length;
    if (answered < SPACE_QUIZ.length) {
      setScoreText(
        `Answer all ${SPACE_QUIZ.length} questions first. This does not use an attempt.`
      );
      return;
    }

    const nextUsed = used + 1;
    const isLast = nextUsed >= 3;
    let s = 0;
    const nextLocked = { ...locked };
    const nextFb: Record<number, { ok: boolean; text: string }> = {};

    SPACE_QUIZ.forEach((q, i) => {
      const ok = selected[i] === q.answerIndex;
      if (ok) {
        s++;
        nextLocked[i] = true;
        nextFb[i] = { ok: true, text: `Correct! ${q.explanation}` };
      } else {
        nextFb[i] = {
          ok: false,
          text: isLast
            ? `Not quite. Correct answer: ${q.options[q.answerIndex]}. ${q.explanation}`
            : 'Not quite. Try again!',
        };
      }
    });

    const newBest = Math.max(best, s);
    setUsed(nextUsed);
    setBest(newBest);
    setLocked(nextLocked);
    setFeedback(nextFb);

    const done = isLast || s === SPACE_QUIZ.length;
    setScoreText(
      `Attempt ${nextUsed} of 3 · Score: ${s} / ${SPACE_QUIZ.length}${
        done ? '' : ` · ${3 - nextUsed} attempt${3 - nextUsed === 1 ? '' : 's'} left`
      }`
    );

    if (done) {
      setFinished(true);
      const badgeLabel =
        newBest === SPACE_QUIZ.length
          ? '🌟 Or'
          : newBest >= 3
          ? '🚀 Argent'
          : '🛰️ Bronze';
      unlockBadge('space', badgeLabel);
      if (newBest >= 3) launchConfetti();
    }
  };

  const resetUnlocked = () => {
    const nextSel = { ...selected };
    const nextFb = { ...feedback };
    SPACE_QUIZ.forEach((_, i) => {
      if (!locked[i]) {
        delete nextSel[i];
        delete nextFb[i];
      }
    });
    setSelected(nextSel);
    setFeedback(nextFb);
    setScoreText('');
  };

  const reward =
    best === SPACE_QUIZ.length
      ? ['🌟', 'Gold: Mission Commander', 'Perfect score! You remember the whole mission.']
      : best >= 3
      ? ['🚀', 'Silver: Space Pilot', 'Great flight! You know the key missions.']
      : ['🛰️', 'Bronze: Cadet', 'Good start! Open the missions again and try once more.'];

  return (
    <div className="space-room">
      <div className="sp-bg" aria-hidden="true">
        {decorativeStars.map((st, idx) => (
          <div
            key={idx}
            className="sp-st"
            style={{
              left: `${st.left}%`,
              top: `${st.top}%`,
              width: `${st.size}px`,
              height: `${st.size}px`,
              animationDelay: `${st.delay}s`,
              animationDuration: `${st.duration}s`,
            }}
          />
        ))}
        {BG_EMOJIS.map((em, idx) => (
          <div
            key={em + idx}
            className="sp-float"
            style={{
              left: `${(idx * 8.1) % 92}%`,
              fontSize: `${24 + (idx % 4) * 6}px`,
              animationDuration: `${18 + (idx % 5) * 4}s`,
              animationDelay: `-${idx * 2.2}s`,
            }}
          >
            {em}
          </div>
        ))}
      </div>

      <header className="sp-header">
        <div className="sp-planet" aria-hidden="true" />
        <h1>MISSION 2046</h1>
        <p>The Space Room: ten years of space, from 2036 to 2046.</p>
        <p className="sp-note">
          <span className="sp-tag">Imagined</span> You came back from the future, so everything here
          is a vision of what could happen, not a real event.
        </p>
        <p>
          <button
            type="button"
            className="sp-btn sp-glow"
            aria-pressed={allOpen}
            onClick={toggleAll}
          >
            {allOpen ? 'Close all missions' : 'Open all missions'}
          </button>
        </p>
      </header>

      <main id="main" className="sp-main">
        <h2>Mission log</h2>
        <div className="sp-tl">
          {SPACE_MISSIONS.map((m, i) => {
            const isOpen = !!openMissions[i];
            return (
              <div key={m.year + m.title} className="sp-it">
                <span className="sp-node" aria-hidden="true">
                  {m.icon}
                </span>
                <div className="sp-box">
                  <button
                    type="button"
                    className="sp-card"
                    aria-expanded={isOpen}
                    aria-controls={`sp-p${i}`}
                    onClick={() =>
                      setOpenMissions((prev) => ({ ...prev, [i]: !prev[i] }))
                    }
                  >
                    <small>{m.year} · Imagined</small>
                    <strong>{m.title}</strong>
                    <em>{m.subtitle}</em>
                  </button>
                  <div className="sp-pn" id={`sp-p${i}`} hidden={!isOpen}>
                    <p>{m.description}</p>
                    <p>
                      <strong>How it happens: </strong>
                      {m.steps}
                    </p>
                    <p className="sp-who">Who makes it? {m.who}</p>
                    <button
                      type="button"
                      className="sp-btn"
                      onClick={() => speakText(`${m.title}. ${m.description}`, 'en')}
                    >
                      🔊 Read aloud
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <h2>Message to the stars</h2>
        <div className="sp-panel">
          <p>
            <span className="sp-tag">Imagined</span> Write one wish for space. It goes into the
            capsule.
          </p>
          <label htmlFor="sp-wish">Your wish for 2046</label>
          <textarea
            id="sp-wish"
            rows={2}
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
            placeholder="e.g. a trip to Mars for everyone"
          />
          <p>
            <button type="button" className="sp-btn pri" onClick={launchWish}>
              Launch the wish
            </button>
          </p>

          <div
            className="sp-bowl"
            role="img"
            aria-label={
              wishCount === 0
                ? 'Empty capsule'
                : `Capsule with ${wishCount} ${wishCount === 1 ? 'wish' : 'wishes'}`
            }
          >
            <div className="sp-lab">2046</div>
            {papers.map((p) => (
              <div
                key={p.id}
                className="sp-paper"
                title={p.title}
                style={
                  {
                    left: `${p.left}px`,
                    bottom: `${p.bottom}px`,
                    '--r': `${p.rot}deg`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <p className="sp-who" style={{ textAlign: 'center' }}>
            {wishCount === 0
              ? 'The capsule is empty.'
              : `${wishCount} ${wishCount === 1 ? 'wish' : 'wishes'} in the capsule.`}
          </p>
          <p aria-live="polite">{capsuleOut}</p>
        </div>

        <h2>Mission quiz</h2>
        <div className="sp-panel">
          <p>Five questions about the missions. You have 3 attempts. Correct answers stay locked.</p>
          {SPACE_QUIZ.map((q, i) => (
            <fieldset key={q.question}>
              <legend>
                {i + 1}. {q.question}
              </legend>
              <div className="sp-qp" aria-hidden="true">
                {q.emoji}
              </div>
              {q.options.map((opt, j) => (
                <label key={opt}>
                  <input
                    type="radio"
                    name={`sp-z${i}`}
                    disabled={finished || !!locked[i]}
                    checked={selected[i] === j}
                    onChange={() => setSelected((prev) => ({ ...prev, [i]: j }))}
                  />{' '}
                  {opt}
                </label>
              ))}
              {feedback[i] && (
                <p className="sp-fb">
                  <b aria-hidden="true">{feedback[i].ok ? '🚀✨' : '☄️'}</b>
                  <span>{feedback[i].text}</span>
                </p>
              )}
            </fieldset>
          ))}

          <p style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="sp-btn pri"
              disabled={finished}
              onClick={checkQuiz}
            >
              Check answers
            </button>
            <button
              type="button"
              className="sp-btn"
              disabled={finished}
              onClick={resetUnlocked}
            >
              Clear answers
            </button>
          </p>
          <p aria-live="polite">{scoreText}</p>

          {finished && (
            <div className="sp-reward" role="status">
              <div className="big">{reward[0]}</div>
              <strong>Reward unlocked: {reward[1]}</strong>
              <p>{reward[2]}</p>
            </div>
          )}
        </div>
      </main>

      <RoomFloatingNav
        nextHref="/cyber-escape/"
        nextLabel="Go to Cyber Escape Challenge"
        variant="space"
      />
    </div>
  );
}
