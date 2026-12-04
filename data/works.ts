export type RoomId = 'all' | 'sante' | 'espace' | 'climat' | 'numerique' | 'societe';
export type WorkKind = 'real' | 'future';

export interface RoomInfo {
  id: RoomId;
  ico: string;
  name: string;
  sub: string;
  color: string;
}

export interface MuseumWork {
  id: string;
  room: Exclude<RoomId, 'all'>;
  year: number;
  kind: WorkKind;
  ico: string;
  title: string;
  text: string;
  fact: string;
}

export interface InsoliteItem {
  ico: string;
  title: string;
  year: number;
  text: string;
}

export interface GuidedTour {
  id: string;
  ico: string;
  name: string;
  desc: string;
  ids: string[];
}

export interface GuestNote {
  name: string;
  room: RoomId;
  msg: string;
  date: string;
}

export const ROOMS: RoomInfo[] = [
  { id: 'all', ico: '🏛️', name: 'Tout le musée', sub: 'Toutes les salles', color: '#15336b' },
  { id: 'sante', ico: '🧬', name: 'Santé & Vivant', sub: 'Soigner, comprendre', color: '#d8f3e6' },
  { id: 'espace', ico: '🚀', name: 'Espace', sub: "Explorer l'Univers", color: '#dfe6ff' },
  { id: 'climat', ico: '🌍', name: 'Climat & Énergie', sub: 'Préserver la planète', color: '#fff1c7' },
  { id: 'numerique', ico: '🤖', name: 'Numérique & IA', sub: 'Calculer, connecter', color: '#ede3fd' },
  { id: 'societe', ico: '🤝', name: 'Aventures humaines', sub: "Partager, s'unir", color: '#ffe1dc' },
];

