   export interface LeconClasse {
  id: string;
  domaine: 'histoire_geo' | 'sciences' | 'maths';
  categorie: { fr: string; en: string };
  titreTableau: { fr: string; en: string };
  pointsTableau: { fr: string[]; en: string[] };
  dialogueKoffi: { fr: string; en: string };
  dialogueAya: { fr: string; en: string };
}

export interface QuestionChrono {
  id: string;
  domaine: 'histoire_geo' | 'sciences' | 'maths';
  question: { fr: string; en: string };
  options: { fr: string[]; en: string[] };
  bonneReponse: number;
}

export const LECONS_COMPLETES_CLASSE: LeconClasse[] = [
  {
    id: 'hist_ci',
    domaine: 'histoire_geo',
    categorie: { fr: '🏛️ Histoire CI', en: '🏛️ CI History' },
    titreTableau: {
      fr: 'HISTOIRE : NOTRE BEAU PAYS LA CÔTE D’IVOIRE 🇨🇮',
      en: 'HISTORY: OUR BEAUTIFUL COUNTRY CÔTE D’IVOIRE 🇨🇮',
    },
    pointsTableau: {
      fr: [
        '• Fête Nationale : 7 Août 1960 (Indépendance).',
        '• 1er Président : Félix Houphouët-Boigny.',
        '• Devise : Union - Discipline - Travail.',
        '• Drapeau : Orange 🟧, Blanc ⬜, Vert 🟩.',
      ],
      en: [
        '• National Day: August 7, 1960 (Independence).',
        '• 1st President: Félix Houphouët-Boigny.',
        '• Motto: Union - Discipline - Work.',
        '• Flag: Orange 🟧, White ⬜, Green 🟩.',
      ],
    },
    dialogueKoffi: {
      fr: 'Coucou les amis ! Je suis Dro. Le 7 août 1960, la Côte d’Ivoire est devenue libre. Notre drapeau a trois couleurs : Orange, Blanc et Vert !',
      en: 'Hi friends! I am Dro. On August 7, 1960, Côte d’Ivoire became free. Our flag has three colors: Orange, White, and Green!',
    },
    dialogueAya: {
      fr: 'Et moi je suis Mahika ! Notre devise est Union, Discipline, Travail. Chaque enfant doit aimer son pays et respecter ses camarades.',
      en: 'And I am Mahika! Our motto is Union, Discipline, Work. Every child must love their country and respect classmates.',
    },
  },
  {
    id: 'geo_ci',
    domaine: 'histoire_geo',
    categorie: { fr: '🗺️ Régions & Ethnies', en: '🗺️ Regions & Peoples' },
    titreTableau: {
      fr: 'GÉOGRAPHIE : RÉGIONS, CHEFS-LIEUX & PEUPLES DE CI',
      en: 'GEOGRAPHY: REGIONS, CAPITALS & PEOPLES OF CI',
    },
    pointsTableau: {
      fr: [
        '• Yamoussoukro (Capitale politique) & Abidjan (Capitale économique).',
        '• Gbêkê ➔ Bouaké (Baoulé) | Poro ➔ Korhogo (Sénoufo).',
        '• Tonkpi ➔ Man (Dan / Yacouba) | Haut-Sassandra ➔ Daloa (Bété).',
        '• Indénié-Djuablin ➔ Abengourou (Agni) | Kabadougou ➔ Odienné (Malinké).',
      ],
      en: [
        '• Yamoussoukro (Political capital) & Abidjan (Economic capital).',
        '• Gbêkê ➔ Bouaké (Baoulé) | Poro ➔ Korhogo (Sénoufo).',
        '• Tonkpi ➔ Man (Dan / Yacouba) | Haut-Sassandra ➔ Daloa (Bété).',
        '• Indénié-Djuablin ➔ Abengourou (Agni) | Kabadougou ➔ Odienné (Malinké).',
      ],
    },
    dialogueKoffi: {
      fr: 'Au centre dans le Gbêkê, le chef-lieu est Bouaké où vivent les Baoulé. Au nord dans le Poro, c’est Korhogo avec les Sénoufo !',
      en: 'In the center in Gbêkê, the capital is Bouaké where the Baoulé live. In the north in Poro, it is Korhogo with the Sénoufo!',
    },
    dialogueAya: {
      fr: 'À l’ouest dans le Tonkpi à Man vivent les Dan Yacouba, à Daloa les Bété, à Abengourou les Agni et à Odienné les Malinké. Tous unis !',
      en: 'In the west in Tonkpi at Man live the Dan Yacouba, in Daloa the Bété, in Abengourou the Agni, and in Odienné the Malinké. All united!',
    },
  },
  {
    id: 'biologie',
    domaine: 'sciences',
    categorie: { fr: '🧬 Biologie & Animaux', en: '🧬 Biology & Animals' },
    titreTableau: {
      fr: 'BIOLOGIE : LE CORPS HUMAIN, LES PLANTES & ANIMAUX',
      en: 'BIOLOGY: HUMAN BODY, PLANTS & ANIMALS',
    },
    pointsTableau: {
      fr: [
        '• Le Cœur ❤️ bat pour envoyer le sang dans tout notre corps.',
        '• Les Poumons 🫁 nous permettent de respirer l’air pur.',
        '• Les Plantes 🌱 boivent l’eau par leurs racines et aiment le soleil ☀️.',
        '• L’Éléphant 🐘 est le symbole de la Côte d’Ivoire : protégeons les animaux !',
      ],
      en: [
        '• The Heart ❤️ beats to send blood throughout our body.',
        '• The Lungs 🫁 help us breathe fresh air.',
        '• Plants 🌱 drink water through their roots and love the sun ☀️.',
        '• The Elephant 🐘 is Côte d’Ivoire’s symbol: let us protect animals!',
      ],
    },
    dialogueKoffi: {
      fr: 'En biologie, pose ta main sur ta poitrine : tu sens ton cœur battre ! Et nos poumons respirent grâce aux arbres qui donnent l’oxygène.',
      en: 'In biology, put your hand on your chest: you feel your heart beating! And our lungs breathe thanks to trees giving oxygen.',
    },
    dialogueAya: {
      fr: 'C’est vrai Dro ! Les plantes ont besoin d’eau et de soleil pour grandir, tout comme les enfants ont besoin de bien manger !',
      en: 'True Dro! Plants need water and sunlight to grow, just like children need healthy food!',
    },
  },
  {
    id: 'physique',
    domaine: 'sciences',
    categorie: { fr: '⚡ Sciences Physiques', en: '⚡ Physical Science' },
    titreTableau: {
      fr: 'SCIENCES PHYSIQUES : L’EAU, LA LUMIÈRE & L’ÉNERGIE',
      en: 'PHYSICAL SCIENCE: WATER, LIGHT & ENERGY',
    },
    pointsTableau: {
      fr: [
        '• L’Eau 💧 a 3 formes : Liquide (eau), Glace 🧊 (froid 0°C), Vapeur ♨️ (chaud 100°C).',
        '• Le Soleil ☀️ donne la lumière et l’énergie solaire pour les lampes.',
        '• L’Aimant 🧲 attire les objets en fer mais pas le bois ni le plastique.',
        '• Sécurité ⚡ : Ne touche jamais les prises électriques avec les mains mouillées !',
      ],
      en: [
        '• Water 💧 has 3 forms: Liquid (water), Ice 🧊 (cold 0°C), Steam ♨️ (hot 100°C).',
        '• The Sun ☀️ gives light and solar energy to power lamps.',
        '• Magnets 🧲 attract iron objects but not wood or plastic.',
        '• Safety ⚡: Never touch electrical outlets with wet hands!',
      ],
    },
    dialogueKoffi: {
      fr: 'En sciences physiques, quand on met de l’eau au congélateur, elle devient de la glace solide. Quand on la chauffe fort, elle devient de la vapeur !',
      en: 'In physical science, when we put water in the freezer, it becomes solid ice. When heated strongly, it becomes steam!',
    },
    dialogueAya: {
      fr: 'Moi Mahika, j’adore le soleil de Côte d’Ivoire ! Grâce à lui, les panneaux solaires fabriquent de l’électricité propre sans polluer.',
      en: 'I, Mahika, love Côte d’Ivoire’s sunshine! Thanks to it, solar panels make clean electricity without pollution.',
    },
  },
  {
    id: 'maths_classe',
    domaine: 'maths',
    categorie: { fr: '➗ Mathématiques', en: '➗ Mathematics' },
    titreTableau: {
      fr: 'MATHÉMATIQUES : CALCULS & FORMES GÉOMÉTRIQUES',
      en: 'MATHEMATICS: CALCULATIONS & GEOMETRIC SHAPES',
    },
    pointsTableau: {
      fr: [
        '• Addition (+) : 5 mangues + 4 mangues = 9 mangues 🥭.',
        '• Soustraction (-) : 10 bonbons - 3 bonbons = 7 bonbons 🍬.',
        '• Multiplication (×) : 3 paquets de 5 crayons = 15 crayons ✏️.',
        '• Formes : Le Carré 🟧 (4 côtés égaux), le Triangle 🔺 (3 côtés), le Rond 🟣.',
      ],
      en: [
        '• Addition (+): 5 mangoes + 4 mangoes = 9 mangoes 🥭.',
        '• Subtraction (-): 10 candies - 3 candies = 7 candies 🍬.',
        '• Multiplication (×): 3 packs of 5 pencils = 15 pencils ✏️.',
        '• Shapes: Square 🟧 (4 equal sides), Triangle 🔺 (3 sides), Circle 🟣.',
      ],
    },
    dialogueKoffi: {
      fr: 'Les maths c’est facile ! Si tu as 5 billes et que ton ami t’en donne 4, tu comptes tout et ça fait 9 billes !',
      en: 'Math is easy! If you have 5 marbles and your friend gives you 4, count them all and you get 9 marbles!',
    },
    dialogueAya: {
      fr: 'Et regarde autour de toi : le tableau de la classe est un rectangle, et le ballon de foot est une sphère ronde !',
      en: 'And look around you: the classroom board is a rectangle, and a football is a round sphere!',
    },
  },
  {
    id: 'pays_monde',
    domaine: 'histoire_geo',
    categorie: { fr: '🌍 Pays & Capitales', en: '🌍 Countries & Capitals' },
    titreTableau: {
      fr: 'DÉCOUVERTE DU MONDE : LES PAYS & LEURS CAPITALES',
      en: 'WORLD DISCOVERY: COUNTRIES & THEIR CAPITALS',
    },
    pointsTableau: {
      fr: [
        '• Côte d’Ivoire 🇨🇮 ➔ Yamoussoukro | Ghana 🇬🇭 ➔ Accra.',
        '• Sénégal 🇸🇳 ➔ Dakar | Mali 🇲🇱 ➔ Bamako | Burkina Faso 🇧🇫 ➔ Ouagadougou.',
        '• France 🇫🇷 ➔ Paris | États-Unis 🇺🇸 ➔ Washington | Japon 🇯🇵 ➔ Tokyo.',
      ],
      en: [
        '• Côte d’Ivoire 🇨🇮 ➔ Yamoussoukro | Ghana 🇬🇭 ➔ Accra.',
        '• Senegal 🇸🇳 ➔ Dakar | Mali 🇲🇱 ➔ Bamako | Burkina Faso 🇧🇫 ➔ Ouagadougou.',
        '• France 🇫🇷 ➔ Paris | USA 🇺🇸 ➔ Washington | Japan 🇯🇵 ➔ Tokyo.',
      ],
    },
    dialogueKoffi: {
      fr: 'Voyageons dans le monde avec Dro ! Nos voisins en Afrique sont le Ghana (Accra), le Sénégal (Dakar) et le Mali (Bamako).',
      en: 'Let us travel the world with Dro! Our neighbors in Africa are Ghana (Accra), Senegal (Dakar), and Mali (Bamako).',
    },
    dialogueAya: {
      fr: 'Et avec Mahika, découvre la planète Terre : la France a pour capitale Paris, et le Japon a pour capitale Tokyo !',
      en: 'And with Mahika, discover planet Earth: France has Paris as its capital, and Japan has Tokyo!',
    },
  },
];

