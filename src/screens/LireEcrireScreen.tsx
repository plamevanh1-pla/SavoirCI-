  import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
  atelierInitial?: 'alphabet' | 'chiffres' | 'animaux' | 'ecrire';
}

const ALPHABET_COMPLET = [
  { lettre: 'A', emoji: '🍍', mot: { fr: 'Ananas', en: 'Apple' } },
  { lettre: 'B', emoji: '🍌', mot: { fr: 'Banane', en: 'Banana' } },
  { lettre: 'C', emoji: '🍫', mot: { fr: 'Cacao', en: 'Cocoa' } },
  { lettre: 'D', emoji: '🐬', mot: { fr: 'Dauphin', en: 'Dolphin' } },
  { lettre: 'E', emoji: '🐘', mot: { fr: 'Éléphant', en: 'Elephant' } },
  { lettre: 'F', emoji: '🌸', mot: { fr: 'Fleur', en: 'Flower' } },
  { lettre: 'G', emoji: '🦒', mot: { fr: 'Girafe', en: 'Giraffe' } },
  { lettre: 'H', emoji: '🦉', mot: { fr: 'Hibou', en: 'Owl' } },
  { lettre: 'I', emoji: '🏝️', mot: { fr: 'Île', en: 'Island' } },
  { lettre: 'J', emoji: '🧃', mot: { fr: 'Jus', en: 'Juice' } },
  { lettre: 'K', emoji: '🐨', mot: { fr: 'Koala', en: 'Koala' } },
  { lettre: 'L', emoji: '🦁', mot: { fr: 'Lion', en: 'Lion' } },
  { lettre: 'M', emoji: '🥭', mot: { fr: 'Mangue', en: 'Mango' } },
  { lettre: 'N', emoji: '☁️', mot: { fr: 'Nuage', en: 'Cloud' } },
  { lettre: 'O', emoji: '🍊', mot: { fr: 'Orange', en: 'Orange' } },
  { lettre: 'P', emoji: '🦜', mot: { fr: 'Perroquet', en: 'Parrot' } },
  { lettre: 'Q', emoji: '👑', mot: { fr: 'Quatre', en: 'Queen' } },
  { lettre: 'R', emoji: '🍚', mot: { fr: 'Riz', en: 'Rice' } },
  { lettre: 'S', emoji: '☀️', mot: { fr: 'Soleil', en: 'Sun' } },
  { lettre: 'T', emoji: '🐢', mot: { fr: 'Tortue', en: 'Turtle' } },
  { lettre: 'U', emoji: '🍇', mot: { fr: 'Usine', en: 'Umbrella' } },
  { lettre: 'V', emoji: '🚲', mot: { fr: 'Vélo', en: 'Bicycle' } },
  { lettre: 'W', emoji: '🚃', mot: { fr: 'Wagon', en: 'Wagon' } },
  { lettre: 'X', emoji: '🎹', mot: { fr: 'Xylophone', en: 'Xylophone' } },
  { lettre: 'Y', emoji: '🍠', mot: { fr: 'Igname (Yam)', en: 'Yam' } },
  { lettre: 'Z', emoji: '🦓', mot: { fr: 'Zèbre', en: 'Zebra' } },
];

