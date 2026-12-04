# Spécifications des Défis — Équipe ISETCH X (Nuit de l'Info 2026)

Référence équipe : `https://www.nuitdelinfo.com/equipes/01a2229f-b8b2-79b4-b865-760226c6d65a/defis`

---

## 1. Sujet Principal — La Nuit de l'Info 2026 (20ème édition)

**Titre :** *Le Musée des Réussites de l'Humanité (2006–2046)*

### Exigences du sujet
- Scénario : retour de 2046 après un voyage accidentel via un prompt d'IA ; les souvenirs du futur s'effacent progressivement.
- Couvrir la période **2006–2046** en distinguant clairement :
  - **Faits réels (2006–2026)**
  - **Souvenirs du futur imaginés (2027–2046)**
- Proposer une expérience muséale complète :
  - **Salles thématiques** : Santé & Vivant (`/salles/sante` + cartes), Espace (`/salles/espace` + cartes), Climat & Énergie, Numérique & IA, Aventures humaines.
  - **Visites guidées** interactives avec narration vocale.
  - **Exposition éphémère** (*Collections insolites : les petits génies* — inventeurs du dimanche / concours Lépine / hasards heureux) avec œuvre vedette du jour et compte à rebours jusqu'au `2026-12-04T08:00:00+01:00`.
  - **Capsules temporelles & Livre d'or** (vœux pour 2046).
  - **Musée ouvert à toutes et tous** : accessibilité complète (clavier, lecteurs d'écran `aria-live`, contraste élevé, police dyslexie, taille texte, mode calme / `prefers-reduced-motion`).

### Points d'attention lors de la migration des prototypes
- `musee/musee.html` contient actuellement 20 lignes d'en-tête Gmail avant `<!DOCTYPE html>` : à supprimer proprement.
- `sujet2026/sante.html` et `space-room.html` sont rédigés en anglais alors que `musee.html` et `cyber-escape` sont en français : prévoir soit une traduction française cohérente de tout le musée, soit un sélecteur de langue `FR / EN` côté client pour conserver les textes d'origine sans perte.
- Dans `sante.html`, le tableau `E` est redéfini 3 fois (lignes 188, 226, 245) et le bloc quiz est étendu par un IIFE en fin de script (lignes 354–378) : lors de la migration React/TS, ne garder que la version finale consolidée (17 entrées santé, quiz 6 questions avec **3 essais max** et réponses correctes verrouillées).

---

## 2. Défi — Cyber Escape Challenge (AMAN Technologies)

**Titre :** *Cyber Escape : le Protocole Mnémosyne*  
**Source existante :** `../wjgvxweu/wetransfer_cyber-escape-zip_2026-12-03_1731/cyber-escape/cyber-escape/`

### Spécifications conservées et adaptées à Next.js
- **Scénario :** L'IA malveillante **OUBLI** a verrouillé la salle des archives du musée en 2046.
- **3 Salles séquentielles :**
  1. **Salle 1 · Les fondations (Web Security)** : indice dans un commentaire HTML + texte fantôme sélectionnable (`CURIOSITE`).  
     *Contrainte technique Next.js :* React ne rend pas les commentaires JSX `{/* ... */}` dans le DOM. Utiliser un nœud commentaire injecté explicitement dans le HTML statique exporté (ou via un élément dédié / `dangerouslySetInnerHTML` sur un conteneur isolé) afin que l'indice reste visible via `Ctrl+U` et l'inspecteur DOM.
  2. **Salle 2 · La plaque chiffrée (Cryptography)** : chiffre de César avec clé = `20` (20ème édition), roue interactive (`LOVELACE`).
  3. **Salle 3 · La salle des serveurs (Network / Forensics)** : filtre façon `grep` sur des logs serveur ; repérer l'IP de force brute (`8 × 401` puis `200` → `203.0.113.42`) en évitant le leurre (`92.154.33.10`, simple faute de frappe du conservateur).
- **Vérification sans réponse en clair :** comparaison `SHA-256("nuit2046:" + normalisé)` via `crypto.subtle` + fallback JS, avec explication pédagogique (« leçon du futur » : en production, la vérification + rate-limiting se fait côté serveur).
- **HUD & Bonus :** chronomètre, score (`1000 − 100×indices − 25×erreurs`), 3 indices par salle, sauvegarde `localStorage`, pluie de code sur `<canvas>`, ouverture du coffre.

---

## 3. Défi — « To IA or not to BE » (Deliwrapp & Co)

**Concept :** Inverser le test de Turing. Un chatbot intégré à l'application joue le rôle d'un **détective numérique** du musée qui interroge le visiteur et le soupçonne d'être une IA.

### Contraintes obligatoires du défi
1. **Durée maîtrisée :** entre **5 et 8 réponses** du visiteur (compteur visible : `Échange X / 8`, verdict possible dès le 5ᵉ tour si confiance élevée, automatique au plus tard après la 8ᵉ réponse).
2. **Sortie libre :** bouton **« Quitter l'interrogatoire »** accessible à tout moment.
3. **Verdict argumenté automatique :** à la fin des 5–8 échanges, affichage clair d'un verdict (`Humain confirmé`, `IA fortement suspectée`, ou `Doute persistant / Bluff`) accompagné d'indices précis relevés pendant l'enquête.
4. **Personnalité & Ton :**
   - Soupçonneux, taquin, drôle, incisif, mais toujours respectueux (aucune attaque personnelle).
   - Rebondit sur les propos réels du visiteur (cite des mots de sa réponse, pointe une contradiction ou une formulation trop lisse).
   - Évolue au fil de la conversation (accueil méfiant → questions pièges → confrontation → verdict).

### Conception 100 % Client-Side (`lib/detectiveEngine.ts`)
Le jury testera le chatbot **en répondant lui-même**, puis **en faisant répondre une IA**. L'algorithme client-side combine deux couches d'analyse (sans appel serveur obligatoire) :

1. **Télémétrie comportementale (côté navigateur) :**
   - `pasteDetected` (écouteur `onPaste` sur le champ texte — très révélateur d'un copier-coller depuis ChatGPT/Claude !)
   - `typingDurationMs` vs `charCount` (vitesse de frappe irréaliste ou apparition instantanée d'un long bloc)
   - Ratio de retours arrière / éditions (`backspaceCount`)

2. **Heuristiques linguistiques & cohérence :**
   - Détection de tics d'IA en français/anglais : formules neutres/diplomatiques (*« en tant que », « il est important de noter », « voici plusieurs », « d'une part… d'autre part »*), listes numérotées parfaites, absence totale d'hésitation ou ponctuation encyclopédique.
   - Signaux humains : spontanéité, humour, argot/abréviations, fautes de frappe naturelles, références sensorielles locales (fatigue de la Nuit de l'Info, café, clavier, salle de classe).
   - **Mémoire des tours :** au tour 3 ou 4, le détective réutilise un détail donné au tour 1/2 (ex. prénom, anecdote ou objet choisi) pour tester la cohérence, puis pose une question piège contextuelle (ex. question absurde ou émotionnelle sur 2046).

3. **Tableau de bord du verdict final :**
   - Jauge de suspicion (`0 %` à `100 %` IA)
   - Liste à puces des **3 à 5 preuves observées** (ex. *« Réponse de 420 caractères apparue en 0,4 s après un collage »* ou *« Faute de frappe spontanée + référence crédible au café froid de 3h du matin »*)
   - Bouton « Rejouer l'interrogatoire » pour permettre au jury de tester facilement les deux scénarios (Humain vs IA).
