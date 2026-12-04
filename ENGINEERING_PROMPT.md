# Master Engineering Prompt — Musée des Réussites de l'Humanité (Next.js Client-Side · Vercel)

Copiez-collez le prompt ci-dessous dans votre assistant IA / IDE pour générer ou finaliser l'application **Next.js (App Router, TypeScript) 100% client-side**, prête pour un déploiement immédiat sur **Vercel**.

---

```markdown
You are a senior Staff Frontend Engineer & Accessibility Architect. Build and unify a production-ready **Next.js (App Router, TypeScript)** web application designed **100% client-side** (zero required backend, zero external database, static-export friendly with `output: 'export'` on **Vercel**) for **La Nuit de l'Info 2026 (20ème édition)** — Team **ISETCH X**.

## 1. Narrative & Core Subject (Nuit de l'Info 2026)
- **Theme:** *Le Musée des Réussites de l'Humanité (2006–2046)*.
- **Storyline:** After typing a random prompt into an obscure AI, the visitor is projected 20 years into the future (2046), witnesses humanity's breakthroughs, and returns to 2026 just as memories of 2046 begin to fade. The mission is to build an open, universally accessible museum preserving real achievements (2006–2026) and clearly labeled imagined "memories from the future" (2027–2046) to inspire visitors.
- **Language:** Consistent French UI (`lang="fr"`) with clean optional bilingual/English support or harmonized French adaptation for the existing English Health & Space prototypes (`sante.html`, `space-room.html`). Clearly mark every futuristic item as *« Souvenir du futur · fiction / imaginé »*.

## 2. Technical Constraints (Client-Side Only + Vercel)
- **Framework:** Next.js (latest stable App Router) + TypeScript + React 19 / CSS Modules or scoped CSS (no heavy runtime dependencies required).
- **100% Client-Side Architecture:**
  - Configure `next.config.ts` with `output: 'export'` and `images: { unoptimized: true }` so the entire app builds to static HTML/JS/CSS and deploys cleanly on Vercel with zero environment variables or server failures.
  - All persistence (seen exhibits, memory gauge floor, accessibility preferences, guestbook notes, wish capsules, Cyber Escape progress, chatbot session log) uses a safe `localStorage` wrapper (SSR-safe `typeof window !== 'undefined'` checks + `try/catch`).
  - All interactive logic (filtering, timeline, guided tours, speech synthesis via `window.speechSynthesis`, SHA-256 puzzle checks via Web Crypto / fallback, and the AI Detective chatbot) runs directly in the browser.

## 3. Existing Prototypes to Unify (Desktop Sources)
Migrate and unify these four existing prototypes into modular Next.js routes and shared components (never lose existing features, animations, or accessibility details):

1. **Main Museum Hub (`/`)** — from `musee/musee.html` *(note: strip the pasted Gmail header lines 1–20 before `<!DOCTYPE html>`)*:
   - Hero with animated starfield `<canvas>` (paused when reduced-motion / calm mode is enabled) and **Souvenirs du futur** memory gauge (`seen / total`).
   - **5 Thematic Rooms** (`Santé & Vivant`, `Espace`, `Climat & Énergie`, `Numérique & IA`, `Aventures humaines`) + search input (accent-insensitive) + `Toutes / Réelles / Futur` filter + detail modal with keyboard arrows (`ArrowLeft` / `ArrowRight` / `Escape`) and Web Speech API (`speechSynthesis`) narration.
   - **Interactive Timeline (2006–2046)** with range slider, real/future dots, and `2026 · aujourd'hui` marker.
   - **Guided Tours** (`Visite express`, `Cap sur les étoiles`, `Souvenirs du futur`, `En famille`) with step counter, guide commentary, and optional auto-voice.
   - **Ephemeral Exhibit (« Collections insolites : les petits génies »)** with daily featured work rotation and live countdown to `2026-12-04T08:00:00+01:00`.
   - **Guestbook (« Livre d'or »)** stored in `localStorage`.

2. **Health Room (`/salles/sante`)** — from `sujet2026/sante.html`:
   - *La Pharmacie du Futur (2016–2026)* with interactive prescription drawers (idea, trial, approval, impact, who made it, read aloud), "Open all drawers" toggle, and local light/dark toggle integrated with global accessibility preferences.
   - **mRNA vs. Classic Vaccine Countdown Race** (10 years vs. 11 months animated bars, instant completion under `prefers-reduced-motion`).
   - **Ethics Door ("Devons-nous ?")** interactive bioethics dilemmas.
   - **2046 Medical Time Capsule** animated paper-drop jar + fictional 2046 doctor response.
   - **Knowledge Quiz** (6 questions, 3 attempts max, correct answers locked between attempts, Gold/Silver/Bronze rewards + confetti respecting reduced motion).
   - Connect the floating **"Next room"** button to navigate smoothly to `/salles/espace` (Space Room) using Next.js `<Link>`.

3. **Space Room (`/salles/espace`)** — from `space-room.html`:
   - *Mission 2046 (2036–2046)* with animated starfield/planet header and 10 expand/collapse mission cards (Moon Village 2036 through Alpha Centauri probe 2046), each with `speechSynthesis` narration.
   - **Message to the Stars** wish capsule with animated dropping notes into the 2046 capsule bowl.
   - **Mission Quiz** (5 questions, 3 attempts max, locked correct answers, Gold/Silver/Bronze rewards + confetti).
   - Connect the floating **"Next room"** button via Next.js `<Link>` back to `/cyber-escape` or `/`.

4. **Challenge 1 — Cyber Escape Challenge (`/cyber-escape`)** — from `wjgvxweu/.../cyber-escape/`:
   - *Cyber Escape : le Protocole Mnémosyne* (AI **OUBLI** locked the 2046 archive room).
   - **3 Sequential Security Rooms:**
     - Room 1 (*Les fondations · Web Security*): Hidden HTML comment clue in the rendered DOM (`CURIOSITE`) + subtle ghost text. **CRITICAL for React/Next.js:** Ensure the HTML comment is genuinely present in the served HTML / DOM (e.g., via a dedicated static DOM comment wrapper or `useEffect` comment node injection + server-rendered HTML comment) so `Ctrl+U` / DevTools Elements inspection actually reveals it!
     - Room 2 (*La plaque chiffrée · Cryptography*): Caesar cipher with key = `20` (20th edition) + interactive cipher wheel (`LOVELACE`).
     - Room 3 (*La salle des serveurs · Network / Forensics*): Interactive server log viewer with `grep`-style filter; identify brute-force IP (`8 × 401` then `200`, `203.0.113.42`) vs. curator typo decoy (`92.154.33.10`).
   - **Security Best Practice:** Never store plaintext answers in client bundle conditionals; verify normalized input using `SHA-256("nuit2046:" + normalizedAnswer)` via `crypto.subtle` with pure-JS fallback, plus display the "Leçon du futur" explaining why production verification belongs server-side with rate limiting.
   - Include timer, score (`1000 - 100*hints - 25*errors`), 3 hints per room, `localStorage` persistence, canvas code rain, and vault unlock finale.

5. **Challenge 2 — "To IA or not to BE" (`/detective-ia` + floating launcher widget)** — *Deliwrapp & Co*:
   - Build a **suspicious Digital Detective Chatbot** embedded into the museum that interrogates the visitor and suspects *they* might be an AI.
   - **Rules & Flow:**
     - Interrogation lasts **5 to 8 visitor turns** (`turnCount` clearly displayed, e.g., `Échange 3 / 8`).
     - Visitor can **quit the interrogation at any time** (with an immediate sarcastic/respectful exit acknowledgment).
     - After 5–8 visitor replies, automatically conclude with a **structured, argued verdict** (`Humain confirmé`, `IA démasquée`, or `Cas ambigu / Bluff suspect`) citing specific evidence observed during the chat.
   - **Tone & Character:** Suspicious, teasing, witty, sharp, investigative, yet respectful (no personal attacks). Must react dynamically to what the visitor actually wrote—spotting contradictions, overly polished/robotic phrasing, cliché AI lists/markdown, suspiciously fast copy-paste bursts (`paste` event + `charsPerSecond` telemetry), or conversely human typos, emotional nuance, and spontaneous humor.
   - **100% Client-Side Engine (Zero API Key Needed):**
     - Implement a deterministic + heuristic NLP/telemetry detective engine in TypeScript (`lib/detectiveEngine.ts`) that:
       1. Tracks behavioral signals client-side: response time, paste detection, message length, lexical diversity, punctuation/typo signatures, cliché AI markers (`"en tant qu'ia"`, `"il est important de noter"`, `"voici quelques"`, numbered lists, symmetrical structure).
       2. Tracks semantic memory across turns (e.g., asks a trap follow-up question in turn 2 about what the user claimed in turn 1, tests sensory/situational grounding from tonight's Nuit de l'Info context, asks an absurd human-experience question, tests contradiction).
       3. Generates tailored, witty detective reactions referencing exact words/quotes from the visitor's last answer, then produces a detailed forensic scorecard + argued verdict.
     - *(Optional bonus)* Allow an optional user-provided API key toggle or graceful fallback, while guaranteeing the **default experience works 100% offline/client-side out of the box** for the jury on Vercel.

## 4. Global Accessibility ("Un musée ouvert à toutes et tous")
- Persistent top navigation bar with mobile drawer, skip-to-content link, and global **Accessibility Panel** (`A / A+ / A++` text scale, **High Contrast**, **Dyslexia-friendly font**, **Calm / No animations**, **Auto voice narration**).
- Respect `prefers-reduced-motion: reduce` everywhere (disable starfield drift, floating emojis, ECG pulse, confetti, smooth scroll).
- Proper semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-live` polite regions for dynamic scores/counts/verdicts, `aria-expanded` / `aria-pressed` / `aria-current`, visible `:focus-visible` outlines, and `viewport-fit=cover` safe-area support.

## 5. Deliverables & Verification
Produce:
1. Clean Next.js App Router codebase (`app/`, `components/`, `data/`, `lib/`, `styles/`).
2. `next.config.ts` configured for client-side static export (`output: 'export'`) + `vercel.json` if needed.
3. Passing `npm run build` (static export with 0 TypeScript/ESLint errors) and manual verification checklist covering all 5 routes, mobile responsiveness, keyboard-only navigation, `localStorage` persistence, and all 3 Nuit de l'Info challenges.
```
