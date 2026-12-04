# Déploiement Next.js (Client-Side) sur Vercel

Ce guide explique comment initialiser le projet Next.js sur ce poste dès que **Node.js** et **Git** sont disponibles, puis le déployer en un clic sur **Vercel**.

---

## 1. Configuration Next.js 100 % Client-Side (`next.config.ts`)

Pour garantir un build statique/client-side fiable à 100 % sur Vercel sans variables d'environnement ni serveur requis :

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
```

### `vercel.json` (optionnel, recommandé pour routes propres)

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": "out"
}
```

---

## 2. Création et initialisation du repo (quand Node & Git sont installés)

> **Constat actuel sur ce PC :** `node` et `git` ne sont pas encore dans le `PATH` PowerShell de cette session. Installez Node.js LTS + Git for Windows (ou exécutez ces commandes sur le poste d'un membre de l'équipe).

```powershell
# 1. Se placer sur le Bureau
cd "$env:USERPROFILE\OneDrive\Desktop\musee-2046-nextjs"

# 2. Créer l'app Next.js (TypeScript, App Router, ESLint) dans ce dossier ou un sous-dossier app/
npx create-next-app@latest . --typescript --eslint --app --no-tailwind --import-alias "@/*"

# 3. Initialiser Git (si non fait par create-next-app)
git init
git add .
git commit -m "init: Nuit de l'Info 2026 - Musee des Reussites (ISETCH X)"
```

---

## 3. Vérifications locales avant déploiement

```powershell
# Vérification TypeScript + lint + export statique dans ./out
npm run lint
npm run build
```

Vérifiez que le dossier `out/` contient bien :
- `out/index.html`
- `out/salles/sante/index.html`
- `out/salles/espace/index.html`
- `out/cyber-escape/index.html` (et que le commentaire HTML de la Salle 1 avec `CURIOSITE` est présent dans ce fichier !)
- `out/detective-ia/index.html`

Testez le site statique localement :
```powershell
npx serve out
```

---

## 4. Déploiement sur Vercel

### Option A — Via GitHub + Vercel Dashboard (recommandé en équipe)
1. Pousser le dépôt sur GitHub (`git remote add origin ... && git push -u origin main`).
2. Sur [vercel.com](https://vercel.com), cliquer sur **Add New… → Project** et importer le repo.
3. Framework Preset : **Next.js** (détecté automatiquement).
4. Aucune variable d'environnement nécessaire (100 % client-side).
5. Cliquer sur **Deploy**.

### Option B — Via Vercel CLI
```powershell
npm i -g vercel
vercel --prod
```

---

## 5. Checklist de soutenance / Jury (Nuit de l'Info 2026)

- [ ] **Page d'accueil (`/`)** : filtre par salle, recherche sans accents, frise `2006–2046`, visites guidées avec lecture vocale, expo éphémère + compte à rebours, livre d'or (`localStorage`).
- [ ] **Salle Santé (`/salles/sante`)** : tiroirs, course vaccins ARNm, dilemmes, capsule 2046, quiz 3 essais, bouton « Salle suivante ».
- [ ] **Salle Espace (`/salles/espace`)** : 10 missions `2036–2046`, lecture vocale, capsule étoiles, quiz 3 essais, bouton « Salle suivante ».
- [ ] **Cyber Escape (`/cyber-escape`)** : Salle 1 commentaire visible dans le source/DOM (`CURIOSITE`), Salle 2 roue César clé 20 (`LOVELACE`), Salle 3 grep IP (`203.0.113.42`), coffre final.
- [ ] **To IA or not to BE (`/detective-ia`)** : test humain (5–8 réponses) + test copier-coller depuis une IA, bouton quitter à tout moment, verdict argumenté final.
- [ ] **Accessibilité** : navigation 100 % clavier (`Tab`, `Enter`, `Escape`, flèches), mode contraste élevé, police dyslexie, taille texte `A++`, respect `prefers-reduced-motion`.
