'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  DetectiveSession,
  createInitialSession,
  getOpeningMessage,
  stepDetective,
} from '@/lib/detectiveEngine';
import { useMuseum } from '@/components/providers/MuseumProvider';

interface ChatMessage {
  id: number;
  sender: 'detective' | 'visitor' | 'system';
  text: string;
}

export function IaDetectiveChat() {
  const { unlockBadge } = useMuseum();
  const [session, setSession] = useState<DetectiveSession>(createInitialSession);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: 'detective', text: getOpeningMessage() },
  ]);
  const [draft, setDraft] = useState('');
  const [pasted, setPasted] = useState(false);
  const [pasteChars, setPasteChars] = useState(0);
  const [backspaceCount, setBackspaceCount] = useState(0);
  const turnStartRef = useRef<number>(Date.now());
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    turnStartRef.current = Date.now();
  }, [session.turn]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || session.finished) return;

    const elapsedMs = Date.now() - turnStartRef.current;
    const visitorMsg: ChatMessage = {
      id: Date.now(),
      sender: 'visitor',
      text: trimmed,
    };

    const { session: nextSession, reply } = stepDetective(
      {
        text: trimmed,
        elapsedMs,
        pasted,
        pasteChars,
        backspaceCount,
      },
      session
    );

    const detectiveMsg: ChatMessage = {
      id: Date.now() + 1,
      sender: 'detective',
      text: reply,
    };

    setMessages((prev) => [...prev, visitorMsg, detectiveMsg]);
    setSession(nextSession);
    setDraft('');
    setPasted(false);
    setPasteChars(0);
    setBackspaceCount(0);

    if (nextSession.finished && nextSession.verdict) {
      const icon =
        nextSession.verdict.classification === 'human'
          ? '🧑 Humain'
          : nextSession.verdict.classification === 'ai'
          ? '🤖 IA démasquée'
          : '🕵️ Cas limite';
      unlockBadge('detective', icon);
    }
  };

  const handleQuitEarly = () => {
    if (session.finished) return;
    setSession((prev) => ({ ...prev, finished: true, quitEarly: true }));
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'system',
        text: "Interrogatoire interrompu par le visiteur. L'Inspecteur Turing-46 note cette fuite stratégique dans son carnet : « Personne ne part aussi vite sans quelque chose à cacher… mais tu es libre de circuler dans le musée. »",
      },
    ]);
  };

  const handleRestart = () => {
    setSession(createInitialSession());
    setMessages([{ id: 1, sender: 'detective', text: getOpeningMessage() }]);
    setDraft('');
    setPasted(false);
    setPasteChars(0);
    setBackspaceCount(0);
    turnStartRef.current = Date.now();
  };

  return (
    <main id="main" className="det-main">
      <section className="det-shell" aria-labelledby="det-title">
        <header className="det-head">
          <div>
            <span className="det-badge">Défi Deliwrapp & Co · To IA or not to BE</span>
            <h1 id="det-title">🕵️ Interrogatoire : Es-tu vraiment humain ?</h1>
            <p className="det-sub">
              L&apos;Inspecteur <strong>Turing-46</strong> te soupçonne d&apos;être une intelligence
              artificielle infiltrée dans le musée. Prouve ta nature en{' '}
              <strong>5 à 8 échanges</strong>… ou essaie de le berner avec une autre IA !
            </p>
          </div>
          <div className="det-meta">
            <div className="det-pill">
              <span>Échange</span>
              <b>{session.turn} / 8</b>
            </div>
            <div className="det-pill">
              <span>Indice de soupçon IA</span>
              <b>{Math.round(session.aiScore)}%</b>
            </div>
          </div>
        </header>

        <div className="det-chat" role="log" aria-live="polite" aria-label="Conversation d'interrogatoire">
          {messages.map((m) => (
            <div key={m.id} className={`det-msg det-${m.sender}`}>
              <div className="det-avatar" aria-hidden="true">
                {m.sender === 'detective' ? '🕵️' : m.sender === 'visitor' ? '👤' : '📋'}
              </div>
              <div className="det-bubble">
                <small className="det-sender">
                  {m.sender === 'detective'
                    ? 'Inspecteur Turing-46'
                    : m.sender === 'visitor'
                    ? 'Visiteur'
                    : 'Dossier'}
                </small>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {session.verdict && (
          <div
            className={`det-verdict det-verdict-${session.verdict.classification}`}
            role="status"
          >
            <h2>{session.verdict.label}</h2>
            <p>{session.verdict.summary}</p>
            <div className="det-meter" aria-label={`Probabilité IA : ${session.verdict.aiProbability}%`}>
              <div style={{ width: `${session.verdict.aiProbability}%` }} />
            </div>
            <h3>Indices relevés pendant l&apos;enquête :</h3>
            <ul>
              {session.verdict.evidence.map((ev, idx) => (
                <li key={idx}>{ev}</li>
              ))}
            </ul>
          </div>
        )}

        <form className="det-form" onSubmit={handleSend}>
          <label className="sr" htmlFor="det-input">
            Votre réponse à l&apos;inspecteur
          </label>
          <textarea
            id="det-input"
            rows={2}
            disabled={session.finished}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onPaste={(e) => {
              const clip = e.clipboardData?.getData('text') || '';
              if (clip.length > 0) {
                setPasted(true);
                setPasteChars((c) => c + clip.length);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' || e.key === 'Delete') {
                setBackspaceCount((c) => c + 1);
              }
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
            placeholder={
              session.finished
                ? 'Interrogatoire terminé.'
                : 'Réponds spontanément… ou colle la réponse d’une IA pour tester le détective (Entrée pour envoyer)'
            }
          />
          <div className="det-actions">
            <button
              type="submit"
              className="btn btn-y"
              disabled={session.finished || !draft.trim()}
            >
              Envoyer la réponse
            </button>
            {!session.finished ? (
              <button type="button" className="btn btn-n" onClick={handleQuitEarly}>
                Quitter l&apos;interrogatoire
              </button>
            ) : (
              <button type="button" className="btn btn-n" onClick={handleRestart}>
                🔄 Rejouer l&apos;interrogatoire
              </button>
            )}
            <Link href="/" className="btn btn-l">
              ← Retour au Musée
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
