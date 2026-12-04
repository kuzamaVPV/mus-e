import React from 'react';
import { RoomFloatingNav } from './RoomFloatingNav';

interface WingFrameProps {
  src: string;
  title: string;
  nextHref: string;
  nextLabel: string;
  variant?: 'health' | 'space';
}

export function WingFrame({
  src,
  title,
  nextHref,
  nextLabel,
  variant = 'space',
}: WingFrameProps) {
  return (
    <main id="main" className="wing-frame-wrap">
      <iframe
        src={src}
        title={title}
        className="wing-iframe"
        loading="eager"
      />
      <RoomFloatingNav nextHref={nextHref} nextLabel={nextLabel} variant={variant} />
    </main>
  );
}
