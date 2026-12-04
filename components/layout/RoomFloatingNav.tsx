'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useMuseum } from '@/components/providers/MuseumProvider';

interface RoomFloatingNavProps {
  nextHref: string;
  nextLabel: string;
  variant?: 'health' | 'space';
}

export function RoomFloatingNav({ nextHref, nextLabel, variant = 'health' }: RoomFloatingNavProps) {
  const { prefs } = useMuseum();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: prefs.calm ? 'auto' : 'smooth' });
  };

  return (
    <>
      <Link
        href={nextHref}
        className={`stk stk-door ${variant}`}
        aria-label={nextLabel}
        title={nextLabel}
      >
        <span aria-hidden="true">🚪</span>
        <span>Next room</span>
      </Link>

      <button
        type="button"
        className={`stk stk-top ${variant}${showTop ? ' on' : ''}`}
        aria-label="Back to top"
        onClick={scrollTop}
      >
        <span aria-hidden="true">{variant === 'space' ? '🚀' : '⬆️'}</span>
        <span>TOP</span>
      </button>
    </>
  );
}
