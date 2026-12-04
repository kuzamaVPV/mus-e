import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'CHRONOS — Les portes du temps | Musée 2046',
  description: 'Traversée immersive de quatre décennies de découvertes.',
};

export default function ChronosPage() {
  return (
    <WingFrame
      src="/wings/chronos.html"
      title="CHRONOS — Les portes du temps"
      nextHref="/cyber-escape/"
      nextLabel="Aller au Cyber Escape"
      variant="space"
    />
  );
}