const ANIMAUX_EXERCICES = [
  { emoji: '🐘', nom: { fr: 'Éléphant', en: 'Elephant' }, options: { fr: ['Lion', 'Éléphant', 'Tortue'], en: ['Lion', 'Elephant', 'Turtle'] }, bonne: 1 },
  { emoji: '🦁', nom: { fr: 'Lion', en: 'Lion' }, options: { fr: ['Lion', 'Poisson', 'Singe'], en: ['Lion', 'Fish', 'Monkey'] }, bonne: 0 },
  { emoji: '🦒', nom: { fr: 'Girafe', en: 'Giraffe' }, options: { fr: ['Crocodile', 'Perroquet', 'Girafe'], en: ['Crocodile', 'Parrot', 'Giraffe'] }, bonne: 2 },
  { emoji: '🐢', nom: { fr: 'Tortue', en: 'Turtle' }, options: { fr: ['Tortue', 'Éléphant', 'Lion'], en: ['Turtle', 'Elephant', 'Lion'] }, bonne: 0 },
  { emoji: '🐊', nom: { fr: 'Crocodile', en: 'Crocodile' }, options: { fr: ['Singe', 'Crocodile', 'Girafe'], en: ['Monkey', 'Crocodile', 'Giraffe'] }, bonne: 1 },
  { emoji: '🦜', nom: { fr: 'Perroquet', en: 'Parrot' }, options: { fr: ['Poisson', 'Tortue', 'Perroquet'], en: ['Fish', 'Turtle', 'Parrot'] }, bonne: 2 },
  { emoji: '🦓', nom: { fr: 'Zèbre', en: 'Zebra' }, options: { fr: ['Zèbre', 'Chien', 'Chat'], en: ['Zebra', 'Dog', 'Cat'] }, bonne: 0 },
];

const MODELES_ANIMAUX = [
  { emoji: '🐟', label: { fr: 'Un Poisson', en: 'A Fish' } },
  { emoji: '🐢', label: { fr: 'Une Tortue', en: 'A Turtle' } },
  { emoji: '🦋', label: { fr: 'Un Papillon', en: 'A Butterfly' } },
  { emoji: '🐘', label: { fr: 'Un Éléphant', en: 'An Elephant' } },
  { emoji: '🐱', label: { fr: 'Un Chat', en: 'A Cat' } },
  { emoji: '🦜', label: { fr: 'Un Oiseau', en: 'A Bird' } },
];

interface TraitDessin {
  d: string;
  couleur: string;
}

