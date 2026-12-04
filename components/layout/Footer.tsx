import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <b>Musée des Réussites de l&apos;Humanité (2006–2046)</b>
          <br />
          Un musée ouvert à toutes et tous · Équipe <b>ISETCH X</b>
        </div>
        <div className="footer-links">
          <Link href="/cyber-escape">Cyber Escape</Link>
          <span> · </span>
          <Link href="/detective-ia">To IA or not to BE</Link>
          <span> · </span>
          <a href="/dossier-isetch-x-2026.pdf" target="_blank" rel="noopener noreferrer">
            Dossier PDF
          </a>
          <br />
          <small>Nuit de l&apos;Info 2026 · Les œuvres « futur » sont des fictions.</small>
        </div>
      </div>
    </footer>
  );
}
