export interface TurnTelemetry {
  text: string;
  elapsedMs: number;
  pasted: boolean;
  pasteChars: number;
  backspaceCount: number;
}

export interface DetectiveObservation {
  aiDelta: number;
  clue: string | null;
  reaction: string;
}

export interface VerdictResult {
  classification: 'human' | 'ai' | 'ambiguous';
  label: string;
  aiProbability: number;
  summary: string;
  evidence: string[];
}

export interface DetectiveSession {
  turn: number; // number of user answers received (0..8)
  aiScore: number; // starts at 50 (0 = clearly human, 100 = clearly AI)
  clues: string[];
  firstKeyword: string | null;
  lastAnchor: string | null;
  finished: boolean;
  quitEarly: boolean;
  verdict: VerdictResult | null;
}

const AI_PHRASES = [
  /en tant qu['’]?(ia|intelligence artificielle|assistant|mod[eè]le)/i,
  /il est important de noter/i,
  /il convient de souligner/i,
  /d['’]une part.*d['’]autre part/is,
  /voici (quelques|plusieurs|trois|des)/i,
  /en conclusion|pour conclure|en r[eé]sum[eé]/i,
  /n['’]h[eé]sitez pas [aà]/i,
  /fascinant|remarquable|incontournable|prometteur/i,
  /as an ai|furthermore|in conclusion|it is worth noting|delve into/i,
  /je suis (un|une) (humain|personne).*tout [aà] fait/i,
];

const HUMAN_MARKERS = [
  /\b(euh+|bah+|ben|franchement|jsp|mdr+|ptdr|lol|haha+|ouais|bof|genre|carr[eé]ment|gal[eè]re|crev[eé]|dodo)\b/i,
  /\b(caf[eé]|pizza|chips|clavier|bug|partiel|td|tp|nuit de l['’]info|iset|campus|copains?|potes?)\b/i,
  /[!?]{2,}|\.{3,}|:\)|;\)|😂|😅|🥲|💀|☕/,
];

const OPENING_QUESTION =
  "Halte-là, visiteur. Inspecteur Turing-46, contrôle des archives du Musée. Entre 2026 et 2046, j'ai vu défiler trop d'automates qui se faisaient passer pour des curieux. Première question toute simple : qu'est-ce qui t'a vraiment marqué dans ton voyage éclair en 2046… et pourquoi es-tu encore réveillé à cette heure-ci ?";

export function createInitialSession(): DetectiveSession {
  return {
    turn: 0,
    aiScore: 50,
    clues: [],
    firstKeyword: null,
    lastAnchor: null,
    finished: false,
    quitEarly: false,
    verdict: null,
  };
}

export function getOpeningMessage(): string {
  return OPENING_QUESTION;
}

function extractAnchorWord(text: string): string | null {
  const stop = new Set([
    'dans', 'pour', 'avec', 'sans', 'mais', 'donc', 'alors', 'cette', 'cest', 'comme', 'plus',
    'tres', 'bien', 'tout', 'tous', 'etre', 'avoir', 'faire', 'suis', 'nous', 'vous', 'elles',
    'they', 'that', 'this', 'with', 'from', 'have', 'just', 'quoi', 'pourquoi', 'parce',
  ]);
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stop.has(w));
  return words[0] ?? null;
}

function shortQuote(text: string): string {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (clean.length <= 42) return `« ${clean} »`;
  return `« ${clean.slice(0, 40)}… »`;
}

export function analyzeTurn(
  telemetry: TurnTelemetry,
  _session: DetectiveSession
): DetectiveObservation {
  const text = telemetry.text.trim();
  const len = text.length;
  const seconds = Math.max(0.4, telemetry.elapsedMs / 1000);
  const cps = len / seconds;

  let aiDelta = 0;
  const reasons: string[] = [];
  const reactions: string[] = [];

  // 1. Telemetry checks
  if (telemetry.pasted && telemetry.pasteChars > 35) {
    aiDelta += 18;
    reasons.push(`Collage détecté (${telemetry.pasteChars} caractères collés d'un bloc).`);
    reactions.push(
      `Tiens, tiens… ${telemetry.pasteChars} caractères apparus par copier-coller. Tu consultes ton souffle-réponse dans un autre onglet ?`
    );
  } else if (len > 140 && cps > 18) {
    aiDelta += 14;
    reasons.push(`Vitesse de saisie suspecte (${Math.round(cps)} car./s sans collage explicite).`);
    reactions.push(
      `Wouah, ${Math.round(cps)} caractères par seconde. Soit tu as six mains, soit un script tape à ta place.`
    );
  } else if (telemetry.backspaceCount >= 3 && len > 15) {
    aiDelta -= 7;
    reasons.push(`Hésitations humaines observées (${telemetry.backspaceCount} retours arrière).`);
  }

  // 2. Structural & formatting patterns
  const hasBullets = /(^|\n)\s*([-*•]|\d+[.)])\s+/m.test(text);
  if (hasBullets) {
    aiDelta += 14;
    reasons.push('Réponse structurée en liste à puces ou numérotée façon modèle de langage.');
    reactions.push(
      'Une belle petite liste bien rangée… On dirait une dissertation générée à la chaîne. Tu me fais un plan en trois parties après ?'
    );
  }

  // 3. Linguistic AI markers
  const matchedAi = AI_PHRASES.filter((rx) => rx.test(text)).length;
  if (matchedAi > 0) {
    aiDelta += matchedAi * 11;
    reasons.push(`Formules stéréotypées typiques d'un LLM détectées (${matchedAi} marqueur${matchedAi > 1 ? 's' : ''}).`);
    if (!reactions.length) {
      reactions.push(
        `« ${text.slice(0, 36)}… » — Ce ton lisse et diplomatique sent le prompt bien poli à plein nez.`
      );
    }
  }

  // 4. Human spontaneity / local grounding
  const matchedHuman = HUMAN_MARKERS.filter((rx) => rx.test(text)).length;
  if (matchedHuman > 0 && !telemetry.pasted) {
    aiDelta -= matchedHuman * 8;
    reasons.push('Langage familier, expressif ou ancré dans la nuit réelle.');
  }

  // 5. Length / perfection / punctuation nuances
  const startsLower = /^[a-zàâäéèêëïîôöùûüç]/.test(text);
  const missingEndDot = len > 10 && !/[.!?…]$/.test(text);
  if ((startsLower || missingEndDot) && len < 160 && !hasBullets) {
    aiDelta -= 6;
    reasons.push('Ponctuation relâchée et naturelle (absence de calibrage éditorial).');
  } else if (len > 220 && !startsLower && !missingEndDot && telemetry.backspaceCount === 0) {
    aiDelta += 8;
    reasons.push('Paragraphe long, parfaitement ponctué et sans aucune rature.');
  }

  if (len <= 12) {
    aiDelta += 3;
    reactions.push(`${shortQuote(text)}… C'est tout ? Tu économises tes tokens ou tu dors debout ?`);
  }

  // Fallback contextual reaction quoting the visitor
  if (!reactions.length) {
    if (aiDelta <= -5) {
      reactions.push(
        `${shortQuote(text)} — Hm. Soit tu es vraiment humain, soit tu imites remarquablement bien quelqu'un qui improvise.`
      );
    } else {
      reactions.push(
        `${shortQuote(text)} — Intéressant. Mais un bon simulateur saurait exactement quoi répondre pour paraître crédible.`
      );
    }
  }

  return {
    aiDelta,
    clue: reasons[0] ?? null,
    reaction: reactions[0],
  };
}

