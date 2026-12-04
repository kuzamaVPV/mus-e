import type { Metadata } from 'next';
import { HealthRoomClient } from '@/components/rooms/HealthRoomClient';

export const metadata: Metadata = {
  title: "La Pharmacie du Futur · Salle Santé (2016–2026) | Musée 2046",
  description: "Salle Santé du Musée des Réussites de l'Humanité : percées médicales, éthique et quiz.",
};

export default function HealthRoomPage() {
  return <HealthRoomClient />;
}
