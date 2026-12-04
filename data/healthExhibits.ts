export interface HealthExhibit {
  year: string;
  rx: string;
  subtitle: string;
  text: string;
  life: string;
  who: string;
}

export interface EthicsDilemma {
  question: string;
  options: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const HEALTH_EXHIBITS: HealthExhibit[] = [
  {
    year: '2017',
    rx: 'Kymriah',
    subtitle: 'First CAR-T therapy, for blood cancer',
    text: "Doctors take a patient's own immune cells and teach them to find cancer. Then they put the cells back in the body. It was approved in the US in 2017.",
    life: 'Idea: train immune cells. Test: young patients with leukemia. Approval: 2017.',
    who: 'Immune system scientists and hospital teams.',
  },
  {
    year: '2017',
    rx: 'Luxturna',
    subtitle: 'First gene therapy for inherited blindness',
    text: 'Some people are born with a faulty gene that damages their eyes. Luxturna gives the eye a healthy copy of that gene, so vision can improve.',
    life: 'Idea: replace a bad gene. Test: small groups of patients. Approval: December 2017.',
    who: 'University researchers and a biotech company.',
  },
  {
    year: '2018',
    rx: 'The gene-edited babies scandal',
    subtitle: 'Where science must say stop',
    text: 'A researcher in China said he had edited the genes of twin babies. Scientists around the world said this was unsafe and wrong. It showed that science needs strong rules.',
    life: 'Idea: edit embryos. Result: worldwide anger. Lesson: ethics matter.',
    who: 'Ethicists and scientists who spoke out.',
  },
  {
    year: '2020',
    rx: 'mRNA COVID vaccines',
    subtitle: 'A vaccine in under a year',
    text: 'These vaccines teach the body to fight the COVID virus. They were ready in about 11 months, which is very fast. Years of earlier research made this possible.',
    life: 'Idea: use mRNA instructions. Test: tens of thousands of volunteers. Approval: December 2020.',
    who: 'Katalin Karikó, Drew Weissman and the BioNTech, Pfizer and Moderna teams.',
  },
  {
    year: '2020',
    rx: 'The CRISPR Nobel Prize',
    subtitle: 'A tool to edit DNA',
    text: 'CRISPR works like molecular scissors for DNA. Scientists can use it to fix or change genes. Two women won the Nobel Prize in Chemistry for it in 2020.',
    life: 'Idea: copy a bacteria defense. Found: 2012. Nobel Prize: 2020.',
    who: 'Emmanuelle Charpentier and Jennifer Doudna.',
  },
  {
    year: '2020',
    rx: 'AlphaFold 2',
    subtitle: 'AI that predicts protein shapes',
    text: 'Proteins are tiny machines in our bodies, and their shape decides what they do. AlphaFold 2 uses AI to predict these shapes very well. This helps scientists understand diseases and design drugs.',
    life: 'Idea: teach AI with known proteins. Test: a science contest in 2020. Result: a free database for all.',
    who: 'The DeepMind team.',
  },
  {
    year: '2021',
    rx: 'RTS,S',
    subtitle: 'First WHO-recommended malaria vaccine',
    text: 'Malaria is a disease spread by mosquitoes, and it harms many children. In 2021 the WHO recommended RTS,S, the first vaccine against it. Scientists worked on it for over 30 years.',
    life: 'Idea: 1980s. Test: big studies in Africa. Recommended: 2021.',
    who: 'Scientists and health workers in Africa and Europe.',
  },
  {
    year: '2022',
    rx: 'Pig heart transplant',
    subtitle: 'A pig heart in a human',
    text: 'Surgeons put a pig heart, with edited genes, into a patient who needed a new heart. The patient lived about two months. Doctors learned a lot from this first try.',
    life: 'Idea: use animal organs. Test: one special surgery. Result: new research.',
    who: 'A surgery team and a brave patient.',
  },
  {
    year: '2023',
    rx: 'R21',
    subtitle: 'A second malaria vaccine',
    text: 'R21 is a second malaria vaccine. It is cheaper and easier to make in large amounts. More children can be protected.',
    life: 'Idea: improve the first vaccine. Test: studies in Africa. Recommended: 2023.',
    who: 'Oxford University and the Serum Institute of India.',
  },
  {
    year: '2023',
    rx: 'Casgevy',
    subtitle: 'First CRISPR medicine',
    text: "Casgevy treats sickle cell disease, an illness of the blood. Doctors edit the patient's own blood cells so the body can make healthy ones. It can be a one-time treatment.",
    life: 'Idea: edit blood stem cells. Test: dozens of patients. Approval: 2023.',
    who: 'Vertex Pharmaceuticals and CRISPR Therapeutics.',
  },
  {
    year: '2023',
    rx: 'GLP-1 drugs',
    subtitle: 'Wegovy and weight-loss medicine',
    text: 'These drugs copy a natural hormone that tells the body it is full. They help with weight and with diabetes. Many people use them now, but the cost is a problem.',
    life: 'Idea: use a body hormone as a drug. Test: years of diabetes studies. Result: millions of patients.',
    who: 'Researchers and drug companies.',
  },
  {
    year: '2024',
    rx: 'Pig kidney transplant',
    subtitle: 'A pig kidney in a living patient',
    text: 'Many people wait years for a new kidney. In 2024 doctors put a pig kidney with edited genes into a living patient. This could one day make waiting lists shorter.',
    life: 'Idea: edit pig genes. Test: special surgeries. Result: more studies.',
    who: 'Transplant surgeons and patients.',
  },
  {
    year: '2024',
    rx: 'AlphaFold Nobel Prize',
    subtitle: 'AI wins a Nobel Prize',
    text: 'In 2024 the Nobel Prize in Chemistry went to the AlphaFold team and to David Baker, who designs new proteins. It shows that AI can help discover new medicines.',
    life: 'Idea: predict and design proteins. Prize: 2024.',
    who: 'Demis Hassabis, John Jumper and David Baker.',
  },
  {
    year: '2024',
    rx: 'Lenacapavir trials',
    subtitle: 'HIV prevention, two shots a year',
    text: 'Lenacapavir is a shot given only twice a year. In a big trial with young women in Africa, none of the women who got it caught HIV. It could help people who forget daily pills.',
    life: 'Idea: a long-lasting drug. Test: large trials. Result: very strong protection.',
    who: 'Gilead Sciences and trial volunteers.',
  },
  {
    year: '2025',
    rx: 'Lenacapavir approval',
    subtitle: 'A new way to prevent HIV',
    text: 'In 2025 the US approved lenacapavir to prevent HIV. Two shots a year can replace a daily pill. The next challenge is to make it affordable around the world.',
    life: 'Idea: a long-lasting drug. Approval: 2025.',
    who: 'Gilead Sciences and global health groups.',
  },
  {
    year: '2025',
    rx: 'Medicine made for one baby',
    subtitle: 'First personalized gene-editing treatment',
    text: "A baby was born with a rare illness. A team made a gene-editing medicine just for him, in about six months. This could help many children with rare diseases.",
    life: 'Idea: a custom fix. Build: about six months. Result: a new model for rare diseases.',
    who: "Hospital and university teams, and the baby's family.",
  },
  {
    year: '2026',
    rx: 'Otarmeni',
    subtitle: 'First gene therapy for genetic hearing loss',
    text: 'Some children are born deaf because of one gene. Otarmeni puts a healthy copy of that gene into the inner ear, with one dose. In a study of 20 children, most heard better.',
    life: 'Idea: fix the gene in the ear. Test: 20 children. Approval: April 2026.',
    who: 'Regeneron. Source: FDA and press reports, April 2026.',
  },
];

export const HEALTH_DILEMMAS: EthicsDilemma[] = [
  {
    question: 'Should embryos ever be gene-edited to prevent disease?',
    options: ['Yes, with strict rules', 'Only for non-heritable therapy', 'No'],
  },
  {
    question: "Should AI help diagnose patients without a doctor's review?",
    options: ['Yes', 'Only as a second opinion', 'No'],
  },
  {
    question: 'Who should get new gene therapies first?',
    options: ['Those with the greatest need', 'Those who can pay', 'A fair lottery'],
  },
];

export const HEALTH_QUIZ: QuizQuestion[] = [
  {
    question: 'Which therapy was the first CAR-T cell therapy approved in the US (2017)?',
    options: ['Luxturna', 'Kymriah', 'Casgevy', 'Otarmeni'],
    answerIndex: 1,
    explanation: "Kymriah reprograms a patient's own immune cells.",
  },
  {
    question: 'About how long did the first mRNA COVID vaccines take, from published sequence to authorization?',
    options: ['About 11 months', 'About 3 years', 'About 10 years', 'About 3 weeks'],
    answerIndex: 0,
    explanation: 'Decades of mRNA research made the sprint possible.',
  },
  {
    question: 'Who received the 2020 Nobel Prize in Chemistry for CRISPR?',
    options: ['Hassabis and Jumper', 'Charpentier and Doudna', 'Kariko and Weissman', 'Baker and Hassabis'],
    answerIndex: 1,
    explanation: 'Emmanuelle Charpentier and Jennifer Doudna.',
  },
  {
    question: 'What does Casgevy treat?',
    options: ['Malaria', 'HIV', 'Sickle cell disease', 'Hearing loss'],
    answerIndex: 2,
    explanation: "It edits a patient's own blood stem cells.",
  },
  {
    question: 'How often is the lenacapavir HIV prevention shot given?',
    options: ['Daily', 'Weekly', 'Monthly', 'Twice a year'],
    answerIndex: 3,
    explanation: 'Two shots a year can replace a daily pill.',
  },
  {
    question: 'What was the first gene therapy approved for genetic hearing loss in April 2026?',
    options: ['Otarmeni', 'Luxturna', 'R21', 'Wegovy'],
    answerIndex: 0,
    explanation: 'Otarmeni targets hearing loss linked to the OTOF gene.',
  },
];

export const HEALTH_ICONS_SVG_PATHS: string[] = [
  '<circle cx="20" cy="26" r="12" fill="currentColor" fill-opacity=".25"/><circle cx="20" cy="26" r="4"/><circle cx="38" cy="12" r="5"/><path d="M31 18l3-2M36 22l6 2"/>',
  '<path d="M4 24c6-10 14-14 20-14s14 4 20 14c-6 10-14 14-20 14S10 34 4 24z" fill="currentColor" fill-opacity=".25"/><circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="1.5"/>',
  '<path d="M24 8v30M12 38h24M10 16h28"/><path d="M10 16L5 28h10zM38 16l-5 12h10z" fill="currentColor" fill-opacity=".25"/>',
  '<rect x="14" y="18" width="22" height="10" rx="2" transform="rotate(-45 25 23)" fill="currentColor" fill-opacity=".25"/><path d="M10 38l6-6M33 10l6 6M30 13l6 6"/>',
  '<path d="M15 6c18 10 0 26 18 36M33 6C15 16 33 32 15 42"/><path d="M19 12h10M19 24h10M19 36h10"/>',
  '<path d="M8 36c6-18 12 4 16-12s10 10 16-8"/><circle cx="8" cy="36" r="3" fill="currentColor" fill-opacity=".25"/><circle cx="24" cy="24" r="3" fill="currentColor" fill-opacity=".25"/><circle cx="40" cy="16" r="3" fill="currentColor" fill-opacity=".25"/>',
  '<ellipse cx="24" cy="28" rx="4" ry="9" fill="currentColor" fill-opacity=".25"/><circle cx="24" cy="15" r="4"/><path d="M24 11V5M20 24L8 16M28 24l12-8M20 30L8 40M28 30l12 10"/>',
  '<path d="M24 40S6 28 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 11-18 23-18 23z" fill="currentColor" fill-opacity=".25"/><ellipse cx="24" cy="26" rx="7" ry="5"/><path d="M22 26v.5M26 26v.5"/>',
  '<path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" fill="currentColor" fill-opacity=".25"/><path d="M17 24l5 5 9-10"/>',
  '<path d="M24 6c10 12 14 18 14 25a14 14 0 0 1-28 0c0-7 4-13 14-25z" fill="currentColor" fill-opacity=".25"/><path d="M16 32a8 8 0 0 0 8 8"/>',
  '<rect x="8" y="18" width="32" height="14" rx="7" transform="rotate(-30 24 25)" fill="currentColor" fill-opacity=".25"/><path d="M18 34l12-18"/>',
  '<path d="M24 6c-10 0-16 8-14 18s6 18 14 18c7 0 8-6 4-9-3-3-3-6 0-9 4-4 4-12-4-18z" fill="currentColor" fill-opacity=".25"/><path d="M34 24h8v14"/>',
  '<circle cx="24" cy="28" r="11" fill="currentColor" fill-opacity=".25"/><path d="M16 6l6 12M32 6l-6 12M24 23l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z"/>',
  '<path d="M18 6l8 4-4 10-8-4z" fill="currentColor" fill-opacity=".25"/><path d="M22 20c8 2 10 10 4 16H12M10 40h28"/>',
  '<path d="M24 8c-7 0-9 8-4 14l12 20M24 8c7 0 9 8 4 14L16 42"/>',
  '<circle cx="24" cy="26" r="14" fill="currentColor" fill-opacity=".25"/><path d="M19 32q5 4 10 0M24 12q4-6 8-2M19 25v.5M29 25v.5"/>',
  '<path d="M18 42c-5-3-6-8-6-12 0-4-2-5-2-10C10 12 16 6 25 6s13 7 13 14c0 6-4 8-7 11-2 2-2 4-3 7-1 3-4 5-10 4z" fill="currentColor" fill-opacity=".25"/><path d="M20 22c0-5 9-5 9 0 0 4-5 5-5 10"/>',
];