function buildProbeQuestion(nextTurn: number, session: DetectiveSession, lastText: string): string {
  const anchor = session.firstKeyword || extractAnchorWord(lastText) || '2046';

  switch (nextTurn) {
    case 1:
      return (
        `Admettons que je te croie sur ${shortQuote(lastText)}. ` +
        `Décris-moi un détail complètement inutile ou raté de ton voyage en 2046 — une odeur bizarre, un bug, quelque chose qu'une brochure touristique ne mettrait jamais.`
      );
    case 2:
      return (
        `Je note. Tout à l'heure tu as parlé de « ${anchor} ». ` +
        `Mais attends… si la capsule temporelle était bloquée, c'est bien toi qui as appuyé sur le bouton rouge ou c'était une erreur de prompt ? Réponds sans réfléchir dix ans.`
      );
    case 3:
      return (
        `Changement de décor : ici, on est en pleine Nuit de l'Info. ` +
        `Regarde autour de toi maintenant : quel est le truc le plus absurde sur ton bureau ou dans ta salle à cette seconde précise ?`
      );
    case 4:
      return (
        `Test de goût arbitraire. Dans l'exposition éphémère des « petits génies », tu gardes quoi : ` +
        `le parapluie-fontaine qui filtre la pluie ou la chaussette à puce qui sonne quand elle perd sa jumelle ? Et défends ton choix avec mauvaise foi.`
      );
    case 5:
      return (
        `Dernières vérifications. Raconte-moi une mini-bêtise ou un moment gênant que seul un humain fatigué pourrait vivre — et évite les morales de fin de livre.`
      );
    case 6:
      return (
        `Tu tiens bon, mais mon radar s'affole encore. Si je te demandais d'écrire une phrase volontairement bancale pour prouver que tu n'es pas un modèle entraîné sur des téraoctets de français propre, ça donnerait quoi ?`
      );
    default:
      return (
        `Ultime question avant que je tranche : pourquoi devrais-je te laisser entrer dans les archives de 2046 plutôt qu'un autre visiteur ?`
      );
  }
}

