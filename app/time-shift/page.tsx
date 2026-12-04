import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'TIME//SHIFT — Emergency Transmission | Musée 2046',
  description: 'Transmission d’urgence temporelle avant chaque défi du Musée 2046.',
};

export default function TimeShiftPage() {
  return (
    <WingFrame
      src="/wings/time-shift.html"
      title="TIME//SHIFT — Emergency Transmission"
      nextHref="/chronos/"
      nextLabel="Ouvrir CHRONOS — Les portes du temps"
      variant="space"
    />
  );
}
