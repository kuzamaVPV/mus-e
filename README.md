# Musée des Réussites de l'Humanité (2006–2046) — Équipe ISETCH X

> **Nuit de l'Info 2026 · 20ème édition**  
> Architecture cible : **Next.js (App Router, TypeScript) · 100% Client-Side · Déploiement Vercel**

Ce dépôt documente l'ingénierie, la migration et le déploiement du projet unifié de l'équipe **ISETCH X** ([page équipe & défis](https://www.nuitdelinfo.com/equipes/01a2229f-b8b2-79b4-b865-760226c6d65a/defis)).

---

## 🎯 Périmètre & Défis relevés

1. **Sujet Principal — La Nuit de l'Info 2026 (20ème édition)**  
   *« Le Musée des Réussites de l'Humanité (2006–2046) »* — Un musée ouvert à toutes et tous mêlant faits réels (2006–2026) et souvenirs du futur imaginés (2027–2046), avec visites guidées, frise interactive, salles thématiques, exposition éphémère, capsule temporelle / livre d'or et accessibilité avancée.
2. **Défi — Cyber Escape Challenge (AMAN Technologies)**  
   *« Cyber Escape : le Protocole Mnémosyne »* — Mini-jeu d'évasion en 3 salles (Web Security, Cryptographie, Forensics réseau) avec vérification SHA-256 côté client, indices, score, chronomètre et animations.
3. **Défi — To IA or not to BE (Deliwrapp & Co)**  
   *Chatbot détective numérique* — Interrogatoire de 5 à 8 échanges où l'IA du musée soupçonne le visiteur d'être lui-même une IA, rebondit avec caractère et rend un verdict argumenté (100% client-side, sans clé API obligatoire).

---

## 📂 Prototypes existants sur ce Bureau (sources à unifier)

| Source locale | Rôle dans le futur site Next.js | Remarques |
|---|---|---|
| `../musee/musee.html` | Hub principal du Musée (2006–2046), frise, visites guidées, expo éphémère, livre d'or, panneau d'accessibilité | Nettoyer les 20 premières lignes (en-tête copié depuis Gmail avant `<!DOCTYPE html>`) |
| `../sujet2026/sante.html` | **Salle Santé** (*The Pharmacy of the Future, 2016–2026*) : tiroirs, course vaccins ARNm, dilemmes éthiques, capsule 2046, quiz 3 essais | Connecter le bouton « Next room » (`DOOR_URL`) via la navigation Next.js |
| `../space-room.html` | **Salle Espace** (*Mission 2046, 2036–2046*) : 10 missions spatiales, synthèse vocale, capsule à vœux, quiz 3 essais | Connecter le bouton « Next room » (`DOOR_URL`) via la navigation Next.js |
| `../wjgvxweu/wetransfer_cyber-escape-zip_2026-12-03_1731/cyber-escape/cyber-escape/` | **Salle Cyber Escape** (*Protocole Mnémosyne*) : `cyber-escape-section.html`, `cyber-escape.css`, `cyber-escape.js`, `README.md` | Préserver le commentaire HTML de la Salle 1 dans le DOM servi |

---

## 📑 Fichiers de ce dépôt

- [`ENGINEERING_PROMPT.md`](./ENGINEERING_PROMPT.md) — **Prompt maître prêt à copier-coller** pour générer / coder l'application Next.js complète côté client.
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — Architecture technique Next.js App Router 100% client-side, design system, gestion d'état (`localStorage`) et accessibilité.
- [`CHALLENGES_SPEC.md`](./CHALLENGES_SPEC.md) — Spécifications détaillées des 3 défis (Musée 2006–2046, Cyber Escape, To IA or not to BE).
- [`VERCEL_DEPLOYMENT.md`](./VERCEL_DEPLOYMENT.md) — Guide pas-à-pas pour initialiser Git, builder en statique/client-side et déployer sur Vercel.
