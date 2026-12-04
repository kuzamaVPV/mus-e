import type { Metadata, Viewport } from 'next';
import { Orbitron, Raleway, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { MuseumProvider } from '@/components/providers/MuseumProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-raleway',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-orbitron',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space',
});

export const metadata: Metadata = {
  title: "Musée des Réussites de l'Humanité · 2006–2046 | ISETCH X",
  description:
    "Nuit de l'Info 2026 (20ème édition) — Le musée des inventions, découvertes et aventures humaines de 2006 à 2046, avec Cyber Escape Challenge et To IA or not to BE.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${raleway.variable} ${orbitron.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <MuseumProvider>
          <Navbar />
          {children}
          <Footer />
        </MuseumProvider>
      </body>
    </html>
  );
}