export const WORKS: MuseumWork[] = [
  {
    id: 'iphone',
    room: 'numerique',
    year: 2007,
    kind: 'real',
    ico: '📱',
    title: 'Le smartphone tactile grand public',
    text: "Avec la présentation de l'iPhone en janvier 2007, l'écran tactile multipoint et les applications deviennent la norme. En quelques années, Internet tient dans la poche de milliards de personnes.",
    fact: "Le saviez-vous ? Le téléphone mobile est devenu dans de nombreux pays d'Afrique le premier moyen d'accès à Internet et aux services bancaires.",
  },
  {
    id: 'wiki',
    room: 'societe',
    year: 2010,
    kind: 'real',
    ico: '📚',
    title: 'Le savoir partagé par des bénévoles',
    text: "Dans les années 2010, l'encyclopédie collaborative Wikipédia dépasse des dizaines de millions d'articles écrits par des volontaires dans des centaines de langues.",
    fact: 'Un exemple de collectif passionné qui a rendu le savoir accessible gratuitement.',
  },
  {
    id: 'higgs',
    room: 'espace',
    year: 2012,
    kind: 'real',
    ico: '⚛️',
    title: 'Le boson de Higgs',
    text: "Le 4 juillet 2012, les expériences ATLAS et CMS du CERN annoncent la découverte d'une particule prédite près de 50 ans plus tôt : la pièce manquante du Modèle standard de la physique.",
    fact: 'Peter Higgs et François Englert ont reçu le prix Nobel de physique 2013.',
  },
  {
    id: 'crispr',
    room: 'sante',
    year: 2012,
    kind: 'real',
    ico: '✂️',
    title: 'Les ciseaux génétiques CRISPR-Cas9',
    text: "Emmanuelle Charpentier et Jennifer Doudna montrent qu'un mécanisme de défense des bactéries peut servir à modifier l'ADN avec précision. Une révolution pour la recherche et la médecine.",
    fact: 'Prix Nobel de chimie 2020, le premier décerné à deux femmes seules dans cette discipline.',
  },
  {
    id: 'rosetta',
    room: 'espace',
    year: 2014,
    kind: 'real',
    ico: '☄️',
    title: 'Philae se pose sur une comète',
    text: "Après dix ans de voyage, la sonde européenne Rosetta largue le robot Philae sur la comète 67P/Tchourioumov-Guérassimenko, une première dans l'histoire.",
    fact: "La comète se trouvait à plus de 500 millions de km de la Terre au moment de l'atterrissage.",
  },
  {
    id: 'paris',
    room: 'climat',
    year: 2015,
    kind: 'real',
    ico: '🤝',
    title: "L'Accord de Paris sur le climat",
    text: "Lors de la COP21, presque tous les pays du monde s'engagent à limiter le réchauffement bien en dessous de 2 °C. Une aventure diplomatique collective inédite.",
    fact: "L'accord a été adopté en décembre 2015 et est entré en vigueur dès novembre 2016.",
  },
  {
    id: 'falcon',
    room: 'espace',
    year: 2015,
    kind: 'real',
    ico: '🛬',
    title: 'La fusée qui revient se poser',
    text: "En décembre 2015, un premier étage de fusée orbitale revient atterrir verticalement. Les lanceurs réutilisables font baisser le coût d'accès à l'espace.",
    fact: "Réutiliser une fusée, c'est un peu comme ne plus jeter l'avion après chaque vol.",
  },
  {
    id: 'ligo',
    room: 'espace',
    year: 2016,
    kind: 'real',
    ico: '🌊',
    title: 'Les ondes gravitationnelles',
    text: "Annoncée en février 2016, la première détection directe d'ondes gravitationnelles, issues de la fusion de deux trous noirs, confirme une prédiction d'Einstein vieille de 100 ans.",
    fact: "Le signal, capté en septembre 2015, a déformé l'espace d'une fraction de la taille d'un proton.",
  },
  {
    id: 'alphago',
    room: 'numerique',
    year: 2016,
    kind: 'real',
    ico: '⚫',
    title: 'Une IA bat un champion de go',
    text: "AlphaGo l'emporte face à Lee Sedol, l'un des meilleurs joueurs du monde, à un jeu longtemps jugé trop intuitif pour une machine.",
    fact: 'Son fameux « coup 37 » a d’abord été pris pour une erreur… avant d’être salué comme génial.',
  },
  {
    id: 'blackhole',
    room: 'espace',
    year: 2019,
    kind: 'real',
    ico: '🕳️',
    title: "La première image d'un trou noir",
    text: 'Le réseau Event Horizon Telescope relie des radiotélescopes du monde entier pour former une « antenne » grande comme la Terre et photographier le trou noir de la galaxie M87.',
    fact: 'Plus de 200 chercheurs de nombreux pays ont participé à cette image.',
  },
  {
    id: 'arnm',
    room: 'sante',
    year: 2020,
    kind: 'real',
    ico: '💉',
    title: 'Les vaccins à ARN messager',
    text: 'Fruit de décennies de recherche, la technologie ARNm permet de concevoir en un temps record des vaccins contre la COVID-19, autorisés dès décembre 2020.',
    fact: 'Katalin Karikó et Drew Weissman ont reçu le prix Nobel de médecine 2023.',
  },
  {
    id: 'alphafold',
    room: 'numerique',
    year: 2020,
    kind: 'real',
    ico: '🧩',
    title: "L'IA qui replie les protéines",
    text: "AlphaFold prédit la forme 3D des protéines avec une précision proche de l'expérience, résolvant un problème ouvert depuis 50 ans et accélérant la biologie.",
    fact: 'Ses auteurs ont partagé le prix Nobel de chimie 2024.',
  },
  {
    id: 'jwst',
    room: 'espace',
    year: 2021,
    kind: 'real',
    ico: '🔭',
    title: 'Le télescope spatial James Webb',
    text: "Lancé le 25 décembre 2021, il observe l'Univers en infrarouge et nous montre les premières galaxies, nées peu après le Big Bang.",
    fact: "Son miroir de 6,5 m a dû se déplier dans l'espace comme un origami.",
  },
  {
    id: 'paludisme',
    room: 'sante',
    year: 2021,
    kind: 'real',
    ico: '🦟',
    title: 'Le premier vaccin contre le paludisme',
    text: "L'OMS recommande en 2021 le premier vaccin antipaludique pour les enfants. Une étape majeure contre une maladie qui touche surtout l'Afrique.",
    fact: 'Un second vaccin a été recommandé en 2023.',
  },
  {
    id: 'dart',
    room: 'espace',
    year: 2022,
    kind: 'real',
    ico: '🎯',
    title: 'Dévier un astéroïde',
    text: "La sonde DART percute volontairement l'astéroïde Dimorphos et modifie son orbite : la défense planétaire passe de la science-fiction à la réalité.",
    fact: "L'orbite de Dimorphos a été raccourcie d'environ 32 minutes.",
  },
  {
    id: 'fusion22',
    room: 'climat',
    year: 2022,
    kind: 'real',
    ico: '☀️',
    title: "L'ignition de la fusion",
    text: "En décembre 2022, une expérience laser américaine produit pour la première fois plus d'énergie de fusion que l'énergie apportée à la cible.",
    fact: "C'est la réaction qui fait briller les étoiles, reproduite en laboratoire.",
  },
  {
    id: 'traducteur',
    room: 'numerique',
    year: 2029,
    kind: 'future',
    ico: '🗣️',
    title: 'Le traducteur universel libre',
    text: "Une communauté d'étudiants publie un traducteur vocal en temps réel, gratuit et open source, qui fonctionne hors connexion dans plus de 300 langues, dont le hassaniya et la darija.",
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'reseau',
    room: 'climat',
    year: 2033,
    kind: 'future',
    ico: '⚡',
    title: 'Le réseau solaire Sahara–Méditerranée',
    text: 'Des fermes solaires reliées par câbles sous-marins alimentent les deux rives de la Méditerranée, jour et nuit grâce à un stockage géant.',
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'ia-medecin',
    room: 'numerique',
    year: 2035,
    kind: 'future',
    ico: '🩺',
    title: 'Un assistant médical pour chaque village',
    text: 'Des assistants IA, contrôlés par des soignants, permettent un diagnostic de qualité dans les zones les plus isolées.',
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'eradication',
    room: 'sante',
    year: 2036,
    kind: 'future',
    ico: '🏅',
    title: 'Le paludisme éradiqué',
    text: 'Vaccins, moustiquaires intelligentes et suivi par satellite : après des millénaires, le dernier cas de paludisme est enregistré.',
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'lune',
    room: 'espace',
    year: 2038,
    kind: 'future',
    ico: '🌕',
    title: 'La base lunaire internationale',
    text: "Des équipes de 20 pays vivent et travaillent en permanence au pôle sud de la Lune, où elles extraient l'eau des glaces.",
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'fusion41',
    room: 'climat',
    year: 2041,
    kind: 'future',
    ico: '🔆',
    title: 'La première centrale à fusion',
    text: "Une centrale à fusion injecte de l'électricité dans le réseau en continu, sans émission de CO₂ ni déchets à vie longue.",
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
  {
    id: 'muraille',
    room: 'societe',
    year: 2044,
    kind: 'future',
    ico: '🌳',
    title: 'La Grande Muraille Verte achevée',
    text: "Le projet africain lancé en 2007 pour restaurer les terres du Sahel, du Sénégal à Djibouti, est enfin achevé grâce aux villages qui l'ont fait pousser.",
    fact: 'Le projet est réel et toujours en cours ; son achèvement en 2044 est imaginé.',
  },
  {
    id: 'ecole',
    room: 'societe',
    year: 2046,
    kind: 'future',
    ico: '🎓',
    title: "L'école pour tous les enfants",
    text: 'Pour la première fois, chaque enfant du monde a accès à une école, en présence ou à distance, dans sa propre langue.',
    fact: 'Souvenir du futur : cette œuvre est imaginée.',
  },
];

export const INSOLITES: InsoliteItem[] = [
  { ico: '☔', title: 'Le parapluie fontaine', year: 2031, text: "Il filtre l'eau de pluie et remplit votre gourde pendant que vous marchez." },
  { ico: '🧦', title: 'La chaussette qui retrouve sa paire', year: 2034, text: "Une puce cousue sonne quand sa jumelle s'éloigne de plus de deux mètres." },
  { ico: '🍞', title: 'Le pain qui ne se gaspille pas', year: 2029, text: "Une boulangerie de quartier transforme le pain de la veille en farine. Né d'un hasard heureux." },
  { ico: '🚲', title: 'Le vélo qui recharge le quartier', year: 2037, text: "Pédaler à la salle de sport alimente l'éclairage public de la rue." },
  { ico: '🪴', title: 'La plante qui envoie des SMS', year: 2032, text: "Elle prévient quand elle a soif. Inventée par une classe de collège." },
];

export const TOURS: GuidedTour[] = [
  { id: 'express', ico: '⚡', name: 'Visite express', desc: 'Les 5 réussites incontournables.', ids: ['iphone', 'crispr', 'arnm', 'jwst', 'paris'] },
  { id: 'espace', ico: '🚀', name: 'Cap sur les étoiles', desc: 'De la comète à la base lunaire.', ids: ['rosetta', 'falcon', 'blackhole', 'jwst', 'dart', 'lune'] },
  { id: 'futur', ico: '🔮', name: 'Souvenirs du futur', desc: 'Ce que vous avez vu en 2046.', ids: ['traducteur', 'reseau', 'ia-medecin', 'eradication', 'fusion41', 'muraille', 'ecole'] },
  { id: 'famille', ico: '👨‍👩‍👧', name: 'En famille', desc: 'Les œuvres préférées des enfants.', ids: ['dart', 'alphago', 'blackhole', 'lune', 'muraille'] },
];

export const DEFAULT_GUEST_NOTES: GuestNote[] = [
  { name: 'Inès', room: 'climat', msg: "En 2046, plus aucune ville ne manquera d'eau potable.", date: '2026-12-03' },
  { name: 'Yassine', room: 'numerique', msg: "J'espère qu'on aura appris à utiliser l'IA pour aider, pas pour remplacer.", date: '2026-12-03' },
];

export const ROOM_BY_ID = Object.fromEntries(ROOMS.map((r) => [r.id, r])) as Record<RoomId, RoomInfo>;
export const WORK_BY_ID = Object.fromEntries(WORKS.map((w) => [w.id, w])) as Record<string, MuseumWork>;
