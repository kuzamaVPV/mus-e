import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'Portail · Welcome to the Museum of the Future | ISETCH × Google Club',
  description: "Portail d'accueil immersif ISETCH × Google Club ISETCH (2006–2046).",
};

export default function PortailPage() {
  return (
    <WingFrame
      src="/wings/acceuil.html"
      title="Welcome to the Museum of the Future"
      nextHref="/time-shift/"
      nextLabel="Ouvrir TIME//SHIFT"
      variant="space"
    />
  );
}
