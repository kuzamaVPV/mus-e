# Architecture Technique — Next.js Client-Side (Vercel)

## 1. Principe architectural : « One-Side Client » (100 % Client-Side)

L'application est conçue pour fonctionner **intégralement côté client** sans base de données ni serveur applicatif requis :
- **Zero-failure en soutenance / jury :** aucun cold-start, aucun secret API exposé ou expiré, aucune dépendance réseau critique.
- **Export statique Next.js :** `output: 'export'` génère un dossier `out/` purement statique servi instantanément sur le CDN Edge de **Vercel**.
- **État local persistant :** `localStorage` namespace `musee2026-*` encapsulé avec garde SSR (`typeof window !== 'undefined'`) et gestion d'erreur (`try/catch`).

---

## 2. Arborescence recommandée du projet Next.js

```text
musee-2046-nextjs/
├── app/
│   ├── layout.tsx                  # Shell global: Nav, A11yPanel, MuseumProvider, FloatingDetectiveLauncher
│   ├── page.tsx                    # Hub principal (Musée 2006–2046, Frise, Visites, Expo éphémère, Livre d'or)
│   ├── globals.css                 # Tokens design system + modes a11y (.contrast, .readable, .calm)
│   ├── salles/
│   │   ├── sante/
│   │   │   └── page.tsx            # Salle Santé (2016–2026) — migration de sante.html
│   │   └── espace/
│   │       └── page.tsx            # Salle Espace (2036–2046) — migration de space-room.html
│   ├── cyber-escape/
│   │   └── page.tsx                # Défi AMAN Technologies : Protocole Mnémosyne
│   └── detective-ia/
│       └── page.tsx                # Défi Deliwrapp & Co : To IA or not to BE
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Navigation unifiée + badge de progression souvenirs
│   │   ├── AccessibilityPanel.tsx  # Taille texte, contraste élevé, dyslexie, sans animations, voix auto
│   │   ├── Footer.tsx
│   │   └── RoomFloatingNav.tsx     # Remplace les boutons fixes TOP + Next Room (DOOR_URL -> <Link>)
│   ├── museum/
│   │   ├── StarfieldCanvas.tsx     # Canvas étoiles du Hero
│   │   ├── MemoryGauge.tsx         # Jauge de préservation des souvenirs du futur
│   │   ├── RoomCatalog.tsx         # Filtres salles / réalité vs futur / recherche normalisée
│   │   ├── WorkModal.tsx           # Modale accessible + navigation clavier + SpeechSynthesis
│   │   ├── Timeline2046.tsx        # Frise 2006–2046 avec curseur et repère 2026
│   │   ├── GuidedTours.tsx         # 4 parcours guidés
│   │   ├── EphemeralExpo.tsx       # Expo "petits génies" + compte à rebours 04/12/2026 08:00
│   │   └── Guestbook.tsx           # Livre d'or persisté dans localStorage
│   ├── rooms/
│   │   ├── HealthRoomClient.tsx    # Tiroirs Rx, course ARNm, dilemmes éthiques, bocal 2046, quiz 3 essais
│   │   └── SpaceRoomClient.tsx     # Missions 2036–2046, capsule étoiles, quiz 3 essais
│   ├── cyber-escape/
│   │   ├── CyberEscapeGame.tsx     # 3 salles, SHA-256, roue César, grep logs, pluie de code canvas
│   │   └── CaesarWheel.tsx         # Composant interactif clé=20
│   └── detective/
│       └── IaDetectiveChat.tsx     # Chatbot détective 5–8 échanges + télémétrie frappe/collage + verdict
├── data/
│   ├── works.ts                    # Œuvres 2006–2046, salles, visites guidées, insolites
│   ├── healthExhibits.ts           # Données de sante.html
│   ├── spaceMissions.ts            # Données de space-room.html
│   └── cyberEscapeData.ts          # Hashes SHA-256, indices, logs serveur
├── lib/
│   ├── storage.ts                  # Wrapper localStorage SSR-safe
│   ├── speech.ts                   # Wrapper window.speechSynthesis (fr-FR / en)
│   ├── sha256.ts                   # crypto.subtle.digest + fallback JS pur
│   └── detectiveEngine.ts          # Moteur heuristique + mémoire conversationnelle "To IA or not to BE"
├── next.config.ts
├── vercel.json
└── package.json
```

---

## 3. Flux de navigation unifié (« Next room »)

Dans les prototypes HTML isolés (`sante.html` et `space-room.html`), le bouton flottant `#door` utilisait `var DOOR_URL = ""`.  
Dans Next.js, ce bouton devient un composant `<RoomFloatingNav nextHref="..." nextLabel="..." />` qui relie l'ensemble du musée en un parcours fluide :
1. `/` (**Hub du Musée 2006–2046**) → lien direct vers chaque salle et défi
2. `/salles/sante` (**Salle Santé 2016–2026**) → bouton « Salle suivante : Espace » → `/salles/espace`
3. `/salles/espace` (**Salle Espace 2036–2046**) → bouton « Salle suivante : Cyber Escape » → `/cyber-escape`
4. `/cyber-escape` (**Protocole Mnémosyne**) → une fois le coffre ouvert, accès recommandé vers `/detective-ia` ou `/`
5. `/detective-ia` (**To IA or not to BE**) → accessible aussi depuis la barre de navigation à tout moment

---

## 4. État global partagé (`MuseumProvider`)

Un React Context (`MuseumProvider`) centralise côté client :
- `prefs`: `{ scale: 1 | 1.15 | 1.3, contrast: boolean, readable: boolean, calm: boolean, voice: boolean }`
- `seenWorks`: `string[]` (alimente la jauge « Souvenirs du futur » sur le Hub et dans la Navbar)
- `unlockedBadges`: récompenses des quiz Santé, Espace, Cyber Escape (Or/Argent/Bronze) et verdict du Détective IA
- Synchronisation automatique des classes CSS globales sur `document.body` (`contrast`, `readable`, `calm`) et de `--scale` sur `document.documentElement`.
