 import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, parlerEnfantIA } from '../utils/voixIA';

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

const THEMES_MEMORY = [
  { id: 'animaux', label: { fr: '🦁 Animaux', en: '🦁 Animals' }, cartes: ['🐘', '🦁', '🐢', '🦜', '🦒', '🐬'] },
  { id: 'fruits', label: { fr: '🥭 Fruits', en: '🥭 Fruits' }, cartes: ['🥭', '🍌', '🍍', '🍊', '🍉', '🍫'] },
  { id: 'ecole', label: { fr: '🎒 École', en: '🎒 School' }, cartes: ['📚', '✏️', '🎨', '🧩', '🇨🇮', '⭐'] },
];

const PUZZLES_LOGIQUE = [
  { titre: { fr: '🧩 Complète la suite logique :', en: '🧩 Complete the pattern:' }, suite: '🐘  ➔  🦁  ➔  🐘  ➔  ❓', options: ['🦁', '🐢', '🥭'], bonne: 0 },
  { titre: { fr: '🧩 Quel chiffre manque dans le puzzle ?', en: '🧩 Which number is missing?' }, suite: '2  ➔  4  ➔  6  ➔  ❓', options: ['7', '8', '9'], bonne: 1 },
  { titre: { fr: '🧩 Reconstitue le drapeau de Côte d’Ivoire :', en: '🧩 Complete the Côte d’Ivoire flag:' }, suite: '🟧 Orange  ➔  ⬜ Blanc  ➔  ❓', options: ['🟦 Bleu', '🟩 Vert', '🟥 Rouge'], bonne: 1 },
  { titre: { fr: '🧩 Trouve l’intrus parmi les fruits :', en: '🧩 Find the odd one out:' }, suite: '🥭 Mangue  •  🍌 Banane  •  🐊 Crocodile  •  🍍 Ananas', options: ['🥭 Mangue', '🐊 Crocodile', '🍍 Ananas'], bonne: 1 },
  { titre: { fr: '🧩 Complète la suite de dizaines :', en: '🧩 Complete the tens pattern:' }, suite: '10  ➔  20  ➔  30  ➔  ❓', options: ['35', '40', '50'], bonne: 1 },
  { titre: { fr: '🧩 Complète la suite des voyelles :', en: '🧩 Complete the vowels sequence:' }, suite: 'A  ➔  E  ➔  I  ➔  O  ➔  ❓', options: ['B', 'U', 'M'], bonne: 1 },
  { titre: { fr: '🧩 Trouve la forme qui a 3 côtés :', en: '🧩 Find the shape with 3 sides:' }, suite: '🟣 Cercle  •  🔺 Triangle  •  🟧 Carré', options: ['🟣 Cercle', '🔺 Triangle', '🟧 Carré'], bonne: 1 },
  { titre: { fr: '🧩 Quel nombre vient juste après 49 ?', en: '🧩 Which number comes right after 49?' }, suite: '47  ➔  48  ➔  49  ➔  ❓', options: ['50', '60', '40'], bonne: 0 },
  { titre: { fr: '🧩 Complète le rythme musical :', en: '🧩 Complete the musical rhythm:' }, suite: '🥁  ➔  🎹  ➔  🎸  ➔  🥁  ➔  ❓', options: ['🎸', '🎹', '🎤'], bonne: 1 },
  { titre: { fr: '🧩 Trouve l’intrus qui ne vole pas :', en: '🧩 Find the one that cannot fly:' }, suite: '🦜 Perroquet  •  🦅 Aigle  •  🐢 Tortue  •  🦋 Papillon', options: ['🦜 Perroquet', '🐢 Tortue', '🦋 Papillon'], bonne: 1 },
  { titre: { fr: '🧩 Compte de 5 en 5 :', en: '🧩 Count by 5s:' }, suite: '5  ➔  10  ➔  15  ➔  ❓', options: ['16', '20', '25'], bonne: 1 },
  { titre: { fr: '🧩 Quel fruit est jaune et courbé ?', en: '🧩 Which fruit is yellow and curved?' }, suite: '🍊  •  🍌  •  🍉', options: ['🍊 Orange', '🍌 Banane', '🍉 Pastèque'], bonne: 1 },
  { titre: { fr: '🧩 Complète la suite des jours :', en: '🧩 Complete the days:' }, suite: 'Lundi  ➔  Mardi  ➔  Mercredi  ➔  ❓', options: ['Vendredi', 'Jeudi', 'Dimanche'], bonne: 1 },
  { titre: { fr: '🧩 Combien font 2 dizaines ?', en: '🧩 How much is 2 tens?' }, suite: '10 + 10 = ❓', options: ['12', '20', '200'], bonne: 1 },
  { titre: { fr: '🧩 Trouve l’animal qui vit dans l’eau :', en: '🧩 Find the water animal:' }, suite: '🦁 Lion  •  🐟 Poisson  •  🦒 Girafe', options: ['🦁 Lion', '🐟 Poisson', '🦒 Girafe'], bonne: 1 },
  { titre: { fr: '🧩 Dernière lettre de l’alphabet :', en: '🧩 Last letter of the alphabet:' }, suite: 'W  ➔  X  ➔  Y  ➔  ❓', options: ['Z', 'A', 'M'], bonne: 0 },
];

const ASSOCIATIONS_DATA = [
  { question: { fr: '🔗 Qui vit dans l’océan 🌊 ?', en: '🔗 Who lives in the ocean 🌊?' }, options: { fr: ['🦁 Le Lion', '🐬 Le Dauphin', '🦒 La Girafe'], en: ['🦁 Lion', '🐬 Dolphin', '🦒 Giraffe'] }, bonne: 1 },
  { question: { fr: '🔗 Quel animal fabrique le miel 🍯 ?', en: '🔗 Which animal makes honey 🍯?' }, options: { fr: ['🦋 Le Papillon', '🐝 L’Abeille', '🐸 La Grenouille'], en: ['🦋 Butterfly', '🐝 Bee', '🐸 Frog'] }, bonne: 1 },
  { question: { fr: '🔗 Avec quoi écrit-on sur l’ardoise ?', en: '🔗 What do we write with on a slate?' }, options: { fr: ['🖍️ La craie', '🥄 La cuillère', '👟 La chaussure'], en: ['🖍️ Chalk', '🥄 Spoon', '👟 Shoe'] }, bonne: 0 },
  { question: { fr: '🔗 Que mange le singe avec gourmandise ?', en: '🔗 What does the monkey love to eat?' }, options: { fr: ['🍌 La banane', '🪨 Un caillou', '📄 Du papier'], en: ['🍌 Banana', '🪨 Stone', '📄 Paper'] }, bonne: 0 },
  { question: { fr: '🔗 Où dort l’oiseau dans la forêt 🌳 ?', en: '🔗 Where does a bird sleep in the forest 🌳?' }, options: { fr: ['🪺 Dans son nid', '🌊 Sous l’eau', '🕳️ Sous la terre'], en: ['🪺 In its nest', '🌊 Underwater', '🕳️ Underground'] }, bonne: 0 },
  { question: { fr: '🔗 Quel outil utilise-t-on pour peindre ?', en: '🔗 Which tool do we use to paint?' }, options: { fr: ['🖌️ Le pinceau', '🔨 Le marteau', '🔑 La clé'], en: ['🖌️ Paintbrush', '🔨 Hammer', '🔑 Key'] }, bonne: 0 },
  { question: { fr: '🔗 Que met-on sur ses mains pour les laver ?', en: '🔗 What do we put on our hands to wash them?' }, options: { fr: ['🧼 Du savon et de l’eau', '🍫 Du chocolat', '🏖️ Du sable'], en: ['🧼 Soap and water', '🍫 Chocolate', '🏖️ Sand'] }, bonne: 0 },
  { question: { fr: '🔗 Quel astre brille la nuit dans le ciel ?', en: '🔗 What shines at night in the sky?' }, options: { fr: ['🌙 La Lune et les étoiles', '☀️ Le Soleil de midi', '🌈 L’arc-en-ciel'], en: ['🌙 Moon and stars', '☀️ Noon sun', '🌈 Rainbow'] }, bonne: 0 },
  { question: { fr: '🔗 Quel animal porte sa maison sur son dos ?', en: '🔗 Which animal carries its house on its back?' }, options: { fr: ['🐢 La Tortue', '🐕 Le Chien', '🐓 Le Coq'], en: ['🐢 Turtle', '🐕 Dog', '🐓 Rooster'] }, bonne: 0 },
  { question: { fr: '🔗 Avec quel fruit fabrique-t-on le chocolat ?', en: '🔗 Which fruit is used to make chocolate?' }, options: { fr: ['🍫 Le Cacao', '🍍 L’Ananas', '🍉 La Pastèque'], en: ['🍫 Cocoa', '🍍 Pineapple', '🍉 Watermelon'] }, bonne: 0 },
  { question: { fr: '🔗 Qui soigne les malades à l’hôpital 🏥 ?', en: '🔗 Who takes care of sick people at the hospital 🏥?' }, options: { fr: ['🩺 Le Docteur', '👨‍🍳 Le Cuisinier', '🚗 Le Chauffeur'], en: ['🩺 Doctor', '👨‍🍳 Cook', '🚗 Driver'] }, bonne: 0 },
  { question: { fr: '🔗 Quelle est la capitale politique de la CI ?', en: '🔗 What is the political capital of CI?' }, options: { fr: ['🏛️ Yamoussoukro', '🏖️ Assinie', '⛰️ Man'], en: ['🏛️ Yamoussoukro', '🏖️ Assinie', '⛰️ Man'] }, bonne: 0 },
];
export default function JeuxEducatifsScreen({ langue, onGagnerEtoiles }: Props) {
  const [jeuActif, setJeuActif] = useState<'memory' | 'puzzle' | 'association'>('memory');
  const [indexThemeMemory, setIndexThemeMemory] = useState(0);
  const [cartes, setCartes] = useState<CarteMemory[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  const [bravo, setBravo] = useState(false);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  const [indexPuzzle, setIndexPuzzle] = useState(0);
  const [choixPuzzle, setChoixPuzzle] = useState<number | null>(null);

  const [indexAssoc, setIndexAssoc] = useState(0);
  const [choixAssoc, setChoixAssoc] = useState<number | null>(null);

     useEffect(() => {
    initialiserMemory(indexThemeMemory);
    return () => {
      arreterVoixIA();
    };
  }, [indexThemeMemory]);

  const parlerJeu = (perso: 'Dro' | 'Mahika', msg: string, avecBravo = false) => {
    setQuiParle(perso);
    setBravo(avecBravo);
    parlerEnfantIA(msg, langue, () => {
      setQuiParle(null);
      setBravo(false);
    });
  };

  const initialiserMemory = (themeIdx = indexThemeMemory) => {
    const emojisBase = THEMES_MEMORY[themeIdx].cartes;
    const paires = [...emojisBase, ...emojisBase]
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
            parlerJeu(
              'Mahika',
              langue === 'fr'
                ? 'Félicitations ! Tu as retrouvé toutes les paires ! Quelle mémoire de champion !'
                : 'Congratulations! You found all pairs! What a champion memory!',
              true
            );
          } else {
            parlerJeu(
              'Mahika',
              langue === 'fr' ? 'Bravo ! Une paire trouvée !' : 'Great job! Pair found!',
              true
            );
          }
        }, 350);
      } else {
        setTimeout(() => {
          const maj = [...nouvellesCartes];
          maj[i1].retournee = false;
          maj[i2].retournee = false;
          setCartes(maj);
          setSelection([]);
        }, 750);
      }
    }
  };

  const puzzleActuel = PUZZLES_LOGIQUE[indexPuzzle % PUZZLES_LOGIQUE.length];
  const assocActuelle = ASSOCIATIONS_DATA[indexAssoc % ASSOCIATIONS_DATA.length];

  const validerPuzzle = (idx: number) => {
    if (choixPuzzle !== null) return;
    setChoixPuzzle(idx);
    if (idx === puzzleActuel.bonne) {
      onGagnerEtoiles(5);
      parlerJeu(
        'Dro',
        langue === 'fr'
          ? 'Excellent ! Tu as résolu le puzzle logique ! Bravo !'
          : 'Excellent! You solved the logic puzzle! Well done!',
        true
      );
    } else {
      parlerJeu(
        'Dro',
        langue === 'fr' ? 'Observe bien la suite et essaie encore !' : 'Look closely and try again!',
        false
      );
    }
  };

  const validerAssociation = (idx: number) => {
    if (choixAssoc !== null) return;
    setChoixAssoc(idx);
    if (idx === assocActuelle.bonne) {
      onGagnerEtoiles(5);
      parlerJeu(
        'Mahika',
        langue === 'fr'
          ? 'Super ! Tu as trouvé la bonne association !'
          : 'Awesome! You found the right match!',
        true
      );
    } else {
      parlerJeu(
        'Mahika',
        langue === 'fr' ? 'Réfléchis bien et essaie le suivant !' : 'Think carefully and try the next one!',
        false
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
          onPress={() =>
            parlerJeu(
              'Dro',
              langue === 'fr'
                ? 'Amuse-toi avec les jeux de mémoire, les puzzles et les associations avec Dro et Mahika !'
                : 'Have fun with memory games, puzzles, and matching with Dro and Mahika!'
            )
          }
        />

        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '🧩 Jeux Éducatifs Complets' : '🧩 Educational Games'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'Mémoire (3 thèmes) • 16 Puzzles • 12 Associations'
              : 'Memory (3 themes) • 16 Puzzles • 12 Matches'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
          onPress={() =>
            parlerJeu(
              'Mahika',
              langue === 'fr'
                ? 'Amuse-toi avec les jeux de mémoire, les puzzles et les associations avec Dro et Mahika !'
                : 'Have fun with memory games, puzzles, and matching with Dro and Mahika!'
            )
          }
        />

      </View>

      {/* LES 3 ONGLETS */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, jeuActif === 'memory' && styles.tabBtnActive]}
          onPress={() => setJeuActif('memory')}
        >
          <Text style={[styles.tabText, jeuActif === 'memory' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🧠 Mémoire' : '🧠 Memory'}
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
            {langue === 'fr' ? '🧩 Puzzles (16)' : '🧩 Puzzles (16)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, jeuActif === 'association' && styles.tabBtnActive]}
          onPress={() => {
            setChoixAssoc(null);
            setJeuActif('association');
          }}
        >
          <Text style={[styles.tabText, jeuActif === 'association' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🔗 Associer (12)' : '🔗 Match (12)'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* JEU 1 : MEMORY (3 THÈMES) */}
      {jeuActif === 'memory' && (
        <View style={styles.card}>
          <View style={styles.themeRow}>
            {THEMES_MEMORY.map((th, idx) => (
              <TouchableOpacity
                key={th.id}
                style={[styles.themeChip, indexThemeMemory === idx && styles.themeChipActive]}
                onPress={() => setIndexThemeMemory(idx)}
              >
                <Text style={[styles.themeChipText, indexThemeMemory === idx && { color: '#FFFFFF' }]}>
                  {th.label[langue]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.memoryHeader}>
            <Text style={styles.sectionTitle}>
              {langue === 'fr' ? 'Retrouve les paires :' : 'Find the pairs:'}
            </Text>
            <TouchableOpacity style={styles.resetBtn} onPress={() => initialiserMemory(indexThemeMemory)}>
              <Feather name="rotate-ccw" size={14} color="#FFFFFF" />
              <Text style={styles.resetText}>{langue === 'fr' ? 'Mélanger' : 'Shuffle'}</Text>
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

      {/* JEU 2 : 16 PUZZLES & SUITES LOGIQUES */}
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

      {/* JEU 3 : 12 ASSOCIATIONS RAPIDES */}
      {jeuActif === 'association' && (
        <View style={styles.card}>
          <Text style={styles.stepText}>
            {indexAssoc + 1} / {ASSOCIATIONS_DATA.length}
          </Text>
          <Text style={styles.sectionTitle}>{assocActuelle.question[langue]}</Text>

          <View style={{ gap: 10, marginTop: 12 }}>
            {assocActuelle.options[langue].map((opt, idx) => {
              const estBonne = idx === assocActuelle.bonne;
              const estChoisi = choixAssoc === idx;
              const styleBtn: any[] = [styles.optionBtn];
              const styleTxt: any[] = [styles.optionText];

              if (choixAssoc !== null) {
                if (estBonne) {
                  styleBtn.push({ backgroundColor: '#2E7D32', borderColor: '#2E7D32' });
                  styleTxt.push({ color: '#FFFFFF' });
                } else if (estChoisi) {
                  styleBtn.push({ backgroundColor: '#C62828', borderColor: '#C62828' });
                  styleTxt.push({ color: '#FFFFFF' });
                }
              }

              return (
                <TouchableOpacity key={idx} style={styleBtn} onPress={() => validerAssociation(idx)}>
                  <Text style={styleTxt}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixAssoc !== null && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                setChoixAssoc(null);
                setIndexAssoc((prev) => (prev + 1) % ASSOCIATIONS_DATA.length);
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Association suivante ➔' : 'Next Match ➔'}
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
  tabsRow: { flexDirection: 'row', gap: 6, marginBottom: 12 },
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
  tabText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  themeRow: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  themeChip: {
    flex: 1,
    backgroundColor: '#F3E5F5',
    paddingVertical: 7,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  themeChipActive: { backgroundColor: '#F77F00', borderColor: '#F77F00' },
  themeChipText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
  memoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#6A1B9A' },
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
puzzleSequence: { fontSize: 19, fontWeight: 'bold', color: '#212529', textAlign: 'center' },
optionBtn: {
backgroundColor: '#F8F5FC',
padding: 14,
borderRadius: 12,
borderWidth: 1.5,
borderColor: '#CE93D8',
alignItems: 'center',
},
optionText: { fontSize: 15.5, fontWeight: 'bold', color: '#4A148C' },
nextBtn: {
backgroundColor: '#6A1B9A',
paddingVertical: 13,
borderRadius: 12,
alignItems: 'center',
marginTop: 14,
},
nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
});