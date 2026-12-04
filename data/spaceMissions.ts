export interface SpaceMission {
  year: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  steps: string;
  who: string;
}

export interface SpaceQuizQuestion {
  emoji: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const SPACE_MISSIONS: SpaceMission[] = [
  {
    year: '2036',
    icon: '🌕',
    title: 'Moon Village',
    subtitle: 'First crew lives near the Moon’s south pole',
    description:
      'A small base on the Moon where people live all year. It has homes, a lab and a greenhouse. New crews arrive every few months.',
    steps: 'Idea: a home on the Moon. Steps: robots build first, then people arrive.',
    who: 'Space agencies and companies from many countries.',
  },
  {
    year: '2037',
    icon: '💧',
    title: 'Moon Water Mines',
    subtitle: 'Robots dig ice for water and fuel',
    description:
      'Robots dig up ice hidden in dark Moon craters. They melt it into drinking water and rocket fuel. Less water has to be carried from Earth.',
    steps: 'Idea: use what the Moon has. Steps: find ice, dig, melt, store.',
    who: 'Robot engineers and mining teams.',
  },
  {
    year: '2038',
    icon: '🥬',
    title: 'Space Farms',
    subtitle: 'Fresh food grown in orbit',
    description:
      'Round farms in space grow lettuce, tomatoes and rice under colored lights. Water is cleaned and used again. Crews eat fresh food, not only packets.',
    steps: 'Idea: grow food where you live. Steps: seeds, light, water, harvest.',
    who: 'Plant scientists and astronauts.',
  },
  {
    year: '2039',
    icon: '☄️',
    title: 'Asteroid Deflection',
    subtitle: 'A test changes a rock’s path',
    description:
      'A spacecraft hits a small, harmless asteroid and changes its path. It shows that we can protect Earth from space rocks in the future.',
    steps: 'Idea: move a rock before it comes close. Steps: aim, hit, measure the change.',
    who: 'Planetary defense teams.',
  },
  {
    year: '2040',
    icon: '🪐',
    title: 'First Humans on Mars',
    subtitle: 'A crew lands on the red planet',
    description:
      'A crew of six lands on Mars after months of travel. They collect rocks, test the air machines and send photos home. Messages take many minutes to reach Earth.',
    steps: 'Idea: walk on another planet. Steps: travel, land, explore, come back.',
    who: 'International crew and thousands of helpers on Earth.',
  },
  {
    year: '2041',
    icon: '☀️',
    title: 'Power Beamed from Space',
    subtitle: 'Solar stations send clean energy down',
    description:
      'Giant solar panels in orbit catch sunlight all day, even at night on Earth. The energy is beamed to the ground as a safe, invisible signal.',
    steps: 'Idea: sunlight without clouds. Steps: collect, beam, receive on the ground.',
    who: 'Energy engineers.',
  },
  {
    year: '2042',
    icon: '🔭',
    title: 'Telescope Finds Oxygen',
    subtitle: 'A huge telescope studies a faraway planet’s air',
    description:
      'A giant space telescope looks at the air of a planet far away and finds oxygen and water vapor. It is not proof of life, but scientists get very excited.',
    steps: 'Idea: read a planet’s air from light. Steps: collect light, split colors, find clues.',
    who: 'Astronomers around the world.',
  },
  {
    year: '2043',
    icon: '🏥',
    title: 'Space Hospital',
    subtitle: 'Medicine in orbit',
    description:
      'A hospital in orbit studies how bodies change in space. Doctors print tiny organs and test new medicines. It also helps patients on Earth.',
    steps: 'Idea: use space for medicine. Steps: study, test, send the results home.',
    who: 'Doctors, engineers and astronauts.',
  },
  {
    year: '2044',
    icon: '🛰️',
    title: 'Orbit Cleanup',
    subtitle: 'Robots remove space junk',
    description:
      'Robots with nets and arms catch old satellites and broken parts. They bring them down safely. Space becomes safer for new missions.',
    steps: 'Idea: clean up after ourselves. Steps: track, catch, bring down.',
    who: 'Robot builders and space lawyers.',
  },
  {
    year: '2046',
    icon: '🌌',
    title: 'Ship to Another Star',
    subtitle: 'A tiny probe sets off for Alpha Centauri',
    description:
      'A probe as light as a coin sets off for the nearest star system, pushed by powerful lasers. It will take many years to arrive, but it is the first step.',
    steps: 'Idea: reach another star. Steps: build tiny, push with light, wait.',
    who: 'Scientists from many countries, and young people who will see the result.',
  },
];

export const SPACE_QUIZ: SpaceQuizQuestion[] = [
  {
    emoji: '🌕',
    question: 'Where did the first permanent crew live in 2036?',
    options: ['On Mars', 'Near the Moon’s south pole', 'On Venus', 'Inside an asteroid'],
    answerIndex: 1,
    explanation: 'The Moon Village is near the south pole.',
  },
  {
    emoji: '💧',
    question: 'What did the Moon robots dig up in 2037?',
    options: ['Gold', 'Sand', 'Ice', 'Seeds'],
    answerIndex: 2,
    explanation: 'Ice becomes water and rocket fuel.',
  },
  {
    emoji: '☄️',
    question: 'What did the 2039 test do to an asteroid?',
    options: ['Destroyed it', 'Changed its path', 'Painted it', 'Brought it to Earth'],
    answerIndex: 1,
    explanation: 'The aim was to move it, not to destroy it.',
  },
  {
    emoji: '🪐',
    question: 'In which year did the first humans land on Mars?',
    options: ['2036', '2038', '2040', '2046'],
    answerIndex: 2,
    explanation: 'The crew of six landed in 2040.',
  },
  {
    emoji: '🌌',
    question: 'Which star system did the 2046 probe head to?',
    options: ['Sirius', 'Alpha Centauri', 'Betelgeuse', 'The Sun'],
    answerIndex: 1,
    explanation: 'Alpha Centauri is the nearest star system.',
  },
];
