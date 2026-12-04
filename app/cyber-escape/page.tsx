import type { Metadata } from 'next';
import { CyberEscapeGame } from '@/components/cyber-escape/CyberEscapeGame';

export const metadata: Metadata = {
  title: "Cyber Escape : le Protocole Mnémosyne | Musée 2046",
  description: "Défi AMAN Technologies (Nuit de l'Info 2026) — Échappez aux 3 salles de sécurité de l'IA OUBLI.",
};

export default function CyberEscapePage() {
  return <CyberEscapeGame />;
}
