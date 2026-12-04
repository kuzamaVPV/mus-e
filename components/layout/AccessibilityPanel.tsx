'use client';

import React, { useEffect, useRef } from 'react';
import { useMuseum } from '@/components/providers/MuseumProvider';

interface AccessibilityPanelProps {
  open: boolean;
  onClose: () => void;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}

export function AccessibilityPanel({ open, onClose, returnFocusTo }: AccessibilityPanelProps) {
  const { prefs, setScale, togglePref } = useMuseum();
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
        returnFocusTo.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, returnFocusTo]);

  return (
    <aside
      ref={panelRef}
      className="a11y"
      id="a11yPanel"
      hidden={!open}
      aria-labelledby="a11yTitle"
    >
      <h2 id="a11yTitle">♿ Accessibilité</h2>
      <div className="a11y-row">
        <span>Taille du texte</span>
        <div className="seg" role="group" aria-label="Taille du texte">
          {([
            [1, 'A'],
            [1.15, 'A+'],
            [1.3, 'A++'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={prefs.scale === val}
              onClick={() => setScale(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="a11y-row">
        <span id="l-contrast">Contraste élevé</span>
        <button
          type="button"
          className="switch"
          role="switch"
          aria-checked={prefs.contrast}
          aria-labelledby="l-contrast"
          onClick={() => togglePref('contrast')}
        />
      </div>

      <div className="a11y-row">
        <span id="l-readable">Police lisible (dyslexie)</span>
        <button
          type="button"
          className="switch"
          role="switch"
          aria-checked={prefs.readable}
          aria-labelledby="l-readable"
          onClick={() => togglePref('readable')}
        />
      </div>

      <div className="a11y-row">
        <span id="l-calm">Sans animations</span>
        <button
          type="button"
          className="switch"
          role="switch"
          aria-checked={prefs.calm}
          aria-labelledby="l-calm"
          onClick={() => togglePref('calm')}
        />
      </div>

      <div className="a11y-row">
        <span id="l-voice">Lecture vocale auto en visite</span>
        <button
          type="button"
          className="switch"
          role="switch"
          aria-checked={prefs.voice}
          aria-labelledby="l-voice"
          onClick={() => togglePref('voice')}
        />
      </div>
    </aside>
  );
}
