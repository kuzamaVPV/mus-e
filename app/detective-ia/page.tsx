import type { Metadata } from 'next';
import { IaDetectiveChat } from '@/components/detective/IaDetectiveChat';

export const metadata: Metadata = {
  title: "To IA or not to BE · Inspecteur Turing-46 | Musée 2046",
  description: "Défi Deliwrapp & Co (Nuit de l'Info 2026) — Chatbot détective numérique en 5 à 8 échanges.",
};

export default function DetectiveIaPage() {
  return <IaDetectiveChat />;
}
