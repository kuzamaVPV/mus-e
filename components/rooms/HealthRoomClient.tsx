'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  HEALTH_DILEMMAS,
  HEALTH_EXHIBITS,
  HEALTH_ICONS_SVG_PATHS,
  HEALTH_QUIZ,
} from '@/data/healthExhibits';
import { useMuseum } from '@/components/providers/MuseumProvider';
import { speakText } from '@/lib/speech';
import { RoomFloatingNav } from '@/components/layout/RoomFloatingNav';

const QUIZ_ICON_INDICES = [0, 3, 4, 9, 14, 16];
const CONFETTI_EMOJIS = ['💉', '💊', '🩺', '🧬', '🫀', '🧪', '🩹', '🔬', '🏥', '🦠'];

interface JarPaper {
  id: number;
  title: string;
  left: number;
  bottom: number;
  rot: number;
}

export function HealthRoomClient() {
  const { prefs, unlockBadge } = useMuseum();
  const [darkTheme, setDarkTheme] = useState(false);
  const [openDrawers, setOpenDrawers] = useState<Record<number, boolean>>({});
  const [allOpen, setAllOpen] = useState(false);

  // Vaccine race
  const [classicPct, setClassicPct] = useState(0);
  const [mrnaPct, setMrnaPct] = useState(0);
  const [raceDone, setRaceDone] = useState(false);
  const raceTimerRef = useRef<number | null>(null);

  // Ethics dilemmas
  const [ethicsPicks, setEthicsPicks] = useState<Record<number, string>>({});

  // Time capsule jar
  const [wishText, setWishText] = useState('');
  const [capsuleMsg, setCapsuleMsg] = useState('');
  const [jarCount, setJarCount] = useState(0);
  const [papers, setPapers] = useState<JarPaper[]>([]);

  // Quiz (3 attempts, locked correct answers)
  const [quizSelected, setQuizSelected] = useState<Record<number, number>>({});
  const [quizLocked, setQuizLocked] = useState<Record<number, boolean>>({});
  const [quizFeedback, setQuizFeedback] = useState<
    Record<number, { ok: boolean; text: string }>
  >({});
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [scoreText, setScoreText] = useState('');
  const [quizFinished, setQuizFinished] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!rootRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      rootRef.current.style.setProperty('--hr-scroll', p.toFixed(3));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raceTimerRef.current) window.clearInterval(raceTimerRef.current);
    };
  }, []);

  const toggleAll = () => {
    const next = !allOpen;
    setAllOpen(next);
    const map: Record<number, boolean> = {};
    HEALTH_EXHIBITS.forEach((_, i) => {
      map[i] = next;
    });
    setOpenDrawers(map);
  };

  const toggleDrawer = (i: number) => {
    setOpenDrawers((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const runRace = () => {
    if (raceTimerRef.current) window.clearInterval(raceTimerRef.current);
    setClassicPct(0);
    setMrnaPct(0);
    setRaceDone(false);

    if (prefs.calm) {
      setClassicPct(100);
      setMrnaPct(100);
      setRaceDone(true);
      return;
    }

    let t = 0;
    raceTimerRef.current = window.setInterval(() => {
      t += 2;
      setMrnaPct(Math.min(100, t * 9.2));
      setClassicPct(Math.min(100, t));
      if (t >= 100) {
        if (raceTimerRef.current) window.clearInterval(raceTimerRef.current);
        setRaceDone(true);
      }
    }, 60);
  };

  const sealCapsule = () => {
    const v = wishText.trim();
    if (!v) {
      setCapsuleMsg('Write a wish first.');
      return;
    }
    setPapers((prev) => {
      const trimmed = prev.length >= 12 ? prev.slice(1) : prev;
      const n = trimmed.length;
      return [
        ...trimmed,
        {
          id: Date.now() + Math.random(),
          title: v,
          left: Math.round(30 + Math.random() * 60),
          bottom: Math.round(22 + Math.min(n, 9) * 9),
          rot: Math.round(Math.random() * 50 - 25),
        },
      ];
    });
    setJarCount((c) => c + 1);
    setWishText('');
    setCapsuleMsg(
      `Message from a 2046 doctor (fiction): “We kept your wish — “${v}” — on the wall of our clinic. We are not there yet everywhere, but the people working on it started with a night like this one.”`
    );
  };

  const launchConfetti = () => {
    if (prefs.calm || typeof document === 'undefined') return;
    for (let k = 0; k < 30; k++) {
      const cf = document.createElement('span');
      cf.setAttribute('aria-hidden', 'true');
      cf.textContent = CONFETTI_EMOJIS[k % CONFETTI_EMOJIS.length];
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
    const answered = HEALTH_QUIZ.filter((_, i) => quizSelected[i] !== undefined).length;
    if (answered < HEALTH_QUIZ.length) {
      setScoreText(
        `Answer all ${HEALTH_QUIZ.length} questions first. This does not use an attempt.`
      );
      return;
    }

    const nextUsed = attemptsUsed + 1;
    const isLast = nextUsed >= 3;
    let currentScore = 0;
    const nextLocked = { ...quizLocked };
    const nextFb: Record<number, { ok: boolean; text: string }> = {};

    HEALTH_QUIZ.forEach((q, i) => {
      const ok = quizSelected[i] === q.answerIndex;
      if (ok) {
        currentScore++;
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

    const newBest = Math.max(bestScore, currentScore);
    setAttemptsUsed(nextUsed);
    setBestScore(newBest);
    setQuizLocked(nextLocked);
    setQuizFeedback(nextFb);

    const finished = isLast || currentScore === HEALTH_QUIZ.length;
    setScoreText(
      `Attempt ${nextUsed} of 3 · Score: ${currentScore} / ${HEALTH_QUIZ.length}${
        finished ? '' : ` · ${3 - nextUsed} attempt${3 - nextUsed === 1 ? '' : 's'} left`
      }`
    );

    if (finished) {
      setQuizFinished(true);
      const badgeLabel =
        newBest === 6 ? '🏥 Or' : newBest >= 4 ? '🩺 Argent' : '🩹 Bronze';
      unlockBadge('health', badgeLabel);
      if (newBest >= 4) launchConfetti();
    }
  };

  const clearUnlockedQuiz = () => {
    const nextSel = { ...quizSelected };
    const nextFb = { ...quizFeedback };
    HEALTH_QUIZ.forEach((_, i) => {
      if (!quizLocked[i]) {
        delete nextSel[i];
        delete nextFb[i];
      }
    });
    setQuizSelected(nextSel);
    setQuizFeedback(nextFb);
    setScoreText('');
  };

  const ethicsCount = Object.keys(ethicsPicks).length;
  const rewardTier =
    bestScore === 6
      ? ['🏥', 'Gold: Museum Curator', 'Perfect score! You remember everything from 2016 to 2026.']
      : bestScore >= 4
      ? ['🩺', 'Silver: Future Explorer', 'Great job! You know the key breakthroughs.']
      : ['🩹', 'Bronze: Curious Visitor', 'Good start! Open the drawers again and learn more.'];

  return (
    <div ref={rootRef} className="health-room" data-theme={darkTheme ? 'dark' : 'light'}>
      <div className="hr-wrap">
        <header className="hr-header">
          <p className="hr-who">Museum of Humanity&apos;s Achievements · Health Room</p>
          <h1>
            <span className="hr-pill" aria-hidden="true">
              💊
            </span>{' '}
            The Pharmacy <span className="hr-fut">of the Future</span>
          </h1>
          <p>
            Ten years that changed medicine (2016–2026). Each drawer holds a “prescription”. Open
            one to see how the project developed: idea, trial, approval, impact.
          </p>
          <div className="hr-tools" role="group" aria-label="Display settings">
            <button
              type="button"
              className="hr-btn"
              aria-label="Switch light or dark theme"
              onClick={() => setDarkTheme((d) => !d)}
            >
              ◐ Theme
            </button>
            <button
              type="button"
              className="hr-btn"
              aria-pressed={allOpen}
              onClick={toggleAll}
            >
              {allOpen ? 'Close all drawers' : 'Open all drawers'}
            </button>
          </div>
        </header>

        <main id="main" className="hr-main">
          <h2>The shelves</h2>
          <div>
            {HEALTH_EXHIBITS.map((ex, i) => {
              const isOpen = !!openDrawers[i];
              return (
                <div key={`${ex.year}-${ex.rx}`} className="hr-shelf">
                  <h3>{ex.year}</h3>
                  <div className="hr-drawer">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`hr-d${i}`}
                      onClick={() => toggleDrawer(i)}
                    >
                      <span
                        className="hr-ic"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{
                          __html: `<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${HEALTH_ICONS_SVG_PATHS[i]}</svg>`,
                        }}
                      />
                      <span className="hr-rx">
                        {ex.rx}
                        <small>{ex.subtitle}</small>
                      </span>
                      <span aria-hidden="true">{isOpen ? '−' : '＋'}</span>
                    </button>

                    <div className="hr-body" id={`hr-d${i}`} hidden={!isOpen}>
                      <span className="hr-tag">Real</span>
                      <p>{ex.text}</p>
                      <p>
                        <strong>Project lifecycle: </strong>
                        {ex.life}
                      </p>
                      <p className="hr-who">Who made it? {ex.who}</p>
                      <button
                        type="button"
                        className="hr-btn"
                        onClick={() => speakText(`${ex.subtitle}. ${ex.text} ${ex.life}`, 'en')}
                      >
                        🔊 Read aloud
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <h2>The Countdown Race</h2>
          <div className="hr-panel">
            <p>How long does a vaccine take? Run the clock and compare.</p>
            <button type="button" className="hr-btn pri" onClick={runRace}>
              ▶ Run the clock
            </button>
            <div className="hr-lane">
              <div>Classic vaccine: about 10 years</div>
              <div className="hr-bar">
                <div className="hr-fill" style={{ width: `${classicPct}%` }}>
                  {raceDone ? '10 years' : ''}
                </div>
              </div>
            </div>
            <div className="hr-lane">
              <div>
                COVID mRNA vaccine: about 11 months, from published virus sequence (Jan 2020) to
                first authorization (Dec 2020)
              </div>
              <div className="hr-bar">
                <div className="hr-fill m" style={{ width: `${mrnaPct}%` }}>
                  {raceDone ? '11 months' : ''}
                </div>
              </div>
            </div>
            <p className="hr-out" aria-live="polite">
              {raceDone ? 'Result: the mRNA vaccine took roughly one tenth of the time.' : ''}
            </p>
            <p className="hr-who">
              Humans behind the speed: decades of mRNA research, huge trials run in parallel, and
              manufacturing started before approval.
            </p>
          </div>

          <h2 id="ethics">The Ethics Door: “Should we?”</h2>
          <div className="hr-panel hr-door">
            <p>
              Progress is also about limits. Choose a position on each dilemma. Answers stay on your
              device.
            </p>
            {HEALTH_DILEMMAS.map((d, i) => (
              <fieldset key={d.question}>
                <legend>{d.question}</legend>
                {d.options.map((opt) => (
                  <label key={opt} style={{ display: 'block' }}>
                    <input
                      type="radio"
                      name={`eth-${i}`}
                      checked={ethicsPicks[i] === opt}
                      onChange={() => setEthicsPicks((prev) => ({ ...prev, [i]: opt }))}
                    />{' '}
                    {opt}
                  </label>
                ))}
              </fieldset>
            ))}
            <p className="hr-out" aria-live="polite">
              {ethicsCount > 0 &&
                `${ethicsCount} of 3 answered.${
                  ethicsCount === 3
                    ? ' Every answer has trade-offs: experts disagree, and the debate itself is part of progress.'
                    : ''
                }`}
            </p>
          </div>

          <h2>The Time Capsule from 2046</h2>
          <div className="hr-cap">
            <p>
              <span className="hr-tag f">Imagined</span> Everything in this capsule is fiction. Write
              one health wish.
            </p>
            <label htmlFor="hr-wish">Your wish for 2046</label>
            <textarea
              id="hr-wish"
              rows={2}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="e.g. a universal flu vaccine"
            />
            <p>
              <button type="button" className="hr-btn pri" onClick={sealCapsule}>
                Seal the capsule
              </button>
            </p>
            <p className="hr-out" aria-live="polite">
              {capsuleMsg}
            </p>

            <div
              className="hr-jar"
              role="img"
              aria-label={
                jarCount === 0
                  ? 'Empty jar'
                  : `Jar with ${jarCount} ${jarCount === 1 ? 'wish' : 'wishes'}`
              }
            >
              <div>
                {papers.map((p) => (
                  <div
                    key={p.id}
                    className="hr-paper"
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
              <svg viewBox="0 0 160 200" aria-hidden="true">
                <path
                  d="M40 40h80v8c14 6 22 18 22 34v84c0 12-10 22-22 22H40c-12 0-22-10-22-22V82c0-16 8-28 22-34z"
                  fill="#ffffff"
                  fillOpacity=".22"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  d="M32 90v60"
                  stroke="#ffffff"
                  strokeOpacity=".6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <rect
                  x="70"
                  y="10"
                  width="76"
                  height="14"
                  rx="4"
                  transform="rotate(-20 108 17)"
                  fill="currentColor"
                />
                <text
                  x="80"
                  y="120"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="700"
                  fill="currentColor"
                  opacity=".55"
                >
                  2046
                </text>
              </svg>
            </div>
            <p className="hr-who" style={{ textAlign: 'center' }}>
              {jarCount === 0
                ? 'The jar is empty.'
                : `${jarCount} ${jarCount === 1 ? 'wish' : 'wishes'} in the jar.`}
            </p>
          </div>

          <h2 id="quiz-title">Test your knowledge</h2>
          <div className="hr-panel">
            <p>Six questions about what you just visited. You have 3 attempts. Correct answers stay locked.</p>
            {HEALTH_QUIZ.map((q, i) => (
              <fieldset key={q.question}>
                <legend>
                  {i + 1}. {q.question}
                </legend>
                <div className="hr-qpic" aria-hidden="true">
                  <span
                    className="hr-ic"
                    dangerouslySetInnerHTML={{
                      __html: `<svg viewBox="0 0 48 48" width="52" height="52" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${
                        HEALTH_ICONS_SVG_PATHS[QUIZ_ICON_INDICES[i]]
                      }</svg>`,
                    }}
                  />
                </div>
                {q.options.map((opt, j) => (
                  <label key={opt} style={{ display: 'block' }}>
                    <input
                      type="radio"
                      name={`hr-z${i}`}
                      disabled={quizFinished || !!quizLocked[i]}
                      checked={quizSelected[i] === j}
                      onChange={() => setQuizSelected((prev) => ({ ...prev, [i]: j }))}
                    />{' '}
                    {opt}
                  </label>
                ))}
                {quizFeedback[i] && (
                  <p className="hr-who" style={{ fontWeight: 600 }}>
                    {quizFeedback[i].ok ? '💚 ' : '🩹 '}
                    {quizFeedback[i].text}
                  </p>
                )}
              </fieldset>
            ))}

            <p style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="hr-btn pri"
                disabled={quizFinished}
                onClick={checkQuiz}
              >
                Check answers
              </button>
              <button
                type="button"
                className="hr-btn"
                disabled={quizFinished}
                onClick={clearUnlockedQuiz}
              >
                Clear answers
              </button>
            </p>
            <p className="hr-out" aria-live="polite">
              {scoreText}
            </p>

            {quizFinished && (
              <div className="hr-reward" role="status">
                <div className="big">{rewardTier[0]}</div>
                <strong>Reward unlocked: {rewardTier[1]}</strong>
                <p>{rewardTier[2]}</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <RoomFloatingNav
        nextHref="/salles/espace/"
        nextLabel="Go to Space Room (2036–2046)"
        variant="health"
      />
    </div>
  );
}
