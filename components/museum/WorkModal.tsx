'use client';

import React, { useEffect, useRef } from 'react';
import { GuidedTour, MuseumWork, ROOM_BY_ID, WORK_BY_ID } from '@/data/works';
import { useMuseum } from '@/components/providers/MuseumProvider';
import { canSpeak, isSpeaking, speakText, stopSpeaking } from '@/lib/speech';

interface WorkModalProps {
  list: string[];
  index: number;
  tour: GuidedTour | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

function getGuideLine(w: MuseumWork, i: number, total: number): string {
  if (i === 0) return `« Bienvenue ! Notre visite commence en ${w.year}. Approchez-vous… »`;
  if (i === total - 1) return "« Dernière étape. À vous maintenant d'écrire la suite de cette histoire ! »";
  return w.kind === 'future'
    ? "« Cette œuvre vient de vos souvenirs du futur. Rien n'est encore écrit : elle dépend de nous. »"
    : `« Avançons jusqu'en ${w.year}. Cette réussite est bien réelle ! »`;
}

export function WorkModal({ list, index, tour, onChangeIndex, onClose }: WorkModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { prefs, markSeen } = useMuseum();
  const speechAvailable = canSpeak();

  const currentId = list[index];
  const work = currentId ? WORK_BY_ID[currentId] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (work && !dialog.open) {
      dialog.showModal();
    } else if (!work && dialog.open) {
      dialog.close();
    }
  }, [work]);

  useEffect(() => {
    if (!work) return;
    markSeen(work.id);
    if (tour && prefs.voice) {
      const guideLine = getGuideLine(work, index, list.length).replace(/[«»]/g, '');
      speakText(`${guideLine} ${work.title}, ${work.year}. ${work.text} ${work.fact}`);
    }
  }, [work, index, list.length, tour, prefs.voice, markSeen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      stopSpeaking();
      onClose();
    };
    const handleKey = (e: KeyboardEvent) => {
      if (!work) return;
      if (e.key === 'ArrowRight') {
        if (index < list.length - 1) {
          stopSpeaking();
          onChangeIndex(index + 1);
        } else if (tour) {
          stopSpeaking();
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && index > 0) {
        stopSpeaking();
        onChangeIndex(index - 1);
      }
    };
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('keydown', handleKey);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('keydown', handleKey);
    };
  }, [work, index, list.length, tour, onChangeIndex, onClose]);

  if (!work) {
    return <dialog ref={dialogRef} id="modal" aria-labelledby="mTitle" />;
  }

  const room = ROOM_BY_ID[work.room];
  const guideLine = tour ? getGuideLine(work, index, list.length) : '';

  const handleSpeak = () => {
    if (isSpeaking()) {
      stopSpeaking();
      return;
    }
    const txt = [
      tour ? guideLine.replace(/[«»]/g, '') : '',
      `${work.title}, ${work.year}.`,
      work.text,
      work.fact,
    ]
      .filter(Boolean)
      .join(' ');
    speakText(txt);
  };

  return (
    <dialog
      ref={dialogRef}
      id="modal"
      aria-labelledby="mTitle"
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          stopSpeaking();
          onClose();
        }
      }}
    >
      {tour && (
        <div className="guide-bar" id="guideBar">
          <span>
            {tour.ico} {tour.name} · étape {index + 1}/{list.length}
          </span>
          <button
            type="button"
            className="btn btn-l"
            style={{ padding: '.3rem .8rem' }}
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
          >
            Quitter la visite
          </button>
        </div>
      )}

      <div className="m-art" style={{ background: room.color }}>
        <span aria-hidden="true">{work.ico}</span>
        <button
          type="button"
          className="m-close"
          aria-label="Fermer"
          onClick={() => {
            stopSpeaking();
            onClose();
          }}
        >
          ✕
        </button>
      </div>

      <div className="m-body">
        <div className="m-meta">
          {work.kind === 'real' ? (
            <span className="tag real">✔ Réalité</span>
          ) : (
            <span className="tag future">✦ Souvenir du futur</span>
          )}
          <span>
            {room.ico} {room.name}
          </span>{' '}
          · <b>{work.year}</b>
        </div>
        <h3 id="mTitle">{work.title}</h3>
        <p>{work.text}</p>
        <div className="m-fact">💡 {work.fact}</div>
        {tour && <p className="guide-say">{guideLine}</p>}

        <div className="m-actions">
          <button
            type="button"
            className="btn btn-l"
            disabled={index === 0}
            onClick={() => {
              stopSpeaking();
              onChangeIndex(index - 1);
            }}
          >
            ← Précédente
          </button>
          {speechAvailable && (
            <button type="button" className="btn btn-y" onClick={handleSpeak}>
              🔊 Écouter
            </button>
          )}
          <button
            type="button"
            className="btn btn-l"
            disabled={!tour && index === list.length - 1}
            onClick={() => {
              stopSpeaking();
              if (index < list.length - 1) {
                onChangeIndex(index + 1);
              } else if (tour) {
                onClose();
              }
            }}
          >
            {index === list.length - 1 && tour ? 'Terminer ✓' : 'Suivante →'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
