import type { Metadata } from 'next';
import { SpaceRoomClient } from '@/components/rooms/SpaceRoomClient';

export const metadata: Metadata = {
  title: "Mission 2046 · Salle Espace (2036–2046) | Musée 2046",
  description: "Salle Espace du Musée des Réussites de l'Humanité : missions de 2036 à 2046.",
};

export default function SpaceRoomPage() {
  return <SpaceRoomClient />;
}
