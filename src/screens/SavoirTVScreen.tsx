import Feather from '@expo/vector-icons/Feather';
import { createAudioPlayer } from 'expo-audio';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

interface SceneTV {
  visuel: string;
  sousTitre: { fr: string; en: string };
  audioFr: any;
  audioEn: any;
}

interface EmissionTV {
  id: string;
  chaine: string;
  couleurFond: string;
  presentateur: 'Dro' | 'Mahika';
  titre: { fr: string; en: string };
  categorie: { fr: string; en: string };
  scenes: SceneTV[];
  quiz: {
    question: { fr: string; en: string };
    options: { fr: string[]; en: string[] };
    bonne: number;
  };
}

const MUSIQUE_FOND_TV = require('../../assets/chansons/melodie_ch1.wav');

const EMISSIONS_SAVOIR_TV: EmissionTV[] = [
  {
    id: 'tv_1',
    chaine: 'CH 01 • LECTURE (1 MIN)',
    couleurFond: '#4A148C',
    presentateur: 'Dro',
    titre: { fr: '🔤 L’Alphabet & La Lecture Magique', en: '🔤 Alphabet & Magic Reading' },
    categorie: { fr: 'Lire & Syllabes', en: 'Reading & Syllables' },
    scenes: [
      {
        visuel: '📺 👦🏾 👧🏾',
        sousTitre: {
          fr: 'Bienvenue sur SavoirCI Télévision ! Je suis Dro, apprenons à lire ensemble.',
          en: 'Welcome to SavoirCI Television! I am Dro, let us learn to read together.',
        },
        audioFr: require('../../assets/tv_audio/tv_1_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_1_s1_en.mp3'),
      },
      {
        visuel: '🅰️  🇪  🇮  🇴  🇺  🇾',
        sousTitre: {
          fr: 'Les 6 voyelles : A (Ananas), E (Éléphant), I (Igname), O (Orange), U (Usine), Y (Yamoussoukro).',
          en: 'The 6 vowels: A (Apple), E (Elephant), I (Island), O (Orange), U (Umbrella), Y (Yam).',
        },
        audioFr: require('../../assets/tv_audio/tv_1_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_1_s2_en.mp3'),
      },
      {
        visuel: 'BA • BE • BI • BO • BU',
        sousTitre: {
          fr: 'Marions B avec les voyelles : BA, BE, BI, BO, BU !',
          en: 'Combine B with vowels: BA, BE, BI, BO, BU!',
        },
        audioFr: require('../../assets/tv_audio/tv_1_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_1_s3_en.mp3'),
      },
      {
        visuel: '🍌 BA-NA-NE   •   👩🏾 MA-MAN',
        sousTitre: {
          fr: 'Lisons nos premiers mots : BA-NA-NE (Banane), MA-MAN (Maman), PA-PA (Papa) !',
          en: 'Read our first words: BA-NA-NA (Banana), MA-MA (Mama), PA-PA (Papa)!',
        },
        audioFr: require('../../assets/tv_audio/tv_1_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_1_s4_en.mp3'),
      },
      {
        visuel: '🎉 ⭐ 🏆',
        sousTitre: {
          fr: 'Bravo les amis ! Répondez au petit quiz ci-dessous pour gagner 5 étoiles !',
          en: 'Well done friends! Answer the short quiz below to earn 5 stars!',
        },
        audioFr: require('../../assets/tv_audio/tv_1_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_1_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Quelle syllabe commence le mot BANANE ?', en: 'Which syllable starts the word BANANA?' },
      options: { fr: ['BA', 'BO', 'BU'], en: ['BA', 'BO', 'BU'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_2',
    chaine: 'CH 02 • ÉCRITURE (1 MIN)',
    couleurFond: '#E65100',
    presentateur: 'Mahika',
    titre: { fr: '✍️ Apprendre à Bien Écrire & Tracer', en: '✍️ Learn to Write & Trace Neatly' },
    categorie: { fr: 'Écriture & Ardoise', en: 'Writing & Slate' },
    scenes: [
      {
        visuel: '👧🏾 ✏️ 📝',
        sousTitre: {
          fr: 'Bonjour les petits artistes ! C’est Mahika, apprenons à bien écrire.',
          en: 'Hello little artists! It is Mahika, let us learn to write neatly.',
        },
        audioFr: require('../../assets/tv_audio/tv_2_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_2_s1_en.mp3'),
      },
      {
        visuel: '🪑 ✍️ 🖐🏾',
        sousTitre: {
          fr: 'Assieds-toi bien droit et tiens ton crayon doucement entre le pouce et l’index.',
          en: 'Sit up straight and hold your pencil gently between thumb and index finger.',
        },
        audioFr: require('../../assets/tv_audio/tv_2_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_2_s2_en.mp3'),
      },
      {
        visuel: '🔺 ➔ 🅰️',
        sousTitre: {
          fr: 'Pour A majuscule : monte vers le sommet, redescends, puis trace le petit pont.',
          en: 'For uppercase A: go up to the peak, go down, then draw the middle bridge.',
        },
        audioFr: require('../../assets/tv_audio/tv_2_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_2_s3_en.mp3'),
      },
      {
        visuel: '⭕  O • C • G',
        sousTitre: {
          fr: 'Pour les lettres rondes (O, C, G), tourne doucement comme une belle roue.',
          en: 'For round letters (O, C, G), curve smoothly like a round wheel.',
        },
        audioFr: require('../../assets/tv_audio/tv_2_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_2_s4_en.mp3'),
      },
      {
        visuel: '🖤 🖍️ ⭐',
        sousTitre: {
          fr: 'Entraîne-toi chaque jour sur la vraie ardoise de SavoirCI !',
          en: 'Practice every day on the real SavoirCI slate!',
        },
        audioFr: require('../../assets/tv_audio/tv_2_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_2_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Comment doit-on tenir son crayon pour bien écrire ?', en: 'How should we hold a pencil?' },
      options: { fr: ['Entre le pouce et l’index', 'Avec le poing fermé', 'Avec deux mains'], en: ['Between thumb & index', 'Closed fist', 'Two hands'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_3',
    chaine: 'CH 03 • MATHS TV (1 MIN)',
    couleurFond: '#1565C0',
    presentateur: 'Dro',
    titre: { fr: '➗ Compter & Calculer en S’amusant', en: '➗ Counting & Math Fun' },
    categorie: { fr: 'Chiffres & Calculs', en: 'Numbers & Math' },
    scenes: [
      {
        visuel: '👦🏾 🔢 ➗',
        sousTitre: {
          fr: 'Place aux mathématiques sur SavoirCI TV ! Comptons pas à pas.',
          en: 'Time for mathematics on SavoirCI TV! Let us count step by step.',
        },
        audioFr: require('../../assets/tv_audio/tv_3_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_3_s1_en.mp3'),
      },
      {
        visuel: '1 • 2 • 3 • 4 • 5 ➔ 10',
        sousTitre: {
          fr: 'Comptons de 1 à 10 : un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix !',
          en: 'Count from 1 to 10: one, two, three, four, five, six, seven, eight, nine, ten!',
        },
        audioFr: require('../../assets/tv_audio/tv_3_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_3_s2_en.mp3'),
      },
      {
        visuel: '10 • 20 • 50 ➔ 💯',
        sousTitre: {
          fr: 'Par dizaines : 10, 20, 30, 40, 50, 60, 70, 80, 90 et 100 !',
          en: 'By tens: 10, 20, 30, 40, 50, 60, 70, 80, 90, and 100!',
        },
        audioFr: require('../../assets/tv_audio/tv_3_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_3_s3_en.mp3'),
      },
      {
        visuel: '5 🥭 + 5 🥭 = 10 🥭',
        sousTitre: {
          fr: 'Problème : 5 mangues le matin + 5 mangues le soir = 10 mangues !',
          en: 'Problem: 5 mangoes in the morning + 5 in the evening = 10 mangoes!',
        },
        audioFr: require('../../assets/tv_audio/tv_3_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_3_s4_en.mp3'),
      },
      {
        visuel: '🏆 ➕ ✖️ ⭐',
        sousTitre: {
          fr: 'Entraîne-toi dans le module Maths pour devenir un champion du calcul !',
          en: 'Practice in the Math module to become a calculation champion!',
        },
        audioFr: require('../../assets/tv_audio/tv_3_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_3_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Combien font 5 mangues + 5 mangues ?', en: 'How much is 5 mangoes + 5 mangoes?' },
      options: { fr: ['8 mangues', '10 mangues', '15 mangues'], en: ['8 mangoes', '10 mangoes', '15 mangoes'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_4',
    chaine: 'CH 04 • NATURE (1 MIN)',
    couleurFond: '#2E7D32',
    presentateur: 'Mahika',
    titre: { fr: '🦁 Les Animaux du Monde & de la Savane', en: '🦁 Animals of the World & Savanna' },
    categorie: { fr: 'Faune Mondiale', en: 'World Wildlife' },
    scenes: [
      {
        visuel: '🌍 🐾 👧🏾',
        sousTitre: {
          fr: 'Bienvenue dans le grand documentaire animalier de SavoirCI TV !',
          en: 'Welcome to the grand wildlife documentary on SavoirCI TV!',
        },
        audioFr: require('../../assets/tv_audio/tv_4_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_4_s1_en.mp3'),
      },
      {
        visuel: '🦁 🐘 🦒 🦍',
        sousTitre: {
          fr: 'En Afrique : le lion, l’éléphant, la girafe et le chimpanzé de forêt.',
          en: 'In Africa: the lion, elephant, giraffe, and forest chimpanzee.',
        },
        audioFr: require('../../assets/tv_audio/tv_4_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_4_s2_en.mp3'),
      },
      {
        visuel: '🌊 🐬 🐋',
        sousTitre: {
          fr: 'Dans l’océan : le dauphin joueur et la gigantesque baleine bleue.',
          en: 'In the ocean: the playful dolphin and the giant blue whale.',
        },
        audioFr: require('../../assets/tv_audio/tv_4_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_4_s3_en.mp3'),
      },
      {
        visuel: '🦘 ❄️ 🐧',
        sousTitre: {
          fr: 'En Australie bondit le kangourou, et sur la banquise marche le manchot.',
          en: 'In Australia hops the kangaroo, and on the ice walks the penguin.',
        },
        audioFr: require('../../assets/tv_audio/tv_4_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_4_s4_en.mp3'),
      },
      {
        visuel: '🌳 💚 🐘',
        sousTitre: {
          fr: 'Protégeons les forêts, les rivières et tous les animaux de la Terre !',
          en: 'Let us protect forests, rivers, and all animals on Earth!',
        },
        audioFr: require('../../assets/tv_audio/tv_4_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_4_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Où vit le manchot ?', en: 'Where does the penguin live?' },
      options: { fr: ['Dans le désert', 'Sur la banquise', 'Dans les arbres'], en: ['In the desert', 'On the ice', 'In trees'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_5',
    chaine: 'CH 05 • MONDE (1 MIN)',
    couleurFond: '#00838F',
    presentateur: 'Dro',
    titre: { fr: '🌍 Voyage autour des Pays & Grandes Villes', en: '🌍 Tour of Countries & Big Cities' },
    categorie: { fr: 'Pays & Villes', en: 'Countries & Cities' },
    scenes: [
      {
        visuel: '✈️ 🌍 👦🏾',
        sousTitre: {
          fr: 'Attachez vos ceintures ! SavoirCI TV décolle pour un tour du monde.',
          en: 'Fasten your seatbelts! SavoirCI TV is taking off for a world tour.',
        },
        audioFr: require('../../assets/tv_audio/tv_5_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_5_s1_en.mp3'),
      },
      {
        visuel: '🇨🇮 Abidjan • Yamoussoukro • Bouaké',
        sousTitre: {
          fr: 'En Côte d’Ivoire : Abidjan, Yamoussoukro, Bouaké et Abengourou.',
          en: 'In Côte d’Ivoire: Abidjan, Yamoussoukro, Bouaké, and Abengourou.',
        },
        audioFr: require('../../assets/tv_audio/tv_5_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_5_s2_en.mp3'),
      },
      {
        visuel: '🇸🇳 Dakar • 🇬🇭 Accra • 🇲🇱 Bamako',
        sousTitre: {
          fr: 'En Afrique de l’Ouest : Dakar, Accra, Bamako et Ouagadougou.',
          en: 'In West Africa: Dakar, Accra, Bamako, and Ouagadougou.',
        },
        audioFr: require('../../assets/tv_audio/tv_5_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_5_s3_en.mp3'),
      },
      {
        visuel: '🗼 Paris • 🗽 New York • 🏯 Tokyo',
        sousTitre: {
          fr: 'Sur les autres continents : Paris, New York et Tokyo !',
          en: 'On other continents: Paris, New York, and Tokyo!',
        },
        audioFr: require('../../assets/tv_audio/tv_5_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_5_s4_en.mp3'),
      },
      {
        visuel: '🗣️ 🇫🇷 🇬🇧 🤝',
        sousTitre: {
          fr: 'Apprendre le français et l’anglais te permet de te faire des amis partout !',
          en: 'Learning French and English helps you make friends everywhere!',
        },
        audioFr: require('../../assets/tv_audio/tv_5_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_5_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Laquelle de ces villes est surnommée la Perle des Lagunes ?', en: 'Which city is called the Pearl of Lagoons?' },
      options: { fr: ['Abidjan', 'Paris', 'Tokyo'], en: ['Abidjan', 'Paris', 'Tokyo'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_6',
    chaine: 'CH 06 • CÔTE D’IVOIRE (1 MIN)',
    couleurFond: '#009E60',
    presentateur: 'Mahika',
    titre: { fr: '🇨🇮 Histoire & Géographie de la Côte d’Ivoire', en: '🇨🇮 Côte d’Ivoire History & Geography' },
    categorie: { fr: 'Notre Pays CI', en: 'Our Country CI' },
    scenes: [
      {
        visuel: '🇨🇮 👧🏾 🏫',
        sousTitre: {
          fr: 'Bienvenue dans notre émission spéciale sur l’histoire et la géographie de la Côte d’Ivoire !',
          en: 'Welcome to our special show on the history and geography of Côte d’Ivoire!',
        },
        audioFr: require('../../assets/tv_audio/tv_6_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_6_s1_en.mp3'),
      },
      {
        visuel: '🟧 Orange  ⬜ Blanc  🟩 Vert',
        sousTitre: {
          fr: 'Notre drapeau : Orange pour la savane, Blanc pour la paix, Vert pour la forêt.',
          en: 'Our flag: Orange for savanna, White for peace, Green for forest.',
        },
        audioFr: require('../../assets/tv_audio/tv_6_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_6_s2_en.mp3'),
      },
      {
        visuel: '🌊 Bandama • Comoé • Sassandra • Cavally',
        sousTitre: {
          fr: 'Nos 4 grands fleuves : le Bandama, la Comoé, le Sassandra et le Cavally.',
          en: 'Our 4 great rivers: Bandama, Comoé, Sassandra, and Cavally.',
        },
        audioFr: require('../../assets/tv_audio/tv_6_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_6_s3_en.mp3'),
      },
      {
        visuel: '🍫 Cacao   •   🏛️ Basilique   •   🌳 Taï',
        sousTitre: {
          fr: '1er producteur mondial de cacao, la Basilique de Yamoussoukro et le Parc de Taï.',
          en: 'World #1 cocoa producer, Yamoussoukro Basilica, and Taï National Park.',
        },
        audioFr: require('../../assets/tv_audio/tv_6_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_6_s4_en.mp3'),
      },
      {
        visuel: '🇨🇮 Union • Discipline • Travail',
        sousTitre: {
          fr: 'Retiens notre devise : Union, Discipline, Travail ! Soyons fiers de notre pays !',
          en: 'Remember our motto: Unity, Discipline, Work! Let us be proud of our country!',
        },
        audioFr: require('../../assets/tv_audio/tv_6_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_6_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Quelle est la devise de la Côte d’Ivoire ?', en: 'What is the motto of Côte d’Ivoire?' },
      options: { fr: ['Union, Discipline, Travail', 'Paix et Joie', 'Force et Courage'], en: ['Unity, Discipline, Work', 'Peace and Joy', 'Strength and Courage'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_7',
    chaine: 'CH 07 • MÉTIERS (1 MIN)',
    couleurFond: '#6A1B9A',
    presentateur: 'Dro',
    titre: { fr: '👷🏾 Les Petits Métiers & Grandes Vocations', en: '👷🏾 Jobs & Future Careers' },
    categorie: { fr: 'Découverte Métiers', en: 'Career Discovery' },
    scenes: [
      {
        visuel: '👦🏾 👷🏾 🩺 👩🏾‍🏫',
        sousTitre: {
          fr: 'Quel métier exerceras-tu quand tu seras grand ? Découvrons les beaux métiers !',
          en: 'What job will you do when you grow up? Let us discover wonderful jobs!',
        },
        audioFr: require('../../assets/tv_audio/tv_7_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_7_s1_en.mp3'),
      },
      {
        visuel: '🏥 🩺 Docteur & Infirmière',
        sousTitre: {
          fr: 'À l’hôpital, le docteur et l’infirmière soignent les malades avec courage.',
          en: 'At the hospital, the doctor and nurse care for patients with courage.',
        },
        audioFr: require('../../assets/tv_audio/tv_7_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_7_s2_en.mp3'),
      },
      {
        visuel: '🏫 📚 Maître & Maîtresse',
        sousTitre: {
          fr: 'À l’école, le maître et la maîtresse apprennent aux enfants à lire et compter.',
          en: 'At school, teachers teach children how to read and count.',
        },
        audioFr: require('../../assets/tv_audio/tv_7_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_7_s3_en.mp3'),
      },
      {
        visuel: '🌾 🍫 Planteur   •   💻 Ingénieur',
        sousTitre: {
          fr: 'Le planteur cultive le cacao et le café, l’ingénieur crée des ponts et des applications.',
          en: 'The farmer grows cocoa and coffee, the engineer builds bridges and apps.',
        },
        audioFr: require('../../assets/tv_audio/tv_7_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_7_s4_en.mp3'),
      },
      {
        visuel: '🌟 🚀 Crois en tes rêves !',
        sousTitre: {
          fr: 'Chaque métier est noble quand on travaille avec sérieux et passion !',
          en: 'Every job is noble when we work with dedication and passion!',
        },
        audioFr: require('../../assets/tv_audio/tv_7_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_7_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Qui cultive le cacao et le café en Côte d’Ivoire ?', en: 'Who grows cocoa and coffee in Côte d’Ivoire?' },
      options: { fr: ['Le pilote', 'Le planteur', 'Le pompier'], en: ['Pilot', 'Farmer', 'Firefighter'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_8',
    chaine: 'CH 08 • CIVISME (1 MIN)',
    couleurFond: '#AD1457',
    presentateur: 'Mahika',
    titre: { fr: '🌟 Politesse, Hygiène & Bonnes Habitudes', en: '🌟 Manners, Hygiene & Good Habits' },
    categorie: { fr: 'Vivre Ensemble', en: 'Living Together' },
    scenes: [
      {
        visuel: '👧🏾 🤝 🌟',
        sousTitre: {
          fr: 'Pour terminer SavoirCI TV, révisons les règles d’or de la politesse et de la santé.',
          en: 'To conclude SavoirCI TV, let us review golden rules of manners and health.',
        },
        audioFr: require('../../assets/tv_audio/tv_8_s1_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_8_s1_en.mp3'),
      },
      {
        visuel: '☀️ 😊 Bonjour !',
        sousTitre: {
          fr: 'Le matin, dis toujours bonjour avec le sourire à tes parents et tes maîtres.',
          en: 'In the morning, always say good morning with a smile to parents and teachers.',
        },
        audioFr: require('../../assets/tv_audio/tv_8_s2_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_8_s2_en.mp3'),
      },
      {
        visuel: '💬 S’il te plaît • Merci • Pardon',
        sousTitre: {
          fr: 'N’oublie jamais les 3 mots magiques : S’il te plaît, Merci et Pardon !',
          en: 'Never forget the 3 magic words: Please, Thank you, and Sorry!',
        },
        audioFr: require('../../assets/tv_audio/tv_8_s3_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_8_s3_en.mp3'),
      },
      {
        visuel: '🧼 💧 Mains propres !',
        sousTitre: {
          fr: 'Avant chaque repas, lave-toi soigneusement les mains avec de l’eau et du savon.',
          en: 'Before every meal, wash your hands thoroughly with clean water and soap.',
        },
        audioFr: require('../../assets/tv_audio/tv_8_s4_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_8_s4_en.mp3'),
      },
      {
        visuel: '🏆 ⭐ 🎬',
        sousTitre: {
          fr: 'Félicitations ! Tu as regardé toute l’émission. Réponds au quiz ci-dessous !',
          en: 'Congratulations! You watched the whole show. Answer the quiz below!',
        },
        audioFr: require('../../assets/tv_audio/tv_8_s5_fr.mp3'),
        audioEn: require('../../assets/tv_audio/tv_8_s5_en.mp3'),
      },
    ],
    quiz: {
      question: { fr: 'Que faut-il faire avant de manger ?', en: 'What should you do before eating?' },
      options: { fr: ['Se laver les mains', 'Courir vite', 'Dormir'], en: ['Wash your hands', 'Run fast', 'Sleep'] },
      bonne: 0,
    },
  },
];
export default function SavoirTVScreen({ langue, onGagnerEtoiles }: Props) {
  const [indexChaine, setIndexChaine] = useState(0);
  const [enLecture, setEnLecture] = useState(false);
  const [indexScene, setIndexScene] = useState(0);
  const [choixQuiz, setChoixQuiz] = useState<number | null>(null);
  const [bravo, setBravo] = useState(false);

  const voixPlayerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);
  const musiquePlayerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);
  const actifRef = useRef(false);

  const floatAnim = useRef(new Animated.Value(0)).current;
  const decorScale = useRef(new Animated.Value(1)).current;

  const emission = EMISSIONS_SAVOIR_TV[indexChaine];
  const sceneActuelle = emission.scenes[indexScene] || emission.scenes[0];

  useEffect(() => {
    const boucle = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -8, duration: 850, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 850, useNativeDriver: true }),
      ])
    );
    boucle.start();
    return () => {
      boucle.stop();
      stopperTV();
    };
  }, []);

  useEffect(() => {
    if (!enLecture) return;
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(decorScale, { toValue: 1.08, duration: 600, useNativeDriver: true }),
        Animated.timing(decorScale, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [enLecture, indexScene]);

  const stopperTV = () => {
    actifRef.current = false;
    arreterVoixIA();
    if (voixPlayerRef.current) {
      try {
        voixPlayerRef.current.pause();
        voixPlayerRef.current.remove();
      } catch (e) {}
      voixPlayerRef.current = null;
    }
    if (musiquePlayerRef.current) {
      try {
        musiquePlayerRef.current.pause();
        musiquePlayerRef.current.remove();
      } catch (e) {}
      musiquePlayerRef.current = null;
    }
    setEnLecture(false);
  };

  const jouerSceneEnCascade = (idxEmission: number, numScene: number) => {
    if (!actifRef.current) return;
    const em = EMISSIONS_SAVOIR_TV[idxEmission];

    if (numScene >= em.scenes.length) {
      stopperTV();
      onGagnerEtoiles(5);
      return;
    }

    setIndexScene(numScene);
    const sc = em.scenes[numScene];

    try {
      if (voixPlayerRef.current) {
        voixPlayerRef.current.pause();
        voixPlayerRef.current.remove();
      }
      const p = createAudioPlayer(langue === 'fr' ? sc.audioFr : sc.audioEn);
      voixPlayerRef.current = p;
      p.addListener('playbackStatusUpdate', (st) => {
        if (st.didJustFinish && actifRef.current) {
          p.remove();
          setTimeout(() => {
            jouerSceneEnCascade(idxEmission, numScene + 1);
          }, 550);
        }
      });
      p.play();
    } catch (e) {
      stopperTV();
    }
  };

  const lancerEmission = (idx = indexChaine) => {
    stopperTV();
    actifRef.current = true;
    setEnLecture(true);

    try {
      const mus = createAudioPlayer(MUSIQUE_FOND_TV);
      mus.loop = true;
      mus.volume = 0.14;
      musiquePlayerRef.current = mus;
      mus.play();
    } catch (e) {}

    jouerSceneEnCascade(idx, 0);
  };

  const changerChaine = (idx: number) => {
    setIndexChaine(idx);
    setIndexScene(0);
    setChoixQuiz(null);
    setBravo(false);
    lancerEmission(idx);
  };

  const validerQuizTV = (idxOpt: number) => {
    if (choixQuiz !== null) return;
    setChoixQuiz(idxOpt);
    if (idxOpt === emission.quiz.bonne) {
      setBravo(true);
      onGagnerEtoiles(5);
      jouerVoixIA('bravo_mahika', langue, 'Bravo! You watched SavoirCI TV well!', () => setBravo(false));
    } else {
      jouerVoixIA('essaie_encore', langue, 'Watch the episode again and retry!', () => setChoixQuiz(null));
    }
  };

  const progressionPct = Math.round(((indexScene + 1) / emission.scenes.length) * 100);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* EN-TÊTE SAVOIRCI TV */}
      <View style={styles.tvHeaderBanner}>
        <Text style={styles.tvLogo}>
          📺 SavoirCI TV • {langue === 'fr' ? 'Émissions Éducatives (1 min)' : 'Educational Shows (1 min)'}
        </Text>
        <Text style={styles.tvSub}>
          {langue === 'fr'
            ? 'Avec musique de fond, Dro & Mahika animés et 5 chapitres par film'
            : 'With background music, animated Dro & Mahika, and 5 chapters per show'}
        </Text>
      </View>

      {/* ÉCRAN DE TÉLÉVISION DESSIN ANIMÉ */}
      <View style={styles.tvCabinet}>
        <View style={[styles.tvScreen, { backgroundColor: emission.couleurFond }]}>
          <View style={styles.screenTopHud}>
            <View style={styles.livePill}>
              <View style={[styles.liveDot, { backgroundColor: enLecture ? '#FF1744' : '#FFD600' }]} />
              <Text style={styles.liveText}>
                {enLecture ? `SCÈNE ${indexScene + 1}/5` : 'PRÊT'}
              </Text>
            </View>
            <Text style={styles.channelCode}>{emission.chaine}</Text>
          </View>

          {/* SCÈNE ANIMÉE : DÉCOR + PRÉSENTATEURS 3D */}
          <View style={styles.stageRow}>
            <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
              <PersonnageAnime
                personnage={emission.presentateur}
                enTrainDeParler={enLecture}
                applaudit={bravo}
                taille="petit"
              />
            </Animated.View>

            <Animated.View style={[styles.cartoonCenterBox, { transform: [{ scale: decorScale }] }]}>
              <Text style={styles.cartoonBigEmoji}>{sceneActuelle.visuel}</Text>
              <View style={styles.scenesDotsRow}>
                {emission.scenes.map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.sceneDot,
                      i === indexScene && { backgroundColor: '#FFD600', width: 16 },
                    ]}
                  />
                ))}
              </View>
            </Animated.View>

            <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
              <Image
                source={require('../../assets/enfants_3d.jpg')}
                style={styles.miniStudio3D}
                resizeMode="cover"
              />
            </Animated.View>
          </View>

          {/* SOUS-TITRES SYNCHRONISÉS */}
          <View style={styles.subtitleBox}>
            <Text style={styles.subtitleText}>{sceneActuelle.sousTitre[langue]}</Text>
          </View>

          {/* BARRE DE PROGRESSION VIDÉO */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressionPct}%` }]} />
          </View>
        </View>

        {/* BOUTONS LECTURE / STOP */}
        <View style={styles.tvControlsRow}>
          <TouchableOpacity
            style={[styles.tvActionBtn, { backgroundColor: enLecture ? '#D84315' : '#009E60' }]}
            onPress={() => (enLecture ? stopperTV() : lancerEmission(indexChaine))}
          >
            <Feather name={enLecture ? 'square' : 'play'} size={18} color="#FFFFFF" />
            <Text style={styles.tvActionText}>
              {enLecture
                ? langue === 'fr' ? 'Arrêter le film' : 'Stop Movie'
                : langue === 'fr' ? 'Regarder l’émission (1 min)' : 'Watch Episode (1 min)'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tvActionBtn, { backgroundColor: '#6A1B9A', flex: 0.5 }]}
            onPress={() => changerChaine((indexChaine + 1) % EMISSIONS_SAVOIR_TV.length)}
          >
            <Feather name="skip-forward" size={18} color="#FFFFFF" />
            <Text style={styles.tvActionText}>{langue === 'fr' ? 'Suivant' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* TÉLÉCOMMANDE DES 8 CHAÎNES */}
      <Text style={styles.remoteTitle}>
        {langue === 'fr' ? '🎛️ Programme Télévisé (8 Émissions) :' : '🎛️ TV Guide (8 Episodes):'}
      </Text>
      <View style={styles.channelsGrid}>
        {EMISSIONS_SAVOIR_TV.map((item, idx) => {
          const active = idx === indexChaine;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.channelCard, active && { borderColor: '#F77F00', backgroundColor: '#FFF3E0' }]}
              onPress={() => changerChaine(idx)}
            >
              <Text style={styles.channelEmoji}>{item.scenes[1].visuel.split(' ')[0]}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.channelName} numberOfLines={1}>{item.titre[langue]}</Text>
                <Text style={styles.channelCat}>{item.categorie[langue]} • ~1 min</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* MINI-QUIZ DE L'ÉMISSION (+5 ÉTOILES) */}
      <View style={styles.quizBox}>
        <Text style={styles.quizTitle}>🎯 {emission.quiz.question[langue]}</Text>
        <View style={{ gap: 8, marginTop: 10 }}>
          {emission.quiz.options[langue].map((opt, idx) => {
            const sel = choixQuiz === idx;
            const ok = idx === emission.quiz.bonne;
            return (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.quizOpt,
                  sel && { backgroundColor: ok ? '#2E7D32' : '#C62828', borderColor: ok ? '#2E7D32' : '#C62828' },
                ]}
                onPress={() => validerQuizTV(idx)}
              >
                <Text style={[styles.quizOptText, sel && { color: '#FFFFFF' }]}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
scrollContent: { padding: 14, paddingBottom: 40, gap: 12 },
tvHeaderBanner: {
backgroundColor: '#4A148C',
borderRadius: 16,
padding: 12,
alignItems: 'center',
},
tvLogo: { color: '#FFD600', fontSize: 15.5, fontWeight: 'bold' },
tvSub: { color: '#FFFFFF', fontSize: 11.5, marginTop: 2, textAlign: 'center' },
tvCabinet: {
backgroundColor: '#212121',
borderRadius: 24,
padding: 12,
borderWidth: 3,
borderColor: '#F77F00',
},
tvScreen: {
borderRadius: 16,
padding: 12,
minHeight: 245,
justifyContent: 'space-between',
},
screenTopHud: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
livePill: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: 'rgba(0,0,0,0.45)',
paddingHorizontal: 8,
paddingVertical: 3,
borderRadius: 10,
gap: 5,
},
liveDot: { width: 8, height: 8, borderRadius: 4 },
liveText: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
channelCode: { color: '#FFE082', fontSize: 11, fontWeight: 'bold' },
stageRow: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
marginVertical: 10,
gap: 6,
},
cartoonCenterBox: {
flex: 1,
backgroundColor: 'rgba(255,255,255,0.2)',
borderRadius: 16,
padding: 10,
alignItems: 'center',
justifyContent: 'center',
},
cartoonBigEmoji: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
scenesDotsRow: { flexDirection: 'row', gap: 5, marginTop: 8 },
sceneDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.45)' },
miniStudio3D: {
width: 62,
height: 76,
borderRadius: 12,
borderWidth: 1.5,
borderColor: '#FFD600',
},
subtitleBox: {
backgroundColor: 'rgba(0,0,0,0.6)',
borderRadius: 10,
padding: 9,
},
subtitleText: { color: '#FFFFFF', fontSize: 12.5, lineHeight: 18, textAlign: 'center', fontWeight: '600' },
progressTrack: {
height: 6,
backgroundColor: 'rgba(255,255,255,0.25)',
borderRadius: 3,
marginTop: 8,
overflow: 'hidden',
},
progressFill: { height: '100%', backgroundColor: '#FFD600' },
tvControlsRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
tvActionBtn: {
flex: 1,
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',
gap: 6,
paddingVertical: 11,
borderRadius: 12,
},
tvActionText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
remoteTitle: { fontSize: 14.5, fontWeight: 'bold', color: '#4A148C', marginTop: 4 },
channelsGrid: { gap: 8 },
channelCard: {
backgroundColor: '#FFFFFF',
borderRadius: 14,
padding: 10,
flexDirection: 'row',
alignItems: 'center',
gap: 10,
borderWidth: 1.5,
borderColor: '#E1BEE7',
},
channelEmoji: { fontSize: 24 },
channelName: { fontSize: 13, fontWeight: 'bold', color: '#212529' },
channelCat: { fontSize: 11, color: '#6A1B9A' },
quizBox: {
backgroundColor: '#FFFFFF',
borderRadius: 16,
padding: 14,
borderWidth: 1.5,
borderColor: '#CE93D8',
},
quizTitle: { fontSize: 13.5, fontWeight: 'bold', color: '#4A148C' },
quizOpt: {
backgroundColor: '#F3E5F5',
borderRadius: 12,
padding: 11,
borderWidth: 1,
borderColor: '#CE93D8',
},
quizOptText: { fontSize: 13, fontWeight: '600', color: '#4A148C', textAlign: 'center' },
});