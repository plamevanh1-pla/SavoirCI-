 export type Langue = 'fr' | 'en';
export type PublicCible = 'enfants' | 'adultes';
export type CategorieSavoir =
  | 'sagesse'
  | 'sante'
  | 'ecole'
  | 'innovation'
  | 'finance'
  | 'civisme';

export interface SavoirItem {
  id: string;
  publicCible: PublicCible;
  categorie: CategorieSavoir;
  icone: string;
  titre: { fr: string; en: string };
  resume: { fr: string; en: string };
  explication: { fr: string; en: string };
  actionPratique: { fr: string; en: string };
}

export interface QuestionQuiz {
  id: string;
  matiere: 'histoire' | 'geographie' | 'lettres' | 'maths';
  question: { fr: string; en: string };
  options: { fr: string[]; en: string[] };
  bonneReponse: number;
  explication: { fr: string; en: string };
}

export const SAVOIR_DATA: SavoirItem[] = [
  {
    id: 'enf-1',
    publicCible: 'enfants',
    categorie: 'ecole',
    icone: '📚',
    titre: {
      fr: 'Lire 15 minutes chaque jour avec papa ou maman',
      en: 'Read 15 minutes every day with mom or dad',
    },
    resume: {
      fr: 'La lecture quotidienne développe l’imagination et facilite la réussite à l’école.',
      en: 'Daily reading builds imagination and helps children succeed at school.',
    },
    explication: {
      fr: 'Comme Dro et Mahika, un enfant qui lit et révise 15 minutes chaque soir comprend mieux ses leçons et enrichit son vocabulaire.',
      en: 'Just like Dro and Mahika, a child who reads and reviews 15 minutes each evening understands lessons better and grows their vocabulary.',
    },
    actionPratique: {
      fr: 'Choisis une lettre ou une histoire dans SavoirCI et lis-la à voix haute aujourd’hui.',
      en: 'Pick a letter or story in SavoirCI and read it out loud today.',
    },
  },
  {
    id: 'enf-2',
    publicCible: 'enfants',
    categorie: 'sagesse',
    icone: '🤝',
    titre: {
      fr: 'Dire bonjour et respecter ses aînés',
      en: 'Say hello and respect elders',
    },
    resume: {
      fr: 'La politesse est la première richesse de notre culture ivoirienne.',
      en: 'Politeness is the first treasure of our Ivorian culture.',
    },
    explication: {
      fr: 'En Côte d’Ivoire, saluer ses parents, ses enseignants et ses voisins le matin apporte la paix et la bénédiction dans la famille.',
      en: 'In Côte d’Ivoire, greeting parents, teachers, and neighbors in the morning brings peace and blessings to the family.',
    },
    actionPratique: {
      fr: 'Dis « Bonjour » avec un grand sourire à trois personnes aujourd’hui.',
      en: 'Say "Good morning" with a big smile to three people today.',
    },
  },
  {
    id: 'enf-3',
    publicCible: 'enfants',
    categorie: 'sante',
    icone: '🧼',
    titre: {
      fr: 'Se laver les mains avant de manger',
      en: 'Wash your hands before eating',
    },
    resume: {
      fr: 'Des mains propres protègent contre les microbes et gardent en bonne santé.',
      en: 'Clean hands protect against germs and keep you healthy.',
    },
    explication: {
      fr: 'Après avoir joué dehors ou avant chaque repas, frotte bien tes mains avec de l’eau propre et du savon pendant 20 secondes.',
      en: 'After playing outside or before every meal, scrub your hands well with clean water and soap for 20 seconds.',
    },
    actionPratique: {
      fr: 'Lave-toi les mains au savon avant le prochain repas.',
      en: 'Wash your hands with soap before your next meal.',
    },
  },
  {
    id: 'enf-4',
    publicCible: 'enfants',
    categorie: 'civisme',
    icone: '🌱',
    titre: {
      fr: 'Protéger les arbres et garder la cour propre',
      en: 'Protect trees and keep the yard clean',
    },
    resume: {
      fr: 'La nature et les animaux ont besoin de notre respect pour vivre.',
      en: 'Nature and animals need our respect to thrive.',
    },
    explication: {
      fr: 'Ne jette jamais de plastique par terre et arrose les jeunes plantes autour de la maison ou de l’école.',
      en: 'Never throw plastic on the ground and water young plants around home or school.',
    },
    actionPratique: {
      fr: 'Ramasse un papier ou un sachet et mets-le dans la poubelle.',
      en: 'Pick up a piece of paper or plastic and put it in the trash bin.',
    },
  },
  {
    id: 'adu-1',
    publicCible: 'adultes',
    categorie: 'ecole',
    icone: '👨‍👩‍👧‍👦',
    titre: {
      fr: 'Accompagner son enfant avec patience et encouragement',
      en: 'Guide your child with patience and encouragement',
    },
    resume: {
      fr: 'Féliciter les petits progrès donne confiance à l’enfant.',
      en: 'Praising small progress builds a child’s confidence.',
    },
    explication: {
      fr: 'Chaque enfant apprend à son rythme. Encourager ses efforts sur l’ardoise ou dans les exercices de sciences renforce son goût d’apprendre.',
      en: 'Every child learns at their own pace. Encouraging their efforts on the board or in science exercises strengthens their love of learning.',
    },
    actionPratique: {
      fr: 'Félicite ton enfant après chaque série d’exercices réussie aujourd’hui.',
      en: 'Praise your child after every completed set of exercises today.',
    },
  },
  {
    id: 'adu-2',
    publicCible: 'adultes',
    categorie: 'innovation',
    icone: '☀️',
    titre: {
      fr: 'Initier les enfants à la science et au numérique utile',
      en: 'Introduce children to science and useful technology',
    },
    resume: {
      fr: 'Le téléphone peut devenir une véritable salle de classe à la maison.',
      en: 'A smartphone can become a true classroom at home.',
    },
    explication: {
      fr: 'Utiliser des applications éducatives ivoiriennes permet aux enfants de maîtriser la lecture, le calcul et la culture de leur pays.',
      en: 'Using Ivorian educational apps helps children master reading, math, and the culture of their country.',
    },
    actionPratique: {
      fr: 'Consacre 15 minutes ce soir à réviser une leçon du tableau avec ton enfant.',
      en: 'Spend 15 minutes tonight reviewing a board lesson with your child.',
    },
  },
];
export const QUESTIONS_QUIZ: QuestionQuiz[] = [
  {
    id: 'q1',
    matiere: 'histoire',
    question: {
      fr: 'Quelle est la date de la fête nationale (Indépendance) de la Côte d’Ivoire ?',
      en: 'What is the National Independence Day of Côte d’Ivoire?',
    },
    options: {
      fr: ['1er Janvier', '7 Août 1960', '25 Décembre', '15 Novembre'],
      en: ['January 1', 'August 7, 1960', 'December 25', 'November 15'],
    },
    bonneReponse: 1,
    explication: {
      fr: 'La Côte d’Ivoire célèbre son indépendance chaque 7 août depuis 1960.',
      en: 'Côte d’Ivoire celebrates its independence every August 7 since 1960.',
    },
  },
  {
    id: 'q2',
    matiere: 'geographie',
    question: {
      fr: 'Quelle est la capitale politique de la Côte d’Ivoire ?',
      en: 'What is the political capital of Côte d’Ivoire?',
    },
    options: {
      fr: ['Bouaké', 'Abidjan', 'Yamoussoukro', 'Korhogo'],
      en: ['Bouaké', 'Abidjan', 'Yamoussoukro', 'Korhogo'],
    },
    bonneReponse: 2,
    explication: {
      fr: 'Yamoussoukro est la capitale politique et administrative, tandis qu’Abidjan est la capitale économique.',
      en: 'Yamoussoukro is the political capital, while Abidjan is the economic capital.',
    },
  },
  {
    id: 'q3',
    matiere: 'lettres',
    question: {
      fr: 'Quelle est la première lettre de l’alphabet ?',
      en: 'What is the first letter of the alphabet?',
    },
    options: {
      fr: ['B', 'A', 'C', 'D'],
      en: ['B', 'A', 'C', 'D'],
    },
    bonneReponse: 1,
    explication: {
      fr: 'La lettre A est la première lettre de l’alphabet, comme dans Ananas 🍍 !',
      en: 'The letter A is the first letter of the alphabet, as in Apple 🍎!',
    },
  },
  {
    id: 'q4',
    matiere: 'maths',
    question: {
      fr: 'Combien font 5 mangues + 3 mangues ?',
      en: 'What is 5 mangoes + 3 mangoes?',
    },
    options: {
      fr: ['7 mangues', '8 mangues', '9 mangues', '6 mangues'],
      en: ['7 mangoes', '8 mangoes', '9 mangoes', '6 mangoes'],
    },
    bonneReponse: 1,
    explication: {
      fr: '5 + 3 = 8 mangues au total !',
      en: '5 + 3 = 8 mangoes in total!',
    },
  },
];
