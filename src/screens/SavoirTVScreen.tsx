import Feather from '@expo/vector-icons/Feather';
import { createAudioPlayer } from 'expo-audio';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

interface EmissionTV {
  id: string;
  chaine: string;
  couleurFond: string;
  presentateur: 'Dro' | 'Mahika';
  titre: { fr: string; en: string };
  categorie: { fr: string; en: string };
  decors: string[];
  texte: { fr: string; en: string };
  audioFr: any;
  audioEn: any;
  quiz: {
    question: { fr: string; en: string };
    options: { fr: string[]; en: string[] };
    bonne: number;
  };
}

const EMISSIONS_SAVOIR_TV: EmissionTV[] = [
  {
    id: 'tv_1',
    chaine: 'CH 01 • LECTURE',
    couleurFond: '#4A148C',
    presentateur: 'Dro',
    titre: { fr: '🔤 L’Alphabet & La Lecture Magique', en: '🔤 Alphabet & Magic Reading' },
    categorie: { fr: 'Lire & Syllabes', en: 'Reading & Syllables' },
    decors: ['🅰️', '🇪', '🇮', '🇴', '🇺', '🍌', '🍍'],
    texte: {
      fr: 'Bienvenue sur SavoirCI Télévision ! Apprenons à lire avec les voyelles A, E, I, O, U et les syllabes BA, BE, BI, BO, BU comme BANANE et ANANAS !',
      en: 'Welcome to SavoirCI Television! Let us read with vowels A, E, I, O, U and syllables BA, BE, BI, BO, BU like BANANA and PINEAPPLE!',
    },
    audioFr: require('../../assets/tv_audio/tv_1_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_1_en.mp3'),
    quiz: {
      question: { fr: 'Quelle syllabe commence le mot BANANE ?', en: 'Which syllable starts the word BANANA?' },
      options: { fr: ['BA', 'BO', 'BU'], en: ['BA', 'BO', 'BU'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_2',
    chaine: 'CH 02 • ÉCRITURE',
    couleurFond: '#E65100',
    presentateur: 'Mahika',
    titre: { fr: '✍️ Apprendre à Bien Écrire & Tracer', en: '✍️ Learn to Write & Trace Neatly' },
    categorie: { fr: 'Écriture & Ardoise', en: 'Writing & Slate' },
    decors: ['✏️', '📝', '⭕', '📏', '🅰️', '🏫'],
    texte: {
      fr: 'Tiens bien ton crayon, trace de haut en bas pour les lignes droites et tourne doucement pour les belles lettres rondes comme O et A !',
      en: 'Hold your pencil well, trace from top to bottom for straight lines, and curve gently for round letters like O and A!',
    },
    audioFr: require('../../assets/tv_audio/tv_2_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_2_en.mp3'),
    quiz: {
      question: { fr: 'Dans quel sens trace-t-on une ligne verticale ?', en: 'Which way do we trace a vertical line?' },
      options: { fr: ['De haut en bas', 'En zigzag', 'En cercle'], en: ['Top to bottom', 'Zigzag', 'Circle'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_3',
    chaine: 'CH 03 • MATHS TV',
    couleurFond: '#1565C0',
    presentateur: 'Dro',
    titre: { fr: '➗ Compter & Calculer en S’amusant', en: '➗ Counting & Math Fun' },
    categorie: { fr: 'Chiffres & Calculs', en: 'Numbers & Math' },
    decors: ['🔟', '2️⃣0️⃣', '5️⃣0️⃣', '💯', '🥭', '➕'],
    texte: {
      fr: 'Comptons ensemble de 10 en 10 : 10, 20, 30, 40, 50 jusqu’à 100 ! Et 5 mangues plus 5 mangues font 10 délicieuses mangues !',
      en: 'Let us count by tens: 10, 20, 30, 40, 50 up to 100! And 5 mangoes plus 5 mangoes equal 10 delicious mangoes!',
    },
    audioFr: require('../../assets/tv_audio/tv_3_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_3_en.mp3'),
    quiz: {
      question: { fr: 'Combien font 5 mangues + 5 mangues ?', en: 'How much is 5 mangoes + 5 mangoes?' },
      options: { fr: ['8 mangues', '10 mangues', '15 mangues'], en: ['8 mangoes', '10 mangoes', '15 mangoes'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_4',
    chaine: 'CH 04 • NATURE',
    couleurFond: '#2E7D32',
    presentateur: 'Mahika',
    titre: { fr: '🦁 Les Animaux du Monde & de la Savane', en: '🦁 Animals of the World & Savanna' },
    categorie: { fr: 'Faune Mondiale', en: 'World Wildlife' },
    decors: ['🦁', '🐘', '🐬', '🐋', '🦘', '🐧'],
    texte: {
      fr: 'En Afrique vivent le lion et l’éléphant. Dans l’océan nagent le dauphin et la baleine. En Australie saute le kangourou, et sur la banquise marche le manchot !',
      en: 'In Africa live the lion and the elephant. In the ocean swim the dolphin and whale. In Australia jumps the kangaroo, and on the ice walks the penguin!',
    },
    audioFr: require('../../assets/tv_audio/tv_4_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_4_en.mp3'),
    quiz: {
      question: { fr: 'Où vit le manchot ?', en: 'Where does the penguin live?' },
      options: { fr: ['Dans le désert', 'Sur la banquise', 'Dans les arbres'], en: ['In the desert', 'On the ice', 'In trees'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_5',
    chaine: 'CH 05 • MONDE',
    couleurFond: '#00838F',
    presentateur: 'Dro',
    titre: { fr: '🌍 Voyage autour des Pays & Grandes Villes', en: '🌍 Tour of Countries & Big Cities' },
    categorie: { fr: 'Pays & Villes', en: 'Countries & Cities' },
    decors: ['🌍', '🇨🇮', '✈️', '🏙️', '🗼', '🗽'],
    texte: {
      fr: 'En Côte d’Ivoire, nous avons Abidjan, Yamoussoukro, Bouaké et Abengourou. Découvrons aussi Paris, Dakar, Accra, Tokyo et New York !',
      en: 'In Côte d’Ivoire, we have Abidjan, Yamoussoukro, Bouaké, and Abengourou. Let us also discover Paris, Dakar, Accra, Tokyo, and New York!',
    },
    audioFr: require('../../assets/tv_audio/tv_5_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_5_en.mp3'),
    quiz: {
      question: { fr: 'Laquelle de ces villes est surnommée la Perle des Lagunes ?', en: 'Which city is called the Pearl of Lagoons?' },
      options: { fr: ['Abidjan', 'Paris', 'Tokyo'], en: ['Abidjan', 'Paris', 'Tokyo'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_6',
    chaine: 'CH 06 • CÔTE D’IVOIRE',
    couleurFond: '#009E60',
    presentateur: 'Mahika',
    titre: { fr: '🇨🇮 Histoire & Géographie de la Côte d’Ivoire', en: '🇨🇮 Côte d’Ivoire History & Geography' },
    categorie: { fr: 'Notre Pays CI', en: 'Our Country CI' },
    decors: ['🇨🇮', '🏞️', '🏛️', '🌳', '🌊', '🍫'],
    texte: {
      fr: 'Notre drapeau est Orange, Blanc et Vert. Nos grands fleuves sont le Bandama, la Comoé, le Sassandra et le Cavally. Devise : Union, Discipline, Travail !',
      en: 'Our flag is Orange, White, and Green. Our great rivers are Bandama, Comoé, Sassandra, and Cavally. Motto: Unity, Discipline, Work!',
    },
    audioFr: require('../../assets/tv_audio/tv_6_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_6_en.mp3'),
    quiz: {
      question: { fr: 'Quelle est la devise de la Côte d’Ivoire ?', en: 'What is the motto of Côte d’Ivoire?' },
      options: { fr: ['Union, Discipline, Travail', 'Paix et Joie', 'Force et Courage'], en: ['Unity, Discipline, Work', 'Peace and Joy', 'Strength and Courage'] },
      bonne: 0,
    },
  },
  {
    id: 'tv_7',
    chaine: 'CH 07 • MÉTIERS',
    couleurFond: '#6A1B9A',
    presentateur: 'Dro',
    titre: { fr: '👷🏾 Les Petits Métiers & Grandes Vocations', en: '👷🏾 Jobs & Future Careers' },
    categorie: { fr: 'Découverte Métiers', en: 'Career Discovery' },
    decors: ['🩺', '👩🏾‍🏫', '🌾', '💻', '🚒', '✈️'],
    texte: {
      fr: 'Le docteur soigne les malades, le maître enseigne à l’école, le planteur cultive le bon cacao et le café, et l’ingénieur construit des ponts et des applications !',
      en: 'The doctor heals patients, the teacher teaches at school, the farmer grows delicious cocoa and coffee, and the engineer builds bridges and apps!',
    },
    audioFr: require('../../assets/tv_audio/tv_7_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_7_en.mp3'),
    quiz: {
      question: { fr: 'Qui cultive le cacao et le café en Côte d’Ivoire ?', en: 'Who grows cocoa and coffee in Côte d’Ivoire?' },
      options: { fr: ['Le pilote', 'Le planteur', 'Le pompier'], en: ['Pilot', 'Farmer', 'Firefighter'] },
      bonne: 1,
    },
  },
  {
    id: 'tv_8',
    chaine: 'CH 08 • CIVISME',
    couleurFond: '#AD1457',
    presentateur: 'Mahika',
    titre: { fr: '🌟 Politesse, Hygiène & Bonnes Habitudes', en: '🌟 Manners, Hygiene & Good Habits' },
    categorie: { fr: 'Vivre Ensemble', en: 'Living Together' },
    decors: ['🤝', '🧼', '💧', '🌱', '❤️', '⭐'],
    texte: {
      fr: 'Dis toujours bonjour, merci et pardon, lave-toi les mains avant de manger, et protège les arbres et les animaux de notre planète !',
      en: 'Always say hello, thank you, and please, wash your hands before eating, and protect the trees and animals of our planet!',
    },
    audioFr: require('../../assets/tv_audio/tv_8_fr.mp3'),
    audioEn: require('../../assets/tv_audio/tv_8_en.mp3'),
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
  const [indexDecor, setIndexDecor] = useState(0);
  const [progression, setProgression] = useState(0);
  const [choixQuiz, setChoixQuiz] = useState<number | null>(null);
  const [bravo, setBravo] = useState(false);

  const playerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);
  const floatAnim = useRef(new Animated.Value(0)).current;
  const decorScale = useRef(new Animated.Value(1)).current;

  const emission = EMISSIONS_SAVOIR_TV[indexChaine];

  useEffect(() => {
    const boucle = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -8, duration: 900, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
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
    const animScene = setInterval(() => {
      setIndexDecor((prev) => (prev + 1) % emission.decors.length);
      setProgression((prev) => Math.min(100, prev + 8));
      Animated.sequence([
        Animated.timing(decorScale, { toValue: 1.25, duration: 300, useNativeDriver: true }),
        Animated.timing(decorScale, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    }, 1100);
    return () => clearInterval(animScene);
  }, [enLecture, indexChaine]);

  const stopperTV = () => {
    arreterVoixIA();
    if (playerRef.current) {
      try {
        playerRef.current.pause();
        playerRef.current.remove();
      } catch (e) {}
      playerRef.current = null;
    }
    setEnLecture(false);
  };

  const lancerEmission = (idx = indexChaine) => {
    stopperTV();
    const em = EMISSIONS_SAVOIR_TV[idx];
    setProgression(5);
    setIndexDecor(0);
    setEnLecture(true);

    try {
      const source = langue === 'fr' ? em.audioFr : em.audioEn;
      const p = createAudioPlayer(source);
      playerRef.current = p;
      p.addListener('playbackStatusUpdate', (st) => {
        if (st.didJustFinish) {
          setEnLecture(false);
          setProgression(100);
          p.remove();
        }
      });
      p.play();
    } catch (e) {
      setEnLecture(false);
    }
  };

  const changerChaine = (idx: number) => {
    setIndexChaine(idx);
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

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* EN-TÊTE SAVOIRCI TV */}
      <View style={styles.tvHeaderBanner}>
        <Text style={styles.tvLogo}>📺 SavoirCI TV • {langue === 'fr' ? 'Dessins Animés Éducatifs' : 'Educational Cartoons'}</Text>
        <Text style={styles.tvSub}>
          {langue === 'fr' ? '8 chaînes animées avec Dro & Mahika' : '8 animated channels with Dro & Mahika'}
        </Text>
      </View>

      {/* ÉCRAN DE TÉLÉVISION DESSIN ANIMÉ */}
      <View style={styles.tvCabinet}>
        <View style={[styles.tvScreen, { backgroundColor: emission.couleurFond }]}>
          {/* BANDEAU CHAÎNE & LIVE */}
          <View style={styles.screenTopHud}>
            <View style={styles.livePill}>
              <View style={[styles.liveDot, { backgroundColor: enLecture ? '#FF1744' : '#FFD600' }]} />
              <Text style={styles.liveText}>{enLecture ? 'ON AIR' : 'PRÊT'}</Text>
            </View>
            <Text style={styles.channelCode}>{emission.chaine}</Text>
          </View>

          {/* SCÈNE ANIMÉE : DÉCOR GÉANT + PRÉSENTATEUR */}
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
              <Text style={styles.cartoonBigEmoji}>{emission.decors[indexDecor]}</Text>
              <View style={styles.miniDecorsStrip}>
                {emission.decors.map((d, i) => (
                  <Text key={i} style={{ fontSize: 16, opacity: i === indexDecor ? 1 : 0.45 }}>
                    {d}
                  </Text>
                ))}
              </View>
            </Animated.View>
          </View>

          {/* SOUS-TITRES KARAOKÉ DE L'ÉMISSION */}
          <View style={styles.subtitleBox}>
            <Text style={styles.subtitleText}>{emission.texte[langue]}</Text>
          </View>

          {/* BARRE DE PROGRESSION VIDÉO */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progression}%` }]} />
          </View>
        </View>

        {/* BOUTONS LECTURE / STOP DU TÉLÉVISEUR */}
        <View style={styles.tvControlsRow}>
          <TouchableOpacity
            style={[styles.tvActionBtn, { backgroundColor: enLecture ? '#D84315' : '#009E60' }]}
            onPress={() => (enLecture ? stopperTV() : lancerEmission(indexChaine))}
          >
            <Feather name={enLecture ? 'square' : 'play'} size={18} color="#FFFFFF" />
            <Text style={styles.tvActionText}>
              {enLecture
                ? langue === 'fr' ? 'Arrêter l’émission' : 'Stop Show'
                : langue === 'fr' ? 'Regarder l’émission' : 'Watch Episode'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tvActionBtn, { backgroundColor: '#6A1B9A', flex: 0.55 }]}
            onPress={() => changerChaine((indexChaine + 1) % EMISSIONS_SAVOIR_TV.length)}
          >
            <Feather name="skip-forward" size={18} color="#FFFFFF" />
            <Text style={styles.tvActionText}>{langue === 'fr' ? 'Suivant' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* TÉLÉCOMMANDE DES 8 CHAÎNES */}
      <Text style={styles.remoteTitle}>
        {langue === 'fr' ? '🎛️ Télécommande des 8 Émissions :' : '🎛️ 8 Episodes Remote Control:'}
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
              <Text style={styles.channelEmoji}>{item.decors[0]}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.channelName} numberOfLines={1}>{item.titre[langue]}</Text>
                <Text style={styles.channelCat}>{item.categorie[langue]}</Text>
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
  tvLogo: { color: '#FFD600', fontSize: 16, fontWeight: 'bold' },
  tvSub: { color: '#FFFFFF', fontSize: 12, marginTop: 2 },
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
    minHeight: 230,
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
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  cartoonCenterBox: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 18,
    padding: 12,
    alignItems: 'center',
    minWidth: 165,
  },
  cartoonBigEmoji: { fontSize: 54 },
  miniDecorsStrip: { flexDirection: 'row', gap: 5, marginTop: 6 },
  subtitleBox: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 10,
    padding: 8,
  },
subtitleText: { color: '#FFFFFF', fontSize: 12, lineHeight: 17, textAlign: 'center' },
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
channelEmoji: { fontSize: 26 },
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