import type { Metadata } from 'next';
import { MuseumHubClient } from '@/components/museum/MuseumHubClient';

export const metadata: Metadata = {
  title: "Musée des Réussites de l'Humanité · 2006–2046 | ISETCH X",
  description: 'Catalogue permanent, frise 2006–2046, visites guidées et livre d’or.',
};

export default function MuseePage() {
  return <MuseumHubClient />;
}