export const QUESTIONS_CHRONO_CLASSE: QuestionChrono[] = [
  // 1. HISTOIRE & GÉOGRAPHIE CI (30s)
  {
    id: 'hg1',
    domaine: 'histoire_geo',
    question: {
      fr: 'Quelle est la date de l’Indépendance de la Côte d’Ivoire ?',
      en: 'What is the Independence Day of Côte d’Ivoire?',
    },
    options: {
      fr: ['1er Janvier', '7 Août 1960', '25 Décembre', '15 Novembre'],
      en: ['January 1', 'August 7, 1960', 'December 25', 'November 15'],
    },
    bonneReponse: 1,
  },
  {
    id: 'hg2',
    domaine: 'histoire_geo',
    question: {
      fr: 'Quel est le chef-lieu de la région du Gbêkê ?',
      en: 'What is the capital of the Gbêkê region?',
    },
    options: {
      fr: ['Korhogo', 'Bouaké', 'Daloa', 'Man'],
      en: ['Korhogo', 'Bouaké', 'Daloa', 'Man'],
    },
    bonneReponse: 1,
  },
  {
    id: 'hg3',
    domaine: 'histoire_geo',
    question: {
      fr: 'Quel est le chef-lieu de la région du Tonkpi (Ouest) ?',
      en: 'What is the capital of the Tonkpi region (West)?',
    },
    options: {
      fr: ['Man', 'Abengourou', 'San-Pédro', 'Gagnoa'],
      en: ['Man', 'Abengourou', 'San-Pédro', 'Gagnoa'],
    },
    bonneReponse: 0,
  },
  {
    id: 'hg4',
    domaine: 'histoire_geo',
    question: {
      fr: 'Quelle est la capitale du Sénégal ?',
      en: 'What is the capital of Senegal?',
    },
    options: {
      fr: ['Accra', 'Bamako', 'Dakar 🇸🇳', 'Paris'],
      en: ['Accra', 'Bamako', 'Dakar 🇸🇳', 'Paris'],
    },
    bonneReponse: 2,
  },

  // 2. SCIENCES & BIOLOGIE (30s)
  {
    id: 'sc1',
    domaine: 'sciences',
    question: {
      fr: 'Quel organe bat dans notre poitrine pour faire circuler le sang ?',
      en: 'Which organ beats in our chest to pump blood?',
    },
    options: {
      fr: ['Le cerveau', 'Le cœur ❤️', 'L’estomac', 'Les oreilles'],
      en: ['The brain', 'The heart ❤️', 'The stomach', 'The ears'],
    },
    bonneReponse: 1,
  },
  {
    id: 'sc2',
    domaine: 'sciences',
    question: {
      fr: 'Que devient l’eau liquide quand on la met au congélateur (0°C) ?',
      en: 'What does liquid water become when placed in a freezer (0°C)?',
    },
    options: {
      fr: ['De la fumée', 'De la glace solide 🧊', 'Du sable', 'De l’huile'],
      en: ['Smoke', 'Solid ice 🧊', 'Sand', 'Oil'],
    },
    bonneReponse: 1,
  },
  {
    id: 'sc3',
    domaine: 'sciences',
    question: {
      fr: 'Quel animal terrestre est le symbole de la Côte d’Ivoire ?',
      en: 'Which land animal is the symbol of Côte d’Ivoire?',
    },
    options: {
      fr: ['Le Lion 🦁', 'L’Éléphant 🐘', 'La Tortue 🐢', 'Le Singe 🐵'],
      en: ['The Lion 🦁', 'The Elephant 🐘', 'The Turtle 🐢', 'The Monkey 🐵'],
    },
    bonneReponse: 1,
  },
  {
    id: 'sc4',
    domaine: 'sciences',
    question: {
      fr: 'Quelle source d’énergie naturelle éclaire la Terre le jour ?',
      en: 'Which natural energy source lights up the Earth during the day?',
    },
    options: {
      fr: ['La Lune 🌙', 'Le Soleil ☀️', 'Les nuages ☁️', 'Le vent 💨'],
      en: ['The Moon 🌙', 'The Sun ☀️', 'Clouds ☁️', 'Wind 💨'],
    },
    bonneReponse: 1,
  },

  // 3. MATHÉMATIQUES (30s)
  {
    id: 'ma1',
    domaine: 'maths',
    question: {
      fr: 'Combien font 6 mangues + 4 mangues ?',
      en: 'What is 6 mangoes + 4 mangoes?',
    },
    options: {
      fr: ['8 mangues', '10 mangues 🥭', '12 mangues', '9 mangues'],
      en: ['8 mangoes', '10 mangoes 🥭', '12 mangoes', '9 mangoes'],
    },
    bonneReponse: 1,
  },
  {
    id: 'ma2',
    domaine: 'maths',
    question: {
      fr: 'Combien de côtés a un triangle 🔺 ?',
      en: 'How many sides does a triangle 🔺 have?',
    },
    options: {
      fr: ['2 côtés', '3 côtés', '4 côtés', '5 côtés'],
      en: ['2 sides', '3 sides', '4 sides', '5 sides'],
    },
    bonneReponse: 1,
  },
  {
    id: 'ma3',
    domaine: 'maths',
    question: {
      fr: 'Combien font 10 bonbons - 3 bonbons ?',
      en: 'What is 10 candies - 3 candies?',
    },
    options: {
      fr: ['6 bonbons', '7 bonbons 🍬', '8 bonbons', '5 bonbons'],
      en: ['6 candies', '7 candies 🍬', '8 candies', '5 candies'],
    },
    bonneReponse: 1,
  },
  {
    id: 'ma4',
    domaine: 'maths',
    question: {
      fr: 'Combien font 3 × 5 (3 paquets de 5 crayons) ?',
      en: 'What is 3 × 5 (3 packs of 5 pencils)?',
    },
    options: {
      fr: ['10 crayons', '15 crayons ✏️', '20 crayons', '12 crayons'],
      en: ['10 pencils', '15 pencils ✏️', '20 pencils', '12 pencils'],
    },
    bonneReponse: 1,
  },
];
