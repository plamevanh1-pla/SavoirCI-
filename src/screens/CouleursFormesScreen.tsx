import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { COULEURS_DATA, FORMES_DATA } from '../data/modulesData';
import { Langue } from '../data/savoirData';
import { jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

export default function CouleursFormesScreen({ langue, onGagnerEtoiles }: Props) {
  const [onglet, setOnglet] = useState<'couleurs' | 'formes' | 'jeu'>('couleurs');
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);

  const [indexQuestion, setIndexQuestion] = useState(0);
  const [choixJeu, setChoixJeu] = useState<number | null>(null);

     const QUESTIONS_ASSOCIATION = [
    {
      question: { fr: 'Quelle couleur a la banane mûre 🍌 ?', en: 'What color is a ripe banana 🍌?' },
      options: { fr: ['Bleu 🌊', 'Jaune ☀️', 'Violet 🍇'], en: ['Blue 🌊', 'Yellow ☀️', 'Purple 🍇'] },
      bonne: 1,
    },
    {
      question: { fr: 'Quelle forme a un ballon rond ⚽ ?', en: 'What shape is a round ball ⚽?' },
      options: { fr: ['Un Carré 🟧', 'Un Triangle 🔺', 'Un Cercle 🟣'], en: ['Square 🟧', 'Triangle 🔺', 'Circle 🟣'] },
      bonne: 2,
    },
    {
      question: { fr: 'Quelle couleur ont les feuilles des arbres 🌿 ?', en: 'What color are tree leaves 🌿?' },
      options: { fr: ['Vert 🌿', 'Orange 🍊', 'Rouge ❤️'], en: ['Green 🌿', 'Orange 🍊', 'Red ❤️'] },
      bonne: 0,
    },
    {
      question: { fr: 'Combien de côtés égaux a un Carré 🟧 ?', en: 'How many equal sides does a Square 🟧 have?' },
      options: { fr: ['3 côtés', '4 côtés', '5 côtés'], en: ['3 sides', '4 sides', '5 sides'] },
      bonne: 1,
    },
    {
      question: { fr: 'Quelle couleur a le cacao et le chocolat 🍫 ?', en: 'What color is cocoa and chocolate 🍫?' },
      options: { fr: ['Marron 🍫', 'Rose 🌸', 'Turquoise 🐬'], en: ['Brown 🍫', 'Pink 🌸', 'Turquoise 🐬'] },
      bonne: 0,
    },
    {
      question: { fr: 'Quelle forme a un œuf 🥚 ou une mangue 🥭 ?', en: 'What shape is an egg 🥚 or a mango 🥭?' },
      options: { fr: ['Un Triangle 🔺', 'Un Ovale 🥚', 'Un Carré 🟧'], en: ['Triangle 🔺', 'Oval 🥚', 'Square 🟧'] },
      bonne: 1,
    },
    {
      question: { fr: 'Quelle couleur a l’océan et le grand ciel 🌊 ?', en: 'What color is the ocean and sky 🌊?' },
      options: { fr: ['Noir 🌑', 'Bleu 🌊', 'Orange 🍊'], en: ['Black 🌑', 'Blue 🌊', 'Orange 🍊'] },
      bonne: 1,
    },
    {
      question: { fr: 'Quelle forme a le tableau vert de la classe ?', en: 'What shape is the classroom blackboard?' },
      options: { fr: ['Un Rectangle 🟩', 'Un Cercle 🟣', 'Une Étoile ⭐'], en: ['Rectangle 🟩', 'Circle 🟣', 'Star ⭐'] },
      bonne: 0,
    },
    {
      question: { fr: 'Quelle couleur a la colombe de la paix 🕊️ ?', en: 'What color is the dove of peace 🕊️?' },
      options: { fr: ['Gris 🐘', 'Blanc 🕊️', 'Violet 🍇'], en: ['Gray 🐘', 'White 🕊️', 'Purple 🍇'] },
      bonne: 1,
    },
    {
      question: { fr: 'Quelle forme brille la nuit avec 5 pointes ⭐ ?', en: 'What shape shines at night with 5 points ⭐?' },
      options: { fr: ['Le Losange 🔶', 'Le Cœur ❤️', 'L’Étoile ⭐'], en: ['Diamond 🔶', 'Heart ❤️', 'Star ⭐'] },
      bonne: 2,
    },
  ];


  useEffect(() => {
    return () => {
      Speech.stop();
      setQuiParle(null);
    };
  }, [onglet, langue]);

  const parler = (perso: 'Dro' | 'Mahika', texte: string, avecBravo = false) => {
    Speech.stop();
    setQuiParle(perso);
    setBravo(avecBravo);
    Speech.speak(texte, {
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

  const qActuelle = QUESTIONS_ASSOCIATION[indexQuestion];

  const validerAssociation = (idx: number) => {
    if (choixJeu !== null) return;
    setChoixJeu(idx);
    if (idx === qActuelle.bonne) {
      onGagnerEtoiles(5);
      parler(
        'Mahika',
        langue === 'fr'
          ? 'Bravo ! Tu as trouvé la bonne association ! Dro et moi t’applaudissons !'
          : 'Great job! You found the right match! Dro and I applaud you!',
        true
      );
    } else {
      parler(
        'Dro',
        langue === 'fr'
          ? 'Ce n’est pas grave, essaie encore ! Tu vas y arriver !'
          : 'That is okay, try again! You can do it!',
        false
      );
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* BANNIÈRE DRO & MAHIKA AVEC APPLAUDISSEMENTS */}
      <View style={styles.banner}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          applaudit={bravo}
          taille="petit"
          onPress={() =>
            parler(
              'Dro',
              langue === 'fr'
                ? 'Touche une couleur ou une forme pour entendre son nom !'
                : 'Tap a color or shape to hear its name!'
            )
          }
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '🎨 Couleurs & Formes' : '🎨 Colors & Shapes'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'Reconnaissance, sons et jeu d’association'
              : 'Recognition, sounds, and matching game'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
          onPress={() =>
            parler(
              'Mahika',
              langue === 'fr'
                ? 'Amuse-toi à associer chaque objet à sa couleur et sa forme !'
                : 'Have fun matching each object to its color and shape!'
            )
          }
        />
      </View>

      {/* LES 3 ONGLETS */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'couleurs' && styles.tabBtnActive]}
          onPress={() => setOnglet('couleurs')}
        >
          <Text style={[styles.tabText, onglet === 'couleurs' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🌈 Couleurs' : '🌈 Colors'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'formes' && styles.tabBtnActive]}
          onPress={() => setOnglet('formes')}
        >
          <Text style={[styles.tabText, onglet === 'formes' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🔺 Formes' : '🔺 Shapes'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'jeu' && styles.tabBtnActive]}
          onPress={() => {
            setChoixJeu(null);
            setOnglet('jeu');
          }}
        >
          <Text style={[styles.tabText, onglet === 'jeu' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🎯 Association' : '🎯 Matching'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ONGLET 1 : COULEURS */}
      {onglet === 'couleurs' && (
        <View style={styles.grid}>
          {COULEURS_DATA.map((col) => (
            <TouchableOpacity
              key={col.id}
              style={[styles.colorCard, { borderColor: col.hex }]}
              onPress={() =>
                parler(
                  'Mahika',
                  langue === 'fr'
                    ? `${col.nom.fr}. ${col.objet.fr}.`
                    : `${col.nom.en}. ${col.objet.en}.`
                )
              }
            >
              <View style={[styles.colorCircle, { backgroundColor: col.hex }]}>
                <Text style={{ fontSize: 28 }}>{col.emoji}</Text>
              </View>
              <Text style={styles.cardTitle}>{col.nom[langue]}</Text>
              <Text style={styles.cardSub}>{col.objet[langue]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* ONGLET 2 : FORMES */}
      {onglet === 'formes' && (
        <View style={styles.grid}>
          {FORMES_DATA.map((forme) => (
            <TouchableOpacity
              key={forme.id}
              style={styles.shapeCard}
              onPress={() =>
                parler(
                  'Dro',
                  langue === 'fr'
                    ? `${forme.nom.fr}. ${forme.cotes.fr}. ${forme.exemple.fr}.`
                    : `${forme.nom.en}. ${forme.cotes.en}. ${forme.exemple.en}.`
                )
              }
            >
              <Text style={{ fontSize: 44, marginBottom: 6 }}>{forme.emoji}</Text>
              <Text style={styles.cardTitle}>{forme.nom[langue]}</Text>
              <Text style={styles.shapeBadge}>{forme.cotes[langue]}</Text>
              <Text style={styles.cardSub}>{forme.exemple[langue]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* ONGLET 3 : JEU D'ASSOCIATION */}
      {onglet === 'jeu' && (
        <View style={styles.quizCard}>
          <Text style={styles.quizStep}>
            {indexQuestion + 1} / {QUESTIONS_ASSOCIATION.length}
          </Text>
          <Text style={styles.quizQuestion}>{qActuelle.question[langue]}</Text>

          <View style={{ gap: 10, marginTop: 14 }}>
            {qActuelle.options[langue].map((opt, idx) => {
              const estBonne = idx === qActuelle.bonne;
              const estChoisi = choixJeu === idx;
              const styleOpt: any[] = [styles.optionBtn];
              const styleTxt: any[] = [styles.optionText];

              if (choixJeu !== null) {
                if (estBonne) {
                  styleOpt.push({ backgroundColor: '#2E7D32', borderColor: '#2E7D32' });
                  styleTxt.push({ color: '#FFFFFF' });
                } else if (estChoisi) {
                  styleOpt.push({ backgroundColor: '#C62828', borderColor: '#C62828' });
                  styleTxt.push({ color: '#FFFFFF' });
                }
              }

              return (
                <TouchableOpacity key={idx} style={styleOpt} onPress={() => validerAssociation(idx)}>
                  <Text style={styleTxt}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixJeu !== null && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                setChoixJeu(null);
                setIndexQuestion((prev) => (prev + 1) % QUESTIONS_ASSOCIATION.length);
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Question suivante ➔' : 'Next question ➔'}
              </Text>
              <Feather name="arrow-right" size={16} color="#FFFFFF" />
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
  tabText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  colorCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    alignItems: 'center',
    borderWidth: 2.5,
    elevation: 2,
  },
  colorCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shapeCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CE93D8',
    elevation: 2,
  },
  shapeBadge: {
    backgroundColor: '#F3E5F5',
    color: '#6A1B9A',
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginVertical: 4,
  },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#212529', textAlign: 'center' },
  cardSub: { fontSize: 11, color: '#555555', textAlign: 'center', marginTop: 3 },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  quizStep: { fontSize: 12, fontWeight: 'bold', color: '#8E24AA', marginBottom: 6 },
  quizQuestion: { fontSize: 17, fontWeight: 'bold', color: '#212529', lineHeight: 24 },
  optionBtn: {
    backgroundColor: '#F8F5FC',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CE93D8',
    alignItems: 'center',
  },
  optionText: { fontSize: 15, fontWeight: 'bold', color: '#4A148C' },
  nextBtn: {
    backgroundColor: '#6A1B9A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    gap: 8,
    marginTop: 14,
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
});