export default function LireEcrireScreen({ langue, onGagnerEtoiles, atelierInitial = 'alphabet' }: Props) {
  const [atelier, setAtelier] = useState<'alphabet' | 'chiffres' | 'animaux' | 'ecrire'>(atelierInitial);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  const [lettreActive, setLettreActive] = useState(ALPHABET_COMPLET[0]);
  const [chiffreActif, setChiffreActif] = useState(1);

  const [indexAnimal, setIndexAnimal] = useState(0);
  const [choixAnimal, setChoixAnimal] = useState<number | null>(null);

  const [typeModeleArdoise, setTypeModeleArdoise] = useState<'lettre' | 'nombre' | 'animal'>('lettre');
  const [indexModeleArdoise, setIndexModeleArdoise] = useState(0);
  const [traits, setTraits] = useState<TraitDessin[]>([]);
  const [traitEnCours, setTraitEnCours] = useState<string>('');
  const [couleurCraie, setCouleurCraie] = useState('#FFFFFF');

  const couleurRef = useRef(couleurCraie);
  couleurRef.current = couleurCraie;
  const traitRef = useRef('');

  useEffect(() => {
    setAtelier(atelierInitial);
  }, [atelierInitial]);

  useEffect(() => {
    return () => {
      Speech.stop();
      setQuiParle(null);
    };
  }, [atelier, langue]);

  const parlerEnfant = (enfant: 'Dro' | 'Mahika', texte: string) => {
    Speech.stop();
    setQuiParle(enfant);
    Speech.speak(texte, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: enfant === 'Dro' ? 1.32 : 1.48,
      rate: 0.95,
      onDone: () => setQuiParle(null),
      onStopped: () => setQuiParle(null),
      onError: () => setQuiParle(null),
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const debut = `M ${locationX.toFixed(1)} ${locationY.toFixed(1)}`;
        traitRef.current = debut;
        setTraitEnCours(debut);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const suite = `${traitRef.current} L ${locationX.toFixed(1)} ${locationY.toFixed(1)}`;
        traitRef.current = suite;
        setTraitEnCours(suite);
      },
      onPanResponderRelease: () => {
        if (traitRef.current) {
          const finalPath = traitRef.current;
          setTraits((prev) => [...prev, { d: finalPath, couleur: couleurRef.current }]);
          traitRef.current = '';
          setTraitEnCours('');
        }
      },
    })
  ).current;
  const animalActuel = ANIMAUX_EXERCICES[indexAnimal];

  const getModeleArdoise = () => {
    if (typeModeleArdoise === 'lettre') {
      const item = ALPHABET_COMPLET[indexModeleArdoise % ALPHABET_COMPLET.length];
      return { affichage: item.lettre, nom: item.lettre };
    }
    if (typeModeleArdoise === 'nombre') {
      const num = (indexModeleArdoise % 100) + 1;
      return { affichage: String(num), nom: String(num) };
    }
    const anim = MODELES_ANIMAUX[indexModeleArdoise % MODELES_ANIMAUX.length];
    return { affichage: anim.emoji, nom: anim.label[langue] };
  };

  const modeleCourant = getModeleArdoise();

  const validerAnimal = (idx: number) => {
    if (choixAnimal !== null) return;
    setChoixAnimal(idx);
    if (idx === animalActuel.bonne) {
      onGagnerEtoiles(5);
      parlerEnfant(
        'Mahika',
        langue === 'fr'
          ? `Bravo ! C’est bien un ${animalActuel.nom.fr} !`
          : `Great job! It is an ${animalActuel.nom.en}!`
      );
    } else {
      parlerEnfant(
        'Dro',
        langue === 'fr'
          ? `Essaie encore ! Cet animal s’appelle ${animalActuel.nom.fr}.`
          : `Try again! This animal is called ${animalActuel.nom.en}.`
      );
    }
  };

  const effacerArdoise = () => {
    setTraits([]);
    setTraitEnCours('');
    traitRef.current = '';
  };

  const modeleSuivantArdoise = () => {
    effacerArdoise();
    const max =
      typeModeleArdoise === 'lettre'
        ? ALPHABET_COMPLET.length
        : typeModeleArdoise === 'nombre'
        ? 100
        : MODELES_ANIMAUX.length;
    const suivant = (indexModeleArdoise + 1) % max;
    setIndexModeleArdoise(suivant);

    if (typeModeleArdoise === 'lettre') {
      parlerEnfant('Mahika', ALPHABET_COMPLET[suivant].lettre);
    } else if (typeModeleArdoise === 'nombre') {
      parlerEnfant('Mahika', String(suivant + 1));
    } else {
      parlerEnfant('Mahika', MODELES_ANIMAUX[suivant].label[langue]);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      scrollEnabled={atelier !== 'ecrire'}
    >
      {/* BANNIÈRE DESSIN ANIMÉ : DRO & MAHIKA */}
      <View style={styles.animatedBanner}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          taille="petit"
          onPress={() =>
            parlerEnfant(
              'Dro',
              langue === 'fr'
                ? 'Bonjour ! Je suis Dro. Apprends les lettres de A à Z, compte jusqu’à 100 et dessine sur ta vraie ardoise !'
                : 'Hello! I am Dro. Learn letters A to Z, count up to 100, and draw on your real slate!'
            )
          }
        />

        <View style={styles.bannerSpeech}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '✏️ Atelier Lire, Compter & Écrire' : '✏️ Read, Count & Write'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'A–Z • Chiffres 1–100 • Vraie Ardoise'
              : 'A–Z • Numbers 1–100 • Real Slate'}
          </Text>
        </View>

        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          taille="petit"
          onPress={() =>
            parlerEnfant(
              'Mahika',
              langue === 'fr'
                ? 'Coucou ! Je suis Mahika. Regarde le modèle sur l’ardoise et reproduis-le avec ton doigt !'
                : 'Hi! I am Mahika. Look at the model on the slate and draw it with your finger!'
            )
          }
        />
      </View>

      {/* LES 4 ONGLETS D'ATELIERS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'alphabet' && styles.atelierChipActive]}
          onPress={() => setAtelier('alphabet')}
        >
          <Text style={[styles.atelierText, atelier === 'alphabet' && styles.atelierTextActive]}>
            🔤 Alphabet (A–Z)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'chiffres' && styles.atelierChipActive]}
          onPress={() => setAtelier('chiffres')}
        >
          <Text style={[styles.atelierText, atelier === 'chiffres' && styles.atelierTextActive]}>
            {langue === 'fr' ? '🔢 Chiffres (1–100)' : '🔢 Numbers (1–100)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'ecrire' && styles.atelierChipActive]}
          onPress={() => setAtelier('ecrire')}
        >
          <Text style={[styles.atelierText, atelier === 'ecrire' && styles.atelierTextActive]}>
            {langue === 'fr' ? '✍️ Vraie Ardoise' : '✍️ Real Slate'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'animaux' && styles.atelierChipActive]}
          onPress={() => setAtelier('animaux')}
        >
          <Text style={[styles.atelierText, atelier === 'animaux' && styles.atelierTextActive]}>
            {langue === 'fr' ? '🦁 Animaux & Images' : '🦁 Animals & Pictures'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ATELIER 1 : ALPHABET COMPLET A–Z */}
      {atelier === 'alphabet' && (
        <View style={styles.card}>
          <View style={styles.showcaseBox}>
            <Text style={styles.bigLetter}>{lettreActive.lettre}</Text>
            <Text style={styles.bigEmoji}>{lettreActive.emoji}</Text>
            <Text style={styles.bigWord}>{lettreActive.mot[langue]}</Text>
          </View>

          <View style={styles.lettersGrid}>
            {ALPHABET_COMPLET.map((item) => {
              const sel = lettreActive.lettre === item.lettre;
              return (
                <TouchableOpacity
                  key={item.lettre}
                  style={[styles.letterBtn, sel && styles.letterBtnActive]}
                  onPress={() => {
                    setLettreActive(item);
                    parlerEnfant(
                      'Dro',
                      langue === 'fr'
                        ? `${item.lettre}, comme ${item.mot.fr}`
                        : `${item.lettre}, for ${item.mot.en}`
                    );
                  }}
                >
                  <Text style={[styles.letterBtnText, sel && { color: '#FFFFFF' }]}>
                    {item.lettre}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* ATELIER 2 : COMPTER LES CHIFFRES DE 1 À 100 */}
      {atelier === 'chiffres' && (
        <View style={styles.card}>
          <View style={styles.showcaseBox}>
            <Text style={styles.bigLetter}>{chiffreActif}</Text>
            <Text style={styles.tensInfo}>
              {langue === 'fr'
                ? `${Math.floor(chiffreActif / 10)} dizaine(s) et ${chiffreActif % 10} unité(s)`
                : `${Math.floor(chiffreActif / 10)} ten(s) and ${chiffreActif % 10} unit(s)`}
            </Text>
            <Text style={styles.countingEmojis}>
              {'🥭 '.repeat(Math.min(chiffreActif, 10))}
            </Text>
          </View>

          <View style={styles.numbersScrollBox}>
            <ScrollView nestedScrollEnabled showsVerticalScrollIndicator>
              <View style={styles.lettersGrid}>
                {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => {
                  const sel = chiffreActif === num;
                  return (
                    <TouchableOpacity
                      key={num}
                      style={[styles.numBtn, sel && styles.letterBtnActive]}
                      onPress={() => {
                        setChiffreActif(num);
                        parlerEnfant('Mahika', `${num}`);
                      }}
                    >
                      <Text style={[styles.numBtnText, sel && { color: '#FFFFFF' }]}>{num}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>
      )}

             {/* ATELIER 3 : VRAIE ARDOISE D'ÉCOLE (TRAIT CONTINU SANS COUPURE + MODÈLE À REPRODUIRE) */}
      {atelier === 'ecrire' && (
        <View style={styles.card}>
          <View style={styles.modelTypeRow}>
            <TouchableOpacity
              style={[styles.typePill, typeModeleArdoise === 'lettre' && styles.typePillActive]}
              onPress={() => {
                setTypeModeleArdoise('lettre');
                setIndexModeleArdoise(0);
                effacerArdoise();
              }}
            >
              <Text style={[styles.typePillText, typeModeleArdoise === 'lettre' && { color: '#FFFFFF' }]}>
                A–Z
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typePill, typeModeleArdoise === 'nombre' && styles.typePillActive]}
              onPress={() => {
                setTypeModeleArdoise('nombre');
                setIndexModeleArdoise(0);
                effacerArdoise();
              }}
            >
              <Text style={[styles.typePillText, typeModeleArdoise === 'nombre' && { color: '#FFFFFF' }]}>
                1–100
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typePill, typeModeleArdoise === 'animal' && styles.typePillActive]}
              onPress={() => {
                setTypeModeleArdoise('animal');
                setIndexModeleArdoise(0);
                effacerArdoise();
              }}
            >
              <Text style={[styles.typePillText, typeModeleArdoise === 'animal' && { color: '#FFFFFF' }]}>
                {langue === 'fr' ? '🐾 Animaux' : '🐾 Animals'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paperModelBox}>
            <View>
              <Text style={styles.paperModelLabel}>
                {langue === 'fr' ? '👀 Modèle à reproduire :' : '👀 Model to copy:'}
              </Text>
              <Text style={styles.paperModelSub}>{modeleCourant.nom}</Text>
            </View>
            <Text style={styles.paperModelBig}>{modeleCourant.affichage}</Text>
            <TouchableOpacity style={styles.clearBtn} onPress={effacerArdoise}>
              <Feather name="trash-2" size={14} color="#FFFFFF" />
              <Text style={styles.clearBtnText}>{langue === 'fr' ? 'Effacer' : 'Clear'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.slateWoodFrame}>
            <View style={styles.slateSurface} {...panResponder.panHandlers}>
              <Svg height="100%" width="100%">
                {traits.map((t, index) => (
                  <Path
                    key={index}
                    d={t.d}
                    stroke={t.couleur}
                    strokeWidth={5}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
                {traitEnCours ? (
                  <Path
                    d={traitEnCours}
                    stroke={couleurCraie}
                    strokeWidth={5}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
              </Svg>
            </View>
          </View>

          <View style={styles.boardControls}>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {['#FFFFFF', '#FFF59D', '#FFAB40', '#69F0AE'].map((col) => (
                <TouchableOpacity
                  key={col}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: col },
                    couleurCraie === col && styles.colorCircleActive,
                  ]}
                  onPress={() => setCouleurCraie(col)}
                />
              ))}
            </View>

            <TouchableOpacity style={styles.nextModelBtn} onPress={modeleSuivantArdoise}>
              <Text style={styles.nextModelText}>
                {langue === 'fr' ? 'Modèle suivant ➔' : 'Next Model ➔'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ATELIER 4 : EXERCICE DES ANIMAUX AVEC IMAGES */}
      {atelier === 'animaux' && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {langue === 'fr' ? 'Quel est le nom de cet animal ?' : 'What is the name of this animal?'}
          </Text>

          <TouchableOpacity
            style={styles.animalImageBox}
            onPress={() => parlerEnfant('Dro', animalActuel.nom[langue])}
          >
            <Text style={{ fontSize: 78 }}>{animalActuel.emoji}</Text>
            <View style={styles.listenBadge}>
              <Feather name="volume-2" size={14} color="#6A1B9A" />
              <Text style={styles.listenBadgeText}>
                {langue === 'fr' ? 'Écouter le nom' : 'Hear name'}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={{ gap: 10 }}>
            {animalActuel.options[langue].map((opt, idx) => {
              const estBonne = idx === animalActuel.bonne;
              const estChoisi = choixAnimal === idx;
              const styleBtn: any[] = [styles.animalOptionBtn];
              const styleTxt: any[] = [styles.animalOptionText];

              if (choixAnimal !== null) {
                if (estBonne) {
                  styleBtn.push({ backgroundColor: '#2E7D32', borderColor: '#2E7D32' });
                  styleTxt.push({ color: '#FFFFFF' });
                } else if (estChoisi) {
                  styleBtn.push({ backgroundColor: '#C62828', borderColor: '#C62828' });
                  styleTxt.push({ color: '#FFFFFF' });
                }
              }

              return (
                <TouchableOpacity key={idx} style={styleBtn} onPress={() => validerAnimal(idx)}>
                  <Text style={styleTxt}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixAnimal !== null && (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                setChoixAnimal(null);
                setIndexAnimal((prev) => (prev + 1) % ANIMAUX_EXERCICES.length);
              }}
            >
              <Text style={styles.primaryBtnText}>
                {langue === 'fr' ? 'Animal suivant ➔' : 'Next animal ➔'}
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
  animatedBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: '#CE93D8',
    gap: 8,
  },
  bannerSpeech: { flex: 1, paddingHorizontal: 4 },
  bannerTitle: { fontSize: 13.5, fontWeight: 'bold', color: '#6A1B9A' },
  bannerSub: { fontSize: 11, color: '#555555', marginTop: 2 },
  tabsRow: { gap: 8, paddingBottom: 12 },
  atelierChip: { backgroundColor: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: '#CE93D8' },
  atelierChipActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  atelierText: { fontSize: 12.5, fontWeight: 'bold', color: '#6A1B9A' },
  atelierTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E1BEE7' },
  sectionTitle: { fontSize: 14.5, fontWeight: 'bold', color: '#6A1B9A', marginBottom: 10 },
  showcaseBox: { backgroundColor: '#F3E5F5', borderRadius: 16, padding: 14, alignItems: 'center', marginBottom: 12 },
  bigLetter: { fontSize: 44, fontWeight: 'bold', color: '#6A1B9A' },
  bigEmoji: { fontSize: 44, marginVertical: 2 },
  bigWord: { fontSize: 17, fontWeight: 'bold', color: '#4A148C' },
  tensInfo: { fontSize: 12.5, fontWeight: 'bold', color: '#E65100', marginVertical: 4 },
  countingEmojis: { fontSize: 20, textAlign: 'center', marginTop: 4 },
  lettersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, justifyContent: 'center' },
  letterBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8F5FC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#CE93D8' },
  letterBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  letterBtnText: { fontSize: 16, fontWeight: 'bold', color: '#6A1B9A' },
  numbersScrollBox: { height: 220 },
  numBtn: { width: 46, height: 40, borderRadius: 10, backgroundColor: '#F8F5FC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#CE93D8' },
  numBtnText: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A' },
  modelTypeRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  typePill: { flex: 1, backgroundColor: '#F3E5F5', paddingVertical: 8, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#CE93D8' },
  typePillActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  typePillText: { fontSize: 12.5, fontWeight: 'bold', color: '#6A1B9A' },
  paperModelBox: {
    backgroundColor: '#FFFDE7',
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: '#FFE082',
  },
  paperModelLabel: { fontSize: 11.5, fontWeight: 'bold', color: '#6D4C41' },
  paperModelSub: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A' },
  paperModelBig: { fontSize: 38, fontWeight: 'bold', color: '#212529' },
  clearBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#C62828', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 10 },
clearBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
slateWoodFrame: {
backgroundColor: '#6D4C41',
padding: 8,
borderRadius: 16,
elevation: 4,
},
slateSurface: {
height: 230,
backgroundColor: '#1C2526',
borderRadius: 10,
borderWidth: 1,
borderColor: '#37474F',
overflow: 'hidden',
},
boardControls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
colorCircle: { width: 26, height: 26, borderRadius: 13, borderWidth: 1, borderColor: '#999' },
colorCircleActive: { borderWidth: 3, borderColor: '#6A1B9A' },
nextModelBtn: { backgroundColor: '#6A1B9A', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 10 },
nextModelText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
animalImageBox: { backgroundColor: '#F8F5FC', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 14, borderWidth: 1, borderColor: '#E1BEE7' },
listenBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#F3E5F5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
listenBadgeText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
animalOptionBtn: { backgroundColor: '#F8F5FC', padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1.5, borderColor: '#CE93D8' },
animalOptionText: { fontSize: 16, fontWeight: 'bold', color: '#4A148C' },
primaryBtn: { backgroundColor: '#6A1B9A', paddingVertical: 13, borderRadius: 12, alignItems: 'center', marginTop: 14 },
primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});