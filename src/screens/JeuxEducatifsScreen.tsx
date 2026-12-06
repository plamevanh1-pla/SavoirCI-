import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { MEMORY_CARTES } from '../data/modulesData';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

interface CarteMemory {
  id: number;
  emoji: string;
  retournee: boolean;
  trouvee: boolean;
}

const PUZZLES_LOGIQUE = [
  {
    titre: { fr: '🧩 Complète la suite logique :', en: '🧩 Complete the pattern:' },
    suite: '🐘  ➔  🦁  ➔  🐘  ➔  ❓',
    options: ['🦁', '🐢', '🥭'],
    bonne: 0,
  },
  {
    titre: { fr: '🧩 Quel chiffre manque dans le puzzle ?', en: '🧩 Which number is missing?' },
    suite: '2  ➔  4  ➔  6  ➔  ❓',
    options: ['7', '8', '9'],
    bonne: 1,
  },
  {
    titre: { fr: '🧩 Reconstitue le drapeau de Côte d’Ivoire :', en: '🧩 Complete the Côte d’Ivoire flag:' },
    suite: '🟧 Orange  ➔  ⬜ Blanc  ➔  ❓',
    options: ['🟦 Bleu', '🟩 Vert', '🟥 Rouge'],
    bonne: 1,
  },
  {
    titre: { fr: '🧩 Trouve l’intrus parmi les fruits :', en: '🧩 Find the odd one out:' },
    suite: '🥭 Mangue  •  🍌 Banane  •  🐊 Crocodile  •  🍍 Ananas',
    options: ['🥭 Mangue', '🐊 Crocodile', '🍍 Ananas'],
    bonne: 1,
  },
];

export default function JeuxEducatifsScreen({ langue, onGagnerEtoiles }: Props) {
  const [jeuActif, setJeuActif] = useState<'memory' | 'puzzle'>('memory');
  const [cartes, setCartes] = useState<CarteMemory[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  const [bravo, setBravo] = useState(false);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  const [indexPuzzle, setIndexPuzzle] = useState(0);
  const [choixPuzzle, setChoixPuzzle] = useState<number | null>(null);

  useEffect(() => {
    initialiserMemory();
    return () => {
      Speech.stop();
    };
  }, []);

  const feliciter = (perso: 'Dro' | 'Mahika', msg: string) => {
    Speech.stop();
    setQuiParle(perso);
    setBravo(true);
    Speech.speak(msg, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: perso === 'Dro' ? 1.32 : 1.48,
      rate: 0.95,
      onDone: () => {
        setQuiParle(null);
        setBravo(false);
      },
      onStopped: () => {
        setQuiParle(null);
        setBravo(false);
      },
      onError: () => {
        setQuiParle(null);
        setBravo(false);
      },
    });
  };

  const initialiserMemory = () => {
    const paires = [...MEMORY_CARTES, ...MEMORY_CARTES]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        retournee: false,
        trouvee: false,
      }));
    setCartes(paires);
    setSelection([]);
  };

  const retournerCarte = (idx: number) => {
    if (selection.length === 2 || cartes[idx].retournee || cartes[idx].trouvee) return;

    const nouvellesCartes = [...cartes];
    nouvellesCartes[idx].retournee = true;
    setCartes(nouvellesCartes);

    const nouvelleSel = [...selection, idx];
    setSelection(nouvelleSel);

    if (nouvelleSel.length === 2) {
      const [i1, i2] = nouvelleSel;
      if (nouvellesCartes[i1].emoji === nouvellesCartes[i2].emoji) {
        setTimeout(() => {
          const maj = [...nouvellesCartes];
          maj[i1].trouvee = true;
          maj[i2].trouvee = true;
          setCartes(maj);
          setSelection([]);
          onGagnerEtoiles(5);

          if (maj.every((c) => c.trouvee)) {
            feliciter(
              'Mahika',
              langue === 'fr'
                ? 'Félicitations ! Tu as retrouvé toutes les paires ! Quelle mémoire de champion !'
                : 'Congratulations! You found all pairs! What a champion memory!'
            );
          } else {
            feliciter(
              'Mahika',
              langue === 'fr' ? 'Bravo ! Une paire trouvée !' : 'Great job! Pair found!'
            );
          }
        }, 400);
      } else {
        setTimeout(() => {
          const maj = [...nouvellesCartes];
          maj[i1].retournee = false;
          maj[i2].retournee = false;
          setCartes(maj);
          setSelection([]);
        }, 800);
      }
    }
  };

  const puzzleActuel = PUZZLES_LOGIQUE[indexPuzzle];

  const validerPuzzle = (idx: number) => {
    if (choixPuzzle !== null) return;
    setChoixPuzzle(idx);
    if (idx === puzzleActuel.bonne) {
      onGagnerEtoiles(5);
      feliciter(
        'Dro',
        langue === 'fr'
          ? 'Excellent ! Tu as résolu le puzzle logique ! Bravo !'
          : 'Excellent! You solved the logic puzzle! Well done!'
      );
    } else {
      Speech.stop();
      Speech.speak(
        langue === 'fr' ? 'Observe bien la suite et essaie encore !' : 'Look closely and try again!',
        { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.45 }
      );
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* BANNIÈRE DRO & MAHIKA */}
      <View style={styles.banner}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          applaudit={bravo}
          taille="petit"
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '🧩 Jeux Éducatifs' : '🧩 Educational Games'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'Mémoire, Puzzles et Associations avec Mahika'
              : 'Memory, Puzzles & Matching with Mahika'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
        />
      </View>

      {/* ONGLETS MÉMOIRE / PUZZLES */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, jeuActif === 'memory' && styles.tabBtnActive]}
          onPress={() => setJeuActif('memory')}
        >
          <Text style={[styles.tabText, jeuActif === 'memory' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🧠 Jeu de Mémoire' : '🧠 Memory Game'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, jeuActif === 'puzzle' && styles.tabBtnActive]}
          onPress={() => {
            setChoixPuzzle(null);
            setJeuActif('puzzle');
          }}
        >
          <Text style={[styles.tabText, jeuActif === 'puzzle' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🧩 Puzzles & Logique' : '🧩 Puzzles & Logic'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* JEU 1 : MEMORY */}
      {jeuActif === 'memory' && (
        <View style={styles.card}>
          <View style={styles.memoryHeader}>
            <Text style={styles.sectionTitle}>
              {langue === 'fr' ? 'Retrouve les paires identiques :' : 'Find the matching pairs:'}
            </Text>
            <TouchableOpacity style={styles.resetBtn} onPress={initialiserMemory}>
              <Feather name="rotate-ccw" size={14} color="#FFFFFF" />
              <Text style={styles.resetText}>{langue === 'fr' ? 'Rejouer' : 'Reset'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.memoryGrid}>
            {cartes.map((carte, idx) => {
              const visible = carte.retournee || carte.trouvee;
              return (
                <TouchableOpacity
                  key={carte.id}
                  style={[
                    styles.memoryCard,
                    visible && styles.memoryCardOpen,
                    carte.trouvee && styles.memoryCardMatched,
                  ]}
                  onPress={() => retournerCarte(idx)}
                >
                  <Text style={{ fontSize: 32 }}>{visible ? carte.emoji : '❓'}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* JEU 2 : PUZZLES & SUITES LOGIQUES */}
      {jeuActif === 'puzzle' && (
        <View style={styles.card}>
          <Text style={styles.stepText}>
            {indexPuzzle + 1} / {PUZZLES_LOGIQUE.length}
          </Text>
          <Text style={styles.sectionTitle}>{puzzleActuel.titre[langue]}</Text>

          <View style={styles.puzzleBox}>
            <Text style={styles.puzzleSequence}>{puzzleActuel.suite}</Text>
          </View>

          <View style={{ gap: 10 }}>
            {puzzleActuel.options.map((opt, idx) => {
              const estBonne = idx === puzzleActuel.bonne;
              const estChoisi = choixPuzzle === idx;
              const styleBtn: any[] = [styles.optionBtn];
              const styleTxt: any[] = [styles.optionText];

              if (choixPuzzle !== null) {
                if (estBonne) {
                  styleBtn.push({ backgroundColor: '#2E7D32', borderColor: '#2E7D32' });
                  styleTxt.push({ color: '#FFFFFF' });
                } else if (estChoisi) {
                  styleBtn.push({ backgroundColor: '#C62828', borderColor: '#C62828' });
                  styleTxt.push({ color: '#FFFFFF' });
                }
              }

              return (
                <TouchableOpacity key={idx} style={styleBtn} onPress={() => validerPuzzle(idx)}>
                  <Text style={styleTxt}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixPuzzle !== null && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                setChoixPuzzle(null);
                setIndexPuzzle((prev) => (prev + 1) % PUZZLES_LOGIQUE.length);
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Puzzle suivant ➔' : 'Next Puzzle ➔'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 40 },
  banner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CE93D8',
  },
  bannerTitle: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A' },
  bannerSub: { fontSize: 11, color: '#555555', marginTop: 2 },
  tabsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tabBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  tabBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  tabText: { fontSize: 12.5, fontWeight: 'bold', color: '#6A1B9A' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  memoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14.5, fontWeight: 'bold', color: '#6A1B9A' },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E65100',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  resetText: { color: '#FFFFFF', fontSize: 11.5, fontWeight: 'bold' },
  memoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  memoryCard: {
    width: '31%',
    height: 76,
    borderRadius: 14,
    backgroundColor: '#6A1B9A',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  memoryCardOpen: { backgroundColor: '#F3E5F5', borderWidth: 2, borderColor: '#6A1B9A' },
  memoryCardMatched: { backgroundColor: '#E8F5E9', borderColor: '#2E7D32' },
  stepText: { fontSize: 12, fontWeight: 'bold', color: '#8E24AA', marginBottom: 4 },
  puzzleBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 1.5,
    borderColor: '#FFE082',
  },
  puzzleSequence: { fontSize: 20, fontWeight: 'bold', color: '#212529', textAlign: 'center' },
  optionBtn: {
    backgroundColor: '#F8F5FC',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CE93D8',
    alignItems: 'center',
  },
  optionText: { fontSize: 16, fontWeight: 'bold', color: '#4A148C' },
  nextBtn: {
    backgroundColor: '#6A1B9A',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
});
