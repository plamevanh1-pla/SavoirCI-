import Feather from '@expo/vector-icons/Feather';
import { createAudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

interface AnimalItem {
  slug: string;
  emoji: string;
  nom: { fr: string; en: string };
  habitat: { fr: string; en: string };
  perso: 'Dro' | 'Mahika';
  cri: any;
  voix: any;
}

const ANIMAUX_COMPLETS_30: AnimalItem[] = [
  { slug: 'lion', emoji: '🦁', nom: { fr: 'Le Lion', en: 'Lion' }, habitat: { fr: 'Savane', en: 'Savanna' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_lion.wav'), voix: require('../../assets/animaux_audio/voix_lion.mp3') },
  { slug: 'elephant', emoji: '🐘', nom: { fr: 'L’Éléphant', en: 'Elephant' }, habitat: { fr: 'Forêt & Savane', en: 'Forest & Savanna' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_elephant.wav'), voix: require('../../assets/animaux_audio/voix_elephant.mp3') },
  { slug: 'girafe', emoji: '🦒', nom: { fr: 'La Girafe', en: 'Giraffe' }, habitat: { fr: 'Savane', en: 'Savanna' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_girafe.wav'), voix: require('../../assets/animaux_audio/voix_girafe.mp3') },
  { slug: 'zebre', emoji: '🦓', nom: { fr: 'Le Zèbre', en: 'Zebra' }, habitat: { fr: 'Savane', en: 'Savanna' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_zebre.wav'), voix: require('../../assets/animaux_audio/voix_zebre.mp3') },
  { slug: 'hippopotame', emoji: '🦛', nom: { fr: 'L’Hippopotame', en: 'Hippo' }, habitat: { fr: 'Rivières', en: 'Rivers' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_hippopotame.wav'), voix: require('../../assets/animaux_audio/voix_hippopotame.mp3') },
  { slug: 'crocodile', emoji: '🐊', nom: { fr: 'Le Crocodile', en: 'Crocodile' }, habitat: { fr: 'Fleuves & Marigots', en: 'Rivers' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_crocodile.wav'), voix: require('../../assets/animaux_audio/voix_crocodile.mp3') },
  { slug: 'singe', emoji: '🐒', nom: { fr: 'Le Singe', en: 'Monkey' }, habitat: { fr: 'Forêt', en: 'Forest' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_singe.wav'), voix: require('../../assets/animaux_audio/voix_singe.mp3') },
  { slug: 'chimpanze', emoji: '🦍', nom: { fr: 'Le Chimpanzé', en: 'Chimpanzee' }, habitat: { fr: 'Forêt Taï', en: 'Taï Forest' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_chimpanze.wav'), voix: require('../../assets/animaux_audio/voix_chimpanze.mp3') },
  { slug: 'perroquet', emoji: '🦜', nom: { fr: 'Le Perroquet', en: 'Parrot' }, habitat: { fr: 'Forêt Tropicale', en: 'Rainforest' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_perroquet.wav'), voix: require('../../assets/animaux_audio/voix_perroquet.mp3') },
  { slug: 'aigle', emoji: '🦅', nom: { fr: 'L’Aigle', en: 'Eagle' }, habitat: { fr: 'Montagnes & Ciel', en: 'Sky & Mountains' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_aigle.wav'), voix: require('../../assets/animaux_audio/voix_aigle.mp3') },
  { slug: 'hibou', emoji: '🦉', nom: { fr: 'Le Hibou', en: 'Owl' }, habitat: { fr: 'Arbres (Nuit)', en: 'Trees (Night)' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_hibou.wav'), voix: require('../../assets/animaux_audio/voix_hibou.mp3') },
  { slug: 'coq', emoji: '🐓', nom: { fr: 'Le Coq', en: 'Rooster' }, habitat: { fr: 'Village & Ferme', en: 'Village & Farm' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_coq.wav'), voix: require('../../assets/animaux_audio/voix_coq.mp3') },
  { slug: 'poule', emoji: '🐔', nom: { fr: 'La Poule', en: 'Hen' }, habitat: { fr: 'Basse-cour', en: 'Farmyard' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_poule.wav'), voix: require('../../assets/animaux_audio/voix_poule.mp3') },
  { slug: 'canard', emoji: '🦆', nom: { fr: 'Le Canard', en: 'Duck' }, habitat: { fr: 'Mare & Lac', en: 'Pond & Lake' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_canard.wav'), voix: require('../../assets/animaux_audio/voix_canard.mp3') },
  { slug: 'chien', emoji: '🐕', nom: { fr: 'Le Chien', en: 'Dog' }, habitat: { fr: 'Maison', en: 'Home' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_chien.wav'), voix: require('../../assets/animaux_audio/voix_chien.mp3') },
  { slug: 'chat', emoji: '🐈', nom: { fr: 'Le Chat', en: 'Cat' }, habitat: { fr: 'Maison', en: 'Home' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_chat.wav'), voix: require('../../assets/animaux_audio/voix_chat.mp3') },
  { slug: 'vache', emoji: '🐄', nom: { fr: 'La Vache', en: 'Cow' }, habitat: { fr: 'Pâturage', en: 'Pasture' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_vache.wav'), voix: require('../../assets/animaux_audio/voix_vache.mp3') },
  { slug: 'mouton', emoji: '🐑', nom: { fr: 'Le Mouton', en: 'Sheep' }, habitat: { fr: 'Ferme', en: 'Farm' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_mouton.wav'), voix: require('../../assets/animaux_audio/voix_mouton.mp3') },
  { slug: 'chevre', emoji: '🐐', nom: { fr: 'La Chèvre', en: 'Goat' }, habitat: { fr: 'Village', en: 'Village' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_chevre.wav'), voix: require('../../assets/animaux_audio/voix_chevre.mp3') },
  { slug: 'cheval', emoji: '🐎', nom: { fr: 'Le Cheval', en: 'Horse' }, habitat: { fr: 'Plaine', en: 'Plain' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_cheval.wav'), voix: require('../../assets/animaux_audio/voix_cheval.mp3') },
  { slug: 'tortue', emoji: '🐢', nom: { fr: 'La Tortue', en: 'Turtle' }, habitat: { fr: 'Forêt & Plage', en: 'Forest & Beach' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_tortue.wav'), voix: require('../../assets/animaux_audio/voix_tortue.mp3') },
  { slug: 'serpent', emoji: '🐍', nom: { fr: 'Le Serpent', en: 'Snake' }, habitat: { fr: 'Brousse', en: 'Bush' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_serpent.wav'), voix: require('../../assets/animaux_audio/voix_serpent.mp3') },
  { slug: 'grenouille', emoji: '🐸', nom: { fr: 'La Grenouille', en: 'Frog' }, habitat: { fr: 'Marigot', en: 'Pond' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_grenouille.wav'), voix: require('../../assets/animaux_audio/voix_grenouille.mp3') },
  { slug: 'abeille', emoji: '🐝', nom: { fr: 'L’Abeille', en: 'Bee' }, habitat: { fr: 'Fleurs & Ruche', en: 'Flowers & Hive' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_abeille.wav'), voix: require('../../assets/animaux_audio/voix_abeille.mp3') },
  { slug: 'papillon', emoji: '🦋', nom: { fr: 'Le Papillon', en: 'Butterfly' }, habitat: { fr: 'Jardin', en: 'Garden' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_papillon.wav'), voix: require('../../assets/animaux_audio/voix_papillon.mp3') },
  { slug: 'dauphin', emoji: '🐬', nom: { fr: 'Le Dauphin', en: 'Dolphin' }, habitat: { fr: 'Océan Atlantique', en: 'Atlantic Ocean' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_dauphin.wav'), voix: require('../../assets/animaux_audio/voix_dauphin.mp3') },
  { slug: 'baleine', emoji: '🐋', nom: { fr: 'La Baleine', en: 'Whale' }, habitat: { fr: 'Océan', en: 'Ocean' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_baleine.wav'), voix: require('../../assets/animaux_audio/voix_baleine.mp3') },
  { slug: 'requin', emoji: '🦈', nom: { fr: 'Le Requin', en: 'Shark' }, habitat: { fr: 'Mer profonde', en: 'Deep Sea' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_requin.wav'), voix: require('../../assets/animaux_audio/voix_requin.mp3') },
  { slug: 'panthere', emoji: '🐆', nom: { fr: 'La Panthère', en: 'Panther' }, habitat: { fr: 'Forêt dense', en: 'Dense Forest' }, perso: 'Dro', cri: require('../../assets/animaux_audio/cri_panthere.wav'), voix: require('../../assets/animaux_audio/voix_panthere.mp3') },
  { slug: 'buffle', emoji: '🐃', nom: { fr: 'Le Buffle', en: 'Buffalo' }, habitat: { fr: 'Parc de la Comoé', en: 'Comoé Park' }, perso: 'Mahika', cri: require('../../assets/animaux_audio/cri_buffle.wav'), voix: require('../../assets/animaux_audio/voix_buffle.mp3') },
];

export default function AnimauxScreen({ langue, onGagnerEtoiles }: Props) {
  const [onglet, setOnglet] = useState<'decouvrir' | 'quiz'>('decouvrir');
  const [animalSelectionne, setAnimalSelectionne] = useState<AnimalItem>(ANIMAUX_COMPLETS_30[0]);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);

  const [indexQuiz, setIndexQuiz] = useState(0);
  const [choixQuiz, setChoixQuiz] = useState<number | null>(null);
  const playerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);

  useEffect(() => {
    return () => stopperAudioAnimal();
  }, []);

  const stopperAudioAnimal = () => {
    arreterVoixIA();
    if (playerRef.current) {
      try {
        playerRef.current.pause();
        playerRef.current.remove();
      } catch (e) {}
      playerRef.current = null;
    }
  };

     const ecouterCriEtVoix = (animal: AnimalItem) => {
    stopperAudioAnimal();
    setAnimalSelectionne(animal);

    try {
      const criPlayer = createAudioPlayer(animal.cri);
      playerRef.current = criPlayer;
      criPlayer.play();
    } catch (e) {}

    setTimeout(() => {
      setQuiParle(animal.perso);
      if (langue === 'fr') {
        try {
          if (playerRef.current) {
            playerRef.current.pause();
            playerRef.current.remove();
          }
          const voixPlayer = createAudioPlayer(animal.voix);
          playerRef.current = voixPlayer;
          voixPlayer.play();
          setTimeout(() => setQuiParle(null), 2600);
        } catch (e) {
          setQuiParle(null);
        }
      } else {
        Speech.speak(animal.nom.en + '! Lives in ' + animal.habitat.en + '.', {
          language: 'en-US',
          pitch: animal.perso === 'Mahika' ? 1.45 : 1.32,
          onDone: () => setQuiParle(null),
        });
      }
    }, 1150);
  };

  const QUIZ_CRIS_ANIMAUX = [
    { cible: ANIMAUX_COMPLETS_30[0], options: [ANIMAUX_COMPLETS_30[0], ANIMAUX_COMPLETS_30[24], ANIMAUX_COMPLETS_30[20]], bonne: 0 },
    { cible: ANIMAUX_COMPLETS_30[11], options: [ANIMAUX_COMPLETS_30[14], ANIMAUX_COMPLETS_30[11], ANIMAUX_COMPLETS_30[25]], bonne: 1 },
    { cible: ANIMAUX_COMPLETS_30[1], options: [ANIMAUX_COMPLETS_30[15], ANIMAUX_COMPLETS_30[22], ANIMAUX_COMPLETS_30[1]], bonne: 2 },
    { cible: ANIMAUX_COMPLETS_30[14], options: [ANIMAUX_COMPLETS_30[14], ANIMAUX_COMPLETS_30[21], ANIMAUX_COMPLETS_30[8]], bonne: 0 },
    { cible: ANIMAUX_COMPLETS_30[22], options: [ANIMAUX_COMPLETS_30[6], ANIMAUX_COMPLETS_30[22], ANIMAUX_COMPLETS_30[16]], bonne: 1 },
    { cible: ANIMAUX_COMPLETS_30[15], options: [ANIMAUX_COMPLETS_30[19], ANIMAUX_COMPLETS_30[27], ANIMAUX_COMPLETS_30[15]], bonne: 2 },
  ];

  const quizActuel = QUIZ_CRIS_ANIMAUX[indexQuiz % QUIZ_CRIS_ANIMAUX.length];

  const jouerCriUniquement = (animal: AnimalItem) => {
    stopperAudioAnimal();
    try {
      const p = createAudioPlayer(animal.cri);
      playerRef.current = p;
      p.addListener('playbackStatusUpdate', (s) => {
        if (s.didJustFinish) p.remove();
      });
      p.play();
    } catch (e) {}
  };

  const validerQuizCri = (idx: number) => {
    if (choixQuiz !== null) return;
    setChoixQuiz(idx);
    if (idx === quizActuel.bonne) {
      setBravo(true);
      onGagnerEtoiles(5);
      setQuiParle('Dro');
      jouerVoixIA('bravo_dro', langue, 'Bravo! You recognized the animal sound!', () => {
        setQuiParle(null);
        setBravo(false);
      });
    } else {
      setQuiParle('Mahika');
      jouerVoixIA('essaie_encore', langue, 'Listen again and try another animal!', () => {
        setQuiParle(null);
      });
      setTimeout(() => setChoixQuiz(null), 900);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* EN-TÊTE DRO & MAHIKA */}
      <View style={styles.heroesRow}>
        <PersonnageAnime personnage="Dro" enTrainDeParler={quiParle === 'Dro'} applaudit={bravo} taille="petit" />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.title}>
            {langue === 'fr' ? '🦁 Les 30 Animaux & Vrais Cris' : '🦁 30 Animals & Real Sounds'}
          </Text>
          <Text style={styles.subtitle}>
            {langue === 'fr' ? 'Touche un animal pour écouter son cri !' : 'Tap an animal to hear its sound!'}
          </Text>
        </View>
        <PersonnageAnime personnage="Mahika" enTrainDeParler={quiParle === 'Mahika'} applaudit={bravo} taille="petit" />
      </View>

      {/* ONGLETS DÉCOUVRIR / QUIZ SONORE */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'decouvrir' && styles.tabBtnActive]}
          onPress={() => setOnglet('decouvrir')}
        >
          <Text style={[styles.tabText, onglet === 'decouvrir' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🐾 Les 30 Animaux' : '🐾 All 30 Animals'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'quiz' && styles.tabBtnActive]}
          onPress={() => {
            setOnglet('quiz');
            setChoixQuiz(null);
            jouerCriUniquement(quizActuel.cible);
          }}
        >
          <Text style={[styles.tabText, onglet === 'quiz' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🔊 Quiz des Cris (+5 ⭐)' : '🔊 Sound Quiz (+5 ⭐)'}
          </Text>
        </TouchableOpacity>
      </View>

      {onglet === 'decouvrir' ? (
        <>
          {/* CARTE GÉANTE DE L'ANIMAL SÉLECTIONNÉ */}
          <TouchableOpacity
            style={styles.heroAnimalCard}
            onPress={() => ecouterCriEtVoix(animalSelectionne)}
          >
            <Text style={styles.heroAnimalEmoji}>{animalSelectionne.emoji}</Text>
            <Text style={styles.heroAnimalName}>{animalSelectionne.nom[langue]}</Text>
            <Text style={styles.heroAnimalHabitat}>
              🌍 {animalSelectionne.habitat[langue]}
            </Text>
            <View style={styles.replayBadge}>
              <Feather name="volume-2" size={16} color="#FFFFFF" />
              <Text style={styles.replayText}>
                {langue === 'fr' ? 'Écouter le cri + la voix IA' : 'Hear sound + AI voice'}
              </Text>
            </View>
          </TouchableOpacity>

          {/* GRILLE DES 30 ANIMAUX */}
          <View style={styles.grid30}>
            {ANIMAUX_COMPLETS_30.map((an) => {
              const sel = animalSelectionne.slug === an.slug;
              return (
                <TouchableOpacity
                  key={an.slug}
                  style={[styles.animalTile, sel && styles.animalTileActive]}
                  onPress={() => ecouterCriEtVoix(an)}
                >
                  <Text style={{ fontSize: 30 }}>{an.emoji}</Text>
                  <Text style={styles.tileName} numberOfLines={1}>
                    {an.nom[langue]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      ) : (
        <View style={styles.quizCard}>
          <Text style={styles.quizTitle}>
            {langue === 'fr' ? '👂🏾 Quel animal fait ce cri ?' : '👂🏾 Which animal makes this sound?'}
          </Text>

          <TouchableOpacity
            style={styles.listenCriBtn}
            onPress={() => jouerCriUniquement(quizActuel.cible)}
          >
            <Feather name="volume-2" size={22} color="#FFFFFF" />
            <Text style={styles.listenCriText}>
              {langue === 'fr' ? 'Réécouter le cri de l’animal' : 'Replay animal sound'}
            </Text>
          </TouchableOpacity>

          <View style={styles.quizOptionsRow}>
            {quizActuel.options.map((opt, idx) => {
              const estChoisi = choixQuiz === idx;
              const estBonne = idx === quizActuel.bonne;
              return (
                <TouchableOpacity
                  key={opt.slug}
                  style={[
                    styles.quizAnimalBtn,
                    estChoisi && (estBonne ? styles.optionGood : styles.optionBad),
                  ]}
                  onPress={() => validerQuizCri(idx)}
                >
                  <Text style={{ fontSize: 44 }}>{opt.emoji}</Text>
                  <Text style={styles.quizAnimalLabel}>{opt.nom[langue]}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixQuiz === quizActuel.bonne && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                const suivant = indexQuiz + 1;
                setIndexQuiz(suivant);
                setChoixQuiz(null);
                jouerCriUniquement(QUIZ_CRIS_ANIMAUX[suivant % QUIZ_CRIS_ANIMAUX.length].cible);
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Cri suivant (+5 ⭐) ➔' : 'Next Sound (+5 ⭐) ➔'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 130, gap: 12 },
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
  heroAnimalCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F77F00',
  },
  heroAnimalEmoji: { fontSize: 68 },
  heroAnimalName: { fontSize: 20, fontWeight: 'bold', color: '#6A1B9A', marginTop: 4 },
  heroAnimalHabitat: { fontSize: 13, color: '#2E7D32', fontWeight: 'bold', marginTop: 2 },
  replayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F77F00',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
    gap: 6,
    marginTop: 10,
  },
  replayText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  grid30: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  animalTile: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E1BEE7',
  },
  animalTileActive: { backgroundColor: '#FFF3E0', borderColor: '#F77F00', borderWidth: 2 },
  tileName: { fontSize: 11.5, fontWeight: 'bold', color: '#212529', marginTop: 4, textAlign: 'center' },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#009E60',
  },
  quizTitle: { fontSize: 16, fontWeight: 'bold', color: '#212529', marginBottom: 14, textAlign: 'center' },
  listenCriBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F77F00',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
    marginBottom: 18,
  },
  listenCriText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  quizOptionsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, width: '100%' },
  quizAnimalBtn: {
    flex: 1,
backgroundColor: '#F8F5FC',
borderRadius: 16,
padding: 12,
alignItems: 'center',
borderWidth: 2,
borderColor: '#CE93D8',
},
optionGood: { backgroundColor: '#E8F5E9', borderColor: '#2E7D32' },
optionBad: { backgroundColor: '#FFEBEE', borderColor: '#C62828' },
quizAnimalLabel: { fontSize: 12, fontWeight: 'bold', color: '#212529', marginTop: 6, textAlign: 'center' },
nextBtn: {
backgroundColor: '#009E60',
paddingHorizontal: 22,
paddingVertical: 12,
borderRadius: 14,
marginTop: 18,
},
nextBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
});
 