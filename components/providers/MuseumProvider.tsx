'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStore, writeStore } from '@/lib/storage';
import { WORKS } from '@/data/works';

export interface AccessibilityPrefs {
  scale: 1 | 1.15 | 1.3;
  contrast: boolean;
  readable: boolean;
  calm: boolean;
  voice: boolean;
}

interface MuseumContextValue {
  prefs: AccessibilityPrefs;
  setScale: (scale: 1 | 1.15 | 1.3) => void;
  togglePref: (key: keyof Omit<AccessibilityPrefs, 'scale'>) => void;
  seenWorks: string[];
  markSeen: (id: string) => void;
  memoryPercent: number;
  badges: Record<string, string>;
  unlockBadge: (key: string, label: string) => void;
}

const DEFAULT_PREFS: AccessibilityPrefs = {
  scale: 1,
  contrast: false,
  readable: false,
  calm: false,
  voice: false,
};

const MuseumContext = createContext<MuseumContextValue | null>(null);

export function MuseumProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(DEFAULT_PREFS);
  const [seenWorks, setSeenWorks] = useState<string[]>([]);
  const [badges, setBadges] = useState<Record<string, string>>({});
  const [memory, setMemory] = useState<number>(100);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedPrefs = readStore<AccessibilityPrefs>('prefs', {
      ...DEFAULT_PREFS,
      calm: prefersReduced,
    });
    const savedSeen = readStore<string[]>('seen', []);
    const savedBadges = readStore<Record<string, string>>('badges', {});
    setPrefs(savedPrefs);
    setSeenWorks(savedSeen);
    setBadges(savedBadges);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof document === 'undefined') return;
    document.documentElement.style.setProperty('--scale', String(prefs.scale));
    document.body.classList.toggle('contrast', prefs.contrast);
    document.body.classList.toggle('readable', prefs.readable);
    document.body.classList.toggle('calm', prefs.calm);
    writeStore('prefs', prefs);
  }, [prefs, hydrated]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!prefs.calm) {
        setMemory((prev) => Math.max(0, prev - 0.5));
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [prefs.calm]);

  const setScale = useCallback((scale: 1 | 1.15 | 1.3) => {
    setPrefs((prev) => ({ ...prev, scale }));
  }, []);

  const togglePref = useCallback((key: keyof Omit<AccessibilityPrefs, 'scale'>) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const markSeen = useCallback((id: string) => {
    setSeenWorks((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStore('seen', next);
      setMemory((m) => Math.min(100, m + 8));
      return next;
    });
  }, []);

  const unlockBadge = useCallback((key: string, label: string) => {
    setBadges((prev) => {
      const next = { ...prev, [key]: label };
      writeStore('badges', next);
      return next;
    });
  }, []);

  const memoryPercent = useMemo(() => {
    const floor = Math.round((seenWorks.length / WORKS.length) * 100);
    return Math.round(Math.max(memory, floor));
  }, [memory, seenWorks.length]);

  const value = useMemo<MuseumContextValue>(
    () => ({
      prefs,
      setScale,
      togglePref,
      seenWorks,
      markSeen,
      memoryPercent,
      badges,
      unlockBadge,
    }),
    [prefs, setScale, togglePref, seenWorks, markSeen, memoryPercent, badges, unlockBadge]
  );

  return <MuseumContext.Provider value={value}>{children}</MuseumContext.Provider>;
}

export function useMuseum(): MuseumContextValue {
  const ctx = useContext(MuseumContext);
  if (!ctx) throw new Error('useMuseum must be used inside MuseumProvider');
  return ctx;
}
