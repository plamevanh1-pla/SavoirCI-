import Feather from '@expo/vector-icons/Feather';
import { createAudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

const REGLES_CIVIQUES = [
  {
    emoji: '🙏🏾',
    perso: 'Dro' as const,
    titre: { fr: '1. Saluer avec respect', en: '1. Greet with respect' },
    texte: {
      fr: 'Le matin, je dis toujours « Bonjour » à Papa, Maman, mes maîtres et mes aînés.',
      en: 'In the morning, I always say "Good morning" to Mom, Dad, teachers, and elders.',
    },
    audio: require('../../assets/voix_ia/civisme_saluer.mp3'),
  },
  {
    emoji: '🇨🇮',
    perso: 'Mahika' as const,
    titre: { fr: '2. Respecter le Drapeau National', en: '2. Respect the National Flag' },
    texte: {
      fr: 'Orange (la savane), Blanc (la paix), Vert (la forêt). Je me tiens droit pendant l’hymne national.',
      en: 'Orange (savanna), White (peace), Green (forest). I stand straight during the national anthem.',
    },
    audio: require('../../assets/voix_ia/civisme_drapeau.mp3'),
  },
  {
    emoji: '🚦',
    perso: 'Dro' as const,
    titre: { fr: '3. Sécurité sur la route', en: '3. Road Safety' },
    texte: {
      fr: 'Avant de traverser la route, je regarde à gauche, à droite, puis encore à gauche.',
      en: 'Before crossing the road, I look left, right, and left again.',
    },
    audio: require('../../assets/voix_ia/civisme_route.mp3'),
  },
  {
    emoji: '🌳',
    perso: 'Mahika' as const,
    titre: { fr: '4. Protéger notre environnement', en: '4. Protect our environment' },
    texte: {
      fr: 'Je jette toujours mes déchets dans la poubelle pour garder mon école et mon quartier propres.',
      en: 'I always throw trash in the bin to keep my school and neighborhood clean.',
    },
    audio: require('../../assets/voix_ia/civisme_nature.mp3'),
  },
  {
    emoji: '🧼',
    perso: 'Dro' as const,
    titre: { fr: '5. Hygiène et Propreté', en: '5. Hygiene and Cleanliness' },
    texte: {
      fr: 'Je me lave les mains au savon avant de manger et je me brosse les dents matin et soir.',
      en: 'I wash my hands with soap before eating and brush my teeth morning and night.',
    },
    audio: require('../../assets/voix_ia/civisme_hygiene.mp3'),
  },
  {
    emoji: '🤝🏾',
    perso: 'Mahika' as const,
    titre: { fr: '6. Partage et Politesse', en: '6. Sharing and Politeness' },
    texte: {
      fr: 'J’utilise les mots magiques : « S’il te plaît », « Merci » et « Pardon » avec tout le monde.',
      en: 'I use magic words: "Please", "Thank you", and "Sorry" with everyone.',
    },
    audio: require('../../assets/voix_ia/civisme_partage.mp3'),
  },
];

const QUIZ_CIVISME = [
  {
    question: { fr: '🚦 Que fais-tu avant de traverser la route ?', en: '🚦 What do you do before crossing the road?' },
    options: {
      fr: ['Je cours sans regarder', 'Je regarde à gauche et à droite', 'Je joue sur la route'],
      en: ['Run without looking', 'Look left and right', 'Play on the road'],
    },
    bonne: 1,
  },
  {
    question: { fr: '🇨🇮 Quelles sont les 3 couleurs du drapeau de la Côte d’Ivoire ?', en: '🇨🇮 What are the 3 colors of Côte d’Ivoire flag?' },
    options: {
      fr: ['Bleu, Blanc, Rouge', 'Orange, Blanc, Vert', 'Vert, Jaune, Rouge'],
      en: ['Blue, White, Red', 'Orange, White, Green', 'Green, Yellow, Red'],
    },
    bonne: 1,
  },
  {
    question: { fr: '🗑️ Où dois-tu jeter l’emballage de ton goûter ?', en: '🗑️ Where should you throw your snack wrapper?' },
    options: {
      fr: ['Par terre dans la rue', 'Dans la poubelle', 'Dans le caniveau'],
      en: ['On the ground', 'In the trash bin', 'In the gutter'],
    },
    bonne: 1,
  },
  {
    question: { fr: '🧼 Que fais-tu avant de passer à table pour manger ?', en: '🧼 What do you do before eating?' },
    options: {
      fr: ['Je me lave les mains au savon', 'Je touche la terre', 'Je ne fais rien'],
      en: ['Wash hands with soap', 'Touch the dirt', 'Do nothing'],
    },
    bonne: 0,
  },
];

export default function CivismeScreen({ langue, onGagnerEtoiles }: Props) {
  const [onglet, setOnglet] = useState<'lecons' | 'quiz'>('lecons');
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);
  const [indexQuiz, setIndexQuiz] = useState(0);
  const [choixQuiz, setChoixQuiz] = useState<number | null>(null);

  useEffect(() => {
    return () => arreterVoixIA();
  }, []);

  const ecouterRegle = (regle: (typeof REGLES_CIVIQUES)[0]) => {
    arreterVoixIA();
    setQuiParle(regle.perso);
    if (langue === 'fr') {
      try {
        const player = createAudioPlayer(regle.audio);
        player.addListener('playbackStatusUpdate', (s) => {
          if (s.didJustFinish) {
            setQuiParle(null);
            player.remove();
          }
        });
        player.play();
        return;
      } catch (e) {}
    }
    Speech.speak(regle.texte.en, {
      language: 'en-US',
      pitch: regle.perso === 'Mahika' ? 1.45 : 1.32,
      onDone: () => setQuiParle(null),
    });
  };

  const quizActuel = QUIZ_CIVISME[indexQuiz % QUIZ_CIVISME.length];

  const validerQuiz = (idx: number) => {
    if (choixQuiz !== null) return;
    setChoixQuiz(idx);
    if (idx === quizActuel.bonne) {
      setBravo(true);
      onGagnerEtoiles(5);
      setQuiParle('Mahika');
      jouerVoixIA('bravo_mahika', langue, 'Bravo! Good citizen!', () => {
        setQuiParle(null);
        setBravo(false);
      });
    } else {
      setQuiParle('Dro');
      jouerVoixIA('essaie_encore', langue, 'Try again!', () => setQuiParle(null));
      setTimeout(() => setChoixQuiz(null), 900);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.heroesRow}>
        <PersonnageAnime personnage="Dro" enTrainDeParler={quiParle === 'Dro'} applaudit={bravo} taille="petit" />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.title}>
            {langue === 'fr' ? '🇨🇮 Éducation Civique & Politesse' : '🇨🇮 Civic Education & Manners'}
          </Text>
          <Text style={styles.subtitle}>
            {langue === 'fr' ? 'Devenir un citoyen modèle' : 'Becoming a model citizen'}
          </Text>
        </View>
        <PersonnageAnime personnage="Mahika" enTrainDeParler={quiParle === 'Mahika'} applaudit={bravo} taille="petit" />
      </View>

      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'lecons' && styles.tabBtnActive]}
          onPress={() => setOnglet('lecons')}
        >
          <Text style={[styles.tabText, onglet === 'lecons' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '📘 Les 6 Règles d’Or' : '📘 6 Golden Rules'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'quiz' && styles.tabBtnActive]}
          onPress={() => setOnglet('quiz')}
        >
          <Text style={[styles.tabText, onglet === 'quiz' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🎯 Quiz Citoyen (+5 ⭐)' : '🎯 Citizen Quiz (+5 ⭐)'}
          </Text>
        </TouchableOpacity>
      </View>

      {onglet === 'lecons' ? (
        <View style={{ gap: 10 }}>
          {REGLES_CIVIQUES.map((regle, i) => (
            <TouchableOpacity key={i} style={styles.ruleCard} onPress={() => ecouterRegle(regle)}>
              <Text style={styles.ruleEmoji}>{regle.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.ruleTitle}>{regle.titre[langue]}</Text>
                <Text style={styles.ruleText}>{regle.texte[langue]}</Text>
              </View>
              <View style={styles.audioCircle}>
                <Feather name="volume-2" size={18} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.quizCard}>
          <Text style={styles.quizQuestion}>{quizActuel.question[langue]}</Text>
          <View style={{ gap: 10, width: '100%' }}>
            {quizActuel.options[langue].map((opt, idx) => {
              const estChoisi = choixQuiz === idx;
              const estBonne = idx === quizActuel.bonne;
              return (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.optionBtn,
                    estChoisi && (estBonne ? styles.optionGood : styles.optionBad),
                  ]}
                  onPress={() => validerQuiz(idx)}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixQuiz === quizActuel.bonne && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                setChoixQuiz(null);
                setIndexQuiz((p) => p + 1);
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Question suivante ➔' : 'Next Question ➔'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 40, gap: 12 },
  heroesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    borderWidth: 1.5,
    borderColor: '#E1BEE7',
  },
title: { fontSize: 15, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center' },
subtitle: { fontSize: 11.5, color: '#666666', textAlign: 'center', marginTop: 2 },
tabsRow: { flexDirection: 'row', gap: 8 },
tabBtn: {
flex: 1,
backgroundColor: '#F3E5F5',
paddingVertical: 10,
borderRadius: 12,
alignItems: 'center',
borderWidth: 1,
borderColor: '#CE93D8',
},
tabBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
tabText: { fontSize: 12.5, fontWeight: 'bold', color: '#6A1B9A' },
ruleCard: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: '#FFFFFF',
borderRadius: 16,
padding: 12,
borderWidth: 1.5,
borderColor: '#E1BEE7',
gap: 10,
},
ruleEmoji: { fontSize: 34 },
ruleTitle: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A', marginBottom: 3 },
ruleText: { fontSize: 12.5, color: '#333333', lineHeight: 18 },
audioCircle: {
width: 36,
height: 36,
borderRadius: 18,
backgroundColor: '#F77F00',
justifyContent: 'center',
alignItems: 'center',
},
quizCard: {
backgroundColor: '#FFFFFF',
borderRadius: 20,
padding: 18,
alignItems: 'center',
borderWidth: 2,
borderColor: '#009E60',
},
quizQuestion: { fontSize: 16, fontWeight: 'bold', color: '#212529', textAlign: 'center', marginBottom: 16 },
optionBtn: {
backgroundColor: '#F8F5FC',
padding: 14,
borderRadius: 12,
borderWidth: 1.5,
borderColor: '#CE93D8',
},
optionGood: { backgroundColor: '#E8F5E9', borderColor: '#2E7D32' },
optionBad: { backgroundColor: '#FFEBEE', borderColor: '#C62828' },
optionText: { fontSize: 14, fontWeight: 'bold', color: '#212529', textAlign: 'center' },
nextBtn: {
backgroundColor: '#009E60',
paddingHorizontal: 22,
paddingVertical: 12,
borderRadius: 12,
marginTop: 16,
},
nextBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
});