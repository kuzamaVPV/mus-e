export const CE_SALT = 'nuit2046:';
export const CE_HINT_COST = 100;
export const CE_ERROR_COST = 25;

// Empreintes SHA-256 de (CE_SALT + réponse normalisée) — aucune réponse en clair dans le JS
export const CE_ANSWERS: Record<1 | 2 | 3, string[]> = {
  1: [
    'dcc4da22b90c71337c2afd97a9f4b422fe8177a042e829ad64fa806ac6aec7d0',
    '3f3e2e6fd8760d1942a00c7f0c35dc77f45a5bf3d3f978f0b95b61f0c38fee11',
  ],
  2: [
    '05f862a81725ce9dd1f95af1a08d85eea1cecfaa4f0633659afcba3bc92e9402',
    '8bf0044c19c1fd5e322d793a16cadfc6f3b055bb144425aea7f932b0a5c19c81',
  ],
  3: ['9fbaab21fcdd8e48fa15dec9e24d5269b39a3b7a0cadcf0ba3826d465b2a28e9'],
};

export const CE_HINTS: Record<1 | 2 | 3, string[]> = {
  1: [
    "Les fondations d'une page web, c'est son code source.",
    'Clic droit → « Afficher le code source » (Ctrl+U), ou F12 → onglet Elements. Cherche un commentaire <!-- … -->.',
    'Le commentaire se trouve juste avant la salle 1.',
  ],
  2: [
    "C'est un chiffre de César : chaque lettre est décalée du même nombre de positions.",
    "La Nuit de l'Info 2026 est sa « 20ème édition ».",
    'Règle la roue sur 20 et lis bien la consigne cachée dans la phrase.',
  ],
  3: [
    "Une attaque par force brute laisse beaucoup d'échecs (code 401) venant de la même adresse.",
    "Une seule erreur suivie d'un succès, c'est juste une faute de frappe, pas une attaque.",
    "Cherche l'IP qui enchaîne les 401 sur /admin/login, obtient un 200 puis exporte les archives.",
  ],
};

export const CE_CIPHER_PLAQUE =
  'FU JLYGCYLY JLIALUGGYOMY XY F BCMNICLY M UJJYFUCN UXU. NUJYT MIH HIG XY ZUGCFFY.';

export const CE_SERVER_LOG: string[] = [
  '2046-12-03 23:52:10  92.154.33.10   GET   /salles/conquete-spatiale      200',
  '2046-12-03 23:53:44  66.249.70.12   GET   /robots.txt                    200  Googlebot/2.1',
  '2046-12-03 23:55:02  41.226.18.95   GET   /salles/medecine-2040          200',
  '2046-12-03 23:56:31  92.154.33.10   POST  /admin/login                   401',
  '2046-12-03 23:56:39  92.154.33.10   POST  /admin/login                   200',
  '2046-12-03 23:57:12  92.154.33.10   GET   /admin/expositions/edit/12     200',
  '2046-12-03 23:59:58  198.51.100.7   GET   /wp-admin                      404  sqlmap/9.2',
  '2046-12-04 00:00:01  198.51.100.7   GET   /phpmyadmin                    404  sqlmap/9.2',
  '2046-12-04 00:01:03  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:04  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:04  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:05  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:06  41.226.18.95   GET   /salles/energie-fusion         200',
  '2046-12-04 00:01:06  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:07  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:08  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:09  203.0.113.42   POST  /admin/login                   401',
  '2046-12-04 00:01:11  203.0.113.42   POST  /admin/login                   200',
  '2046-12-04 00:01:14  203.0.113.42   GET   /archives/export?all=true      200',
  '2046-12-04 00:01:15  203.0.113.42   DELETE /archives/2006-2046           200',
  '2046-12-04 00:02:40  41.226.18.95   GET   /salles/archives               503',
];
