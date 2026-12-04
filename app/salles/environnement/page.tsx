import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'Environnement 2026–2036 · A Decade to Act | Musée 2046',
  description: 'Salle Environnement : climat, énergies renouvelables, chronologie et quiz.',
};

export default function EnvironmentPage() {
  return (
    <WingFrame
      src="/wings/environment.html"
      title="Environment 2026–2036: A Decade to Act"
      nextHref="/salles/technologie/"
      nextLabel="Aller à la Salle Technologie 2046"
      variant="health"
    />
  );
}
