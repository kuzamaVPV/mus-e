import type { Metadata } from 'next';
import { WingFrame } from '@/components/layout/WingFrame';

export const metadata: Metadata = {
  title: 'À peu près humain · Inspecteur Pixel | Musée 2046',
  description: "Un interrogatoire express, six questions et un détective qui doute de tout.",
};

export default function InspecteurPixelPage() {
  return (
    <WingFrame
      src="/wings/inspecteur-pixel.html"
      title="À peu près humain — Inspecteur Pixel"
      nextHref="/detective-ia"
      nextLabel="Ouvrir Inspecteur Turing-46"
      variant="space"
    />
  );
}