export function buildVerdict(session: DetectiveSession): VerdictResult {
  const prob = Math.max(4, Math.min(97, Math.round(session.aiScore)));
  const clues = session.clues.length
    ? session.clues.slice(0, 5)
    : ['Échanges courts et comportement globalement neutre pendant l’interrogatoire.'];

  if (prob >= 62) {
    return {
      classification: 'ai',
      label: 'Verdict : IA démasquée (ou complice très suspect)',
      aiProbability: prob,
      summary:
        `Affaire classée ! À ${prob} % de probabilité machine, ton style, ta cadence ou tes tics de formulation trahissent un algorithme (ou un humain qui se fait souffler ses réponses par ChatGPT).`,
      evidence: clues,
    };
  }

  if (prob <= 42) {
    return {
      classification: 'human',
      label: 'Verdict : Humain confirmé (de justesse)',
      aiProbability: prob,
      summary:
        `Bon, je range ma loupe… Avec seulement ${prob} % de soupçon IA, tes hésitations, ton vécu et tes imperfections te trahissent : tu es bien fait de chair, d'os et probablement de café froid.`,
      evidence: clues,
    };
  }

  return {
    classification: 'ambiguous',
    label: 'Verdict : Cas limite · Bluff indécis',
    aiProbability: prob,
    summary:
      `Match nul à ${prob} % ! Soit tu es un humain très discipliné qui parle comme un manuel, soit une IA qui a appris à imiter la fatigue humaine. Je garde un œil sur toi dans le musée.`,
    evidence: clues,
  };
}

export function stepDetective(
  telemetry: TurnTelemetry,
  prev: DetectiveSession
): { session: DetectiveSession; reply: string } {
  const obs = analyzeTurn(telemetry, prev);
  const nextTurn = prev.turn + 1;
  const nextScore = Math.max(0, Math.min(100, prev.aiScore + obs.aiDelta));
  const nextClues = obs.clue ? [...prev.clues, obs.clue] : prev.clues;
  const firstKeyword = prev.firstKeyword ?? extractAnchorWord(telemetry.text);

  const nextSession: DetectiveSession = {
    turn: nextTurn,
    aiScore: nextScore,
    clues: nextClues,
    firstKeyword,
    lastAnchor: extractAnchorWord(telemetry.text),
    finished: false,
    quitEarly: false,
    verdict: null,
  };

  // Must last between 5 and 8 visitor replies:
  // Can conclude early on turn 5-7 if confidence is high, always concludes by turn 8.
  const highConfidence = Math.abs(nextScore - 50) >= 26;
  const shouldConclude = nextTurn >= 8 || (nextTurn >= 5 && highConfidence);

  if (shouldConclude) {
    const verdict = buildVerdict(nextSession);
    nextSession.finished = true;
    nextSession.verdict = verdict;
    return {
      session: nextSession,
      reply: `${obs.reaction}\n\n⚖️ ${verdict.label}\n${verdict.summary}`,
    };
  }

  const probe = buildProbeQuestion(nextTurn, nextSession, telemetry.text);
  return {
    session: nextSession,
    reply: `${obs.reaction}\n\n${probe}`,
  };
}
