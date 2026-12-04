'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AccessibilityPanel } from './AccessibilityPanel';

const NAV_ITEMS = [
  { href: '/', label: 'Accueil' },
  { href: '/musee', label: 'Musée' },
  { href: '/salles/sante', label: 'Santé' },
  { href: '/salles/environnement', label: 'Climat' },
  { href: '/salles/technologie', label: 'Tech 2046' },
  { href: '/salles/espace', label: 'Espace' },
  { href: '/chronos', label: 'Chronos' },
  { href: '/time-shift', label: 'Time//Shift' },
  { href: '/cyber-escape', label: 'Cyber Escape' },
  { href: '/inspecteur-pixel', label: 'Pixel IA' },
  { href: '/detective-ia', label: 'Turing-46' },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const a11yBtnRef = useRef<HTMLButtonElement | null>(null);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    return pathname?.startsWith(href.replace(/\/$/, ''));
  };

  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <nav className="nav" aria-label="Navigation principale">
        <div className="wrap">
          <Link href="/" className="logo" onClick={() => setMenuOpen(false)}>
            🏛️ Musée des <span>Réussites</span>
          </Link>

          <button
            type="button"
            className="burger"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            aria-label="Ouvrir le menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>

          <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            ref={a11yBtnRef}
            type="button"
            className="icon-btn"
            id="a11yBtn"
            aria-expanded={a11yOpen}
            aria-controls="a11yPanel"
            aria-label="Options d'accessibilité"
            onClick={() => setA11yOpen((o) => !o)}
          >
            ♿ <span className="sr">Accessibilité</span>
          </button>
        </div>
      </nav>

      <AccessibilityPanel
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        returnFocusTo={a11yBtnRef}
      />
    </>
  );
}
