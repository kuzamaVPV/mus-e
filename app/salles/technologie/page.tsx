import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'Technology 2046 · The Future in Pastel | Musée 2046',
  description: 'Salle Technologie 2046 : IA, réseaux neuronaux, mobilité et futur pastel.',
};

export default function TechnologiePage() {
  return (
    <WingFrame
      src="/wings/technologie-2046.html"
      title="Technology 2046 — The Future in Pastel"
      nextHref="/salles/espace/"
      nextLabel="Aller à la Salle Espace (2036–2046)"
      variant="space"
    />
  );
}
