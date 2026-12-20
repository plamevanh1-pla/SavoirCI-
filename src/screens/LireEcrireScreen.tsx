import { jouerLettreIA } from '../utils/voixIA';
  import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import PersonnageAnime from '../components/PersonnageAnime';
import { ANIMAUX_COMPLETS_DATA } from '../data/modulesData';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
  atelierInitial?: 'alphabet' | 'ecrire' | 'cahier' | 'dessin' | 'animaux';
}

const ALPHABET_COMPLET = [
  { maj: 'A', min: 'a', emoji: '🍍', mot: { fr: 'Ananas', en: 'Apple' } },
  { maj: 'B', min: 'b', emoji: '🍌', mot: { fr: 'Banane', en: 'Banana' } },
  { maj: 'C', min: 'c', emoji: '🍫', mot: { fr: 'Cacao', en: 'Cocoa' } },
  { maj: 'D', min: 'd', emoji: '🐬', mot: { fr: 'Dauphin', en: 'Dolphin' } },
  { maj: 'E', min: 'e', emoji: '🐘', mot: { fr: 'Éléphant', en: 'Elephant' } },
  { maj: 'F', min: 'f', emoji: '🌸', mot: { fr: 'Fleur', en: 'Flower' } },
  { maj: 'G', min: 'g', emoji: '🦒', mot: { fr: 'Girafe', en: 'Giraffe' } },
  { maj: 'H', min: 'h', emoji: '🦉', mot: { fr: 'Hibou', en: 'Owl' } },
  { maj: 'I', min: 'i', emoji: '🏝️', mot: { fr: 'Île', en: 'Island' } },
  { maj: 'J', min: 'j', emoji: '🧃', mot: { fr: 'Jus', en: 'Juice' } },
  { maj: 'K', min: 'k', emoji: '🐨', mot: { fr: 'Koala', en: 'Koala' } },
  { maj: 'L', min: 'l', emoji: '🦁', mot: { fr: 'Lion', en: 'Lion' } },
  { maj: 'M', min: 'm', emoji: '🥭', mot: { fr: 'Mangue', en: 'Mango' } },
  { maj: 'N', min: 'n', emoji: '☁️', mot: { fr: 'Nuage', en: 'Cloud' } },
  { maj: 'O', min: 'o', emoji: '🍊', mot: { fr: 'Orange', en: 'Orange' } },
  { maj: 'P', min: 'p', emoji: '🦜', mot: { fr: 'Perroquet', en: 'Parrot' } },
  { maj: 'Q', min: 'q', emoji: '👑', mot: { fr: 'Quatre', en: 'Queen' } },
  { maj: 'R', min: 'r', emoji: '🍚', mot: { fr: 'Riz', en: 'Rice' } },
  { maj: 'S', min: 's', emoji: '☀️', mot: { fr: 'Soleil', en: 'Sun' } },
  { maj: 'T', min: 't', emoji: '🐢', mot: { fr: 'Tortue', en: 'Turtle' } },
  { maj: 'U', min: 'u', emoji: '🍇', mot: { fr: 'Usine', en: 'Umbrella' } },
  { maj: 'V', min: 'v', emoji: '🚲', mot: { fr: 'Vélo', en: 'Bicycle' } },
  { maj: 'W', min: 'w', emoji: '🚃', mot: { fr: 'Wagon', en: 'Wagon' } },
  { maj: 'X', min: 'x', emoji: '🎹', mot: { fr: 'Xylophone', en: 'Xylophone' } },
  { maj: 'Y', min: 'y', emoji: '🍠', mot: { fr: 'Igname (Yam)', en: 'Yam' } },
  { maj: 'Z', min: 'z', emoji: '🦓', mot: { fr: 'Zèbre', en: 'Zebra' } },
];

const PAGES_CAHIER = [
  { titre: { fr: 'Page 1/26 : Alphabet (A a - D d)', en: 'Page 1/26: Alphabet (A a - D d)' }, modele1: 'A   a   B   b', modele2: 'C   c   D   d' },
  { titre: { fr: 'Page 2/26 : Alphabet (E e - H h)', en: 'Page 2/26: Alphabet (E e - H h)' }, modele1: 'E   e   F   f', modele2: 'G   g   H   h' },
  { titre: { fr: 'Page 3/26 : Alphabet (I i - L l)', en: 'Page 3/26: Alphabet (I i - L l)' }, modele1: 'I   i   J   j', modele2: 'K   k   L   l' },
  { titre: { fr: 'Page 4/26 : Alphabet (M m - P p)', en: 'Page 4/26: Alphabet (M m - P p)' }, modele1: 'M   m   N   n', modele2: 'O   o   P   p' },
  { titre: { fr: 'Page 5/26 : Alphabet (Q q - U u)', en: 'Page 5/26: Alphabet (Q q - U u)' }, modele1: 'Q   q   R   r   S   s', modele2: 'T   t   U   u' },
  { titre: { fr: 'Page 6/26 : Alphabet (V v - Z z)', en: 'Page 6/26: Alphabet (V v - Z z)' }, modele1: 'V   v   W   w   X   x', modele2: 'Y   y   Z   z' },
  { titre: { fr: 'Page 7/26 : Nombres (1 à 10)', en: 'Page 7/26: Numbers (1 to 10)' }, modele1: '1   2   3   4   5', modele2: '6   7   8   9   10' },
  { titre: { fr: 'Page 8/26 : Nombres (11 à 20)', en: 'Page 8/26: Numbers (11 to 20)' }, modele1: '11   12   13   14   15', modele2: '16   17   18   19   20' },
  { titre: { fr: 'Page 9/26 : Nombres (21 à 30)', en: 'Page 9/26: Numbers (21 to 30)' }, modele1: '21   22   23   24   25', modele2: '26   27   28   29   30' },
  { titre: { fr: 'Page 10/26 : Nombres (31 à 40)', en: 'Page 10/26: Numbers (31 to 40)' }, modele1: '31   32   33   34   35', modele2: '36   37   38   39   40' },
  { titre: { fr: 'Page 11/26 : Nombres (41 à 50)', en: 'Page 11/26: Numbers (41 to 50)' }, modele1: '41   42   43   44   45', modele2: '46   47   48   49   50' },
  { titre: { fr: 'Page 12/26 : Nombres (51 à 60)', en: 'Page 12/26: Numbers (51 to 60)' }, modele1: '51   52   53   54   55', modele2: '56   57   58   59   60' },
  { titre: { fr: 'Page 13/26 : Nombres (61 à 70)', en: 'Page 13/26: Numbers (61 to 70)' }, modele1: '61   62   63   64   65', modele2: '66   67   68   69   70' },
  { titre: { fr: 'Page 14/26 : Nombres (71 à 80)', en: 'Page 14/26: Numbers (71 to 80)' }, modele1: '71   72   73   74   75', modele2: '76   77   78   79   80' },
  { titre: { fr: 'Page 15/26 : Nombres (81 à 90)', en: 'Page 15/26: Numbers (81 to 90)' }, modele1: '81   82   83   84   85', modele2: '86   87   88   89   90' },
  { titre: { fr: 'Page 16/26 : Nombres (91 à 100)', en: 'Page 16/26: Numbers (91 to 100)' }, modele1: '91   92   93   94   95', modele2: '96   97   98   99   100' },
  { titre: { fr: 'Page 17/26 : Syllabes (b - c - d)', en: 'Page 17/26: Syllables (b - c - d)' }, modele1: 'ba   be   bi   bo   bu', modele2: 'ca   co   da   de   di' },
  { titre: { fr: 'Page 18/26 : Syllabes (f - g - l)', en: 'Page 18/26: Syllables (f - g - l)' }, modele1: 'fa   fe   fi   fo   fu', modele2: 'la   le   li   lo   lu' },
  { titre: { fr: 'Page 19/26 : Syllabes (m - n - p)', en: 'Page 19/26: Syllables (m - n - p)' }, modele1: 'ma   me   mi   mo   mu', modele2: 'pa   pe   pi   po   pu' },
  { titre: { fr: 'Page 20/26 : Syllabes (r - s - t)', en: 'Page 20/26: Syllables (r - s - t)' }, modele1: 'ra   re   ri   ro   ru', modele2: 'sa   se   ta   te   ti' },
  { titre: { fr: 'Page 21/26 : La Famille', en: 'Page 21/26: The Family' }, modele1: 'papa   maman   bébé', modele2: 'frère   sœur   famille' },
  { titre: { fr: 'Page 22/26 : L’École', en: 'Page 22/26: School' }, modele1: 'école   élève   classe', modele2: 'livre   cahier   craie' },
  { titre: { fr: 'Page 23/26 : Les Fruits de CI', en: 'Page 23/26: Fruits of CI' }, modele1: 'mangue   banane   ananas', modele2: 'orange   papaye   cacao' },
  { titre: { fr: 'Page 24/26 : Les Animaux', en: 'Page 24/26: Animals' }, modele1: 'lion   éléphant   tortue', modele2: 'girafe   zèbre   perroquet' },
  { titre: { fr: 'Page 25/26 : Villes de Côte d’Ivoire', en: 'Page 25/26: Cities of CI' }, modele1: 'Abidjan   Bouaké   Man', modele2: 'Yamoussoukro   Korhogo' },
  { titre: { fr: 'Page 26/26 : Phrases d’Encouragement', en: 'Page 26/26: Sentences' }, modele1: 'Je sais lire et écrire.', modele2: 'Bravo Dro et Mahika !' },
];

const MODELES_CALQUE_DESSIN = [
  { type: 'Animal', valeur: '🐘', nom: { fr: 'Éléphant', en: 'Elephant' } },
  { type: 'Animal', valeur: '🦁', nom: { fr: 'Lion', en: 'Lion' } },
  { type: 'Animal', valeur: '🐢', nom: { fr: 'Tortue', en: 'Turtle' } },
  { type: 'Animal', valeur: '🦋', nom: { fr: 'Papillon', en: 'Butterfly' } },
  { type: 'Lettre', valeur: 'A a', nom: { fr: 'Lettre A a', en: 'Letter A a' } },
  { type: 'Lettre', valeur: 'B b', nom: { fr: 'Lettre B b', en: 'Letter B b' } },
  { type: 'Chiffre', valeur: '1 2 3', nom: { fr: 'Chiffres 1 2 3', en: 'Numbers 1 2 3' } },
  { type: 'Chiffre', valeur: '4 5 6', nom: { fr: 'Chiffres 4 5 6', en: 'Numbers 4 5 6' } },
];

interface TraitDessin {
  d: string;
  couleur: string;
  epaisseur: number;
}
export default function LireEcrireScreen({ langue, onGagnerEtoiles, atelierInitial = 'alphabet' }: Props) {
  const [atelier, setAtelier] = useState<'alphabet' | 'ecrire' | 'cahier' | 'dessin' | 'animaux'>(atelierInitial);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);

  const [lettreActive, setLettreActive] = useState(ALPHABET_COMPLET[0]);

  const [typeArdoise, setTypeArdoise] = useState<'maj' | 'min' | 'num'>('maj');
  const [indexArdoise, setIndexArdoise] = useState(0);
  const [traitsArdoise, setTraitsArdoise] = useState<TraitDessin[]>([]);
  const [couleurCraie, setCouleurCraie] = useState('#FFFFFF');

  const [pageCahier, setPageCahier] = useState(0);
  const [traitsParPage, setTraitsParPage] = useState<Record<number, TraitDessin[]>>({});
  const [couleurStyloCahier, setCouleurStyloCahier] = useState('#1565C0');

  const [indexCalque, setIndexCalque] = useState(0);
  const [outilDessin, setOutilDessin] = useState<'crayon' | 'feutre'>('feutre');
  const [couleurFeutre, setCouleurFeutre] = useState('#E53935');
  const [traitsDessin, setTraitsDessin] = useState<TraitDessin[]>([]);

  const [traitEnCours, setTraitEnCours] = useState('');
  const traitRef = useRef('');
  const atelierRef = useRef(atelier);
  atelierRef.current = atelier;
  const pageRef = useRef(pageCahier);
  pageRef.current = pageCahier;

  const couleurActiveRef = useRef('#FFFFFF');
  const epaisseurActiveRef = useRef(5);

  if (atelier === 'ecrire') {
    couleurActiveRef.current = couleurCraie;
    epaisseurActiveRef.current = 5;
  } else if (atelier === 'cahier') {
    couleurActiveRef.current = couleurStyloCahier;
    epaisseurActiveRef.current = 3.5;
  } else if (atelier === 'dessin') {
    couleurActiveRef.current = couleurFeutre;
    epaisseurActiveRef.current = outilDessin === 'crayon' ? 3 : 10;
  }

  const [modeAnimaux, setModeAnimaux] = useState<'decouvrir' | 'quiz'>('decouvrir');
  const [animalSelectionne, setAnimalSelectionne] = useState(ANIMAUX_COMPLETS_DATA[0]);
  const [indexQuizAnimal, setIndexQuizAnimal] = useState(0);
  const [choixAnimal, setChoixAnimal] = useState<number | null>(null);

  useEffect(() => {
    setAtelier(atelierInitial);
  }, [atelierInitial]);

  useEffect(() => {
    return () => {
      Speech.stop();
      setQuiParle(null);
    };
  }, [atelier, langue]);

  const parlerEnfant = (enfant: 'Dro' | 'Mahika', texte: string, avecBravo = false) => {
    Speech.stop();
    setQuiParle(enfant);
    setBravo(avecBravo);
    if (langue==="fr" && texte.length < 30) { const l=ALPHABET_COMPLET.find(x => texte.startsWith(x.maj + ",")); if(l?.maj){ jouerLettreIA(l.maj,langue,l.mot.en,()=>{setQuiParle(null);setBravo(false);}); return; } } Speech.speak(texte, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: enfant === 'Dro' ? 1.32 : 1.48,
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

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const debut = 'M ' + locationX.toFixed(1) + ' ' + locationY.toFixed(1);
        traitRef.current = debut;
        setTraitEnCours(debut);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const suite = traitRef.current + ' L ' + locationX.toFixed(1) + ' ' + locationY.toFixed(1);
        traitRef.current = suite;
        setTraitEnCours(suite);
      },
      onPanResponderRelease: () => {
        if (!traitRef.current) return;
        const nouveauTrait: TraitDessin = {
          d: traitRef.current,
          couleur: couleurActiveRef.current,
          epaisseur: epaisseurActiveRef.current,
        };
        if (atelierRef.current === 'ecrire') {
          setTraitsArdoise((prev) => [...prev, nouveauTrait]);
        } else if (atelierRef.current === 'cahier') {
          const p = pageRef.current;
          setTraitsParPage((prev) => ({
            ...prev,
            [p]: [...(prev[p] || []), nouveauTrait],
          }));
        } else if (atelierRef.current === 'dessin') {
          setTraitsDessin((prev) => [...prev, nouveauTrait]);
        }
        traitRef.current = '';
        setTraitEnCours('');
      },
    })
  ).current;

  const getModeleArdoise = () => {
    if (typeArdoise === 'maj') {
      const item = ALPHABET_COMPLET[indexArdoise % ALPHABET_COMPLET.length];
      return { affichage: item.maj, nom: (langue === 'fr' ? 'Majuscule ' : 'Uppercase ') + item.maj };
    }
    if (typeArdoise === 'min') {
      const item = ALPHABET_COMPLET[indexArdoise % ALPHABET_COMPLET.length];
      return { affichage: item.min, nom: (langue === 'fr' ? 'Minuscule ' : 'Lowercase ') + item.min };
    }
    const num = (indexArdoise % 100) + 1;
    return { affichage: String(num), nom: (langue === 'fr' ? 'Nombre ' : 'Number ') + num };
  };

  const modeleArdoiseCourant = getModeleArdoise();
  const pageActuelleCahier = PAGES_CAHIER[pageCahier];
  const traitsPageActuelle = traitsParPage[pageCahier] || [];
  const calqueActuel = MODELES_CALQUE_DESSIN[indexCalque];

  const animalQuizActuel = ANIMAUX_COMPLETS_DATA[indexQuizAnimal % ANIMAUX_COMPLETS_DATA.length];
  const optionFausse1 = ANIMAUX_COMPLETS_DATA[(indexQuizAnimal + 5) % ANIMAUX_COMPLETS_DATA.length];
  const optionFausse2 = ANIMAUX_COMPLETS_DATA[(indexQuizAnimal + 12) % ANIMAUX_COMPLETS_DATA.length];
  const indexBonneReponseAnimal = indexQuizAnimal % 3;
  const optionsAnimalActuel = [optionFausse1, optionFausse2];
  optionsAnimalActuel.splice(indexBonneReponseAnimal, 0, animalQuizActuel);

  const validerAnimal = (idx: number) => {
    if (choixAnimal !== null) return;
    setChoixAnimal(idx);
    if (idx === indexBonneReponseAnimal) {
      onGagnerEtoiles(5);
      parlerEnfant(
        'Mahika',
        langue === 'fr'
          ? 'Bravo ! C’est bien ' + animalQuizActuel.nom.fr + ' ! ' + animalQuizActuel.cri.fr
          : 'Great job! It is ' + animalQuizActuel.nom.en + '! ' + animalQuizActuel.cri.en,
        true
      );
    } else {
      parlerEnfant(
        'Dro',
        langue === 'fr'
          ? 'Essaie encore ! Cet animal est ' + animalQuizActuel.nom.fr
          : 'Try again! This animal is ' + animalQuizActuel.nom.en,
        false
      );
    }
  };

  const modeSansScroll = atelier === 'ecrire' || atelier === 'cahier' || atelier === 'dessin';

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      scrollEnabled={!modeSansScroll}
    >
      <View style={styles.animatedBanner}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          applaudit={bravo}
          taille="petit"
          onPress={() =>
            parlerEnfant(
              'Dro',
              langue === 'fr'
                ? 'Écris sur ton ardoise, tourne les 26 pages de ton cahier et dessine au feutre !'
                : 'Write on your slate, turn all 26 notebook pages, and draw with markers!'
            )
          }
        />
        <View style={styles.bannerSpeech}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '✏️ Alphabet, Ardoise, Cahier & Dessin' : '✏️ Alphabet, Slate, Notebook & Art'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr' ? 'Majuscules A–Z • Minuscules a–z • Cahier 26 pages' : 'Uppercase A–Z • Lowercase a–z • 26-page Notebook'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'alphabet' && styles.atelierChipActive]}
          onPress={() => setAtelier('alphabet')}
        >
          <Text style={[styles.atelierText, atelier === 'alphabet' && styles.atelierTextActive]}>
            🔤 Alphabet (A–Z / a–z)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'ecrire' && styles.atelierChipActive]}
          onPress={() => setAtelier('ecrire')}
        >
          <Text style={[styles.atelierText, atelier === 'ecrire' && styles.atelierTextActive]}>
            {langue === 'fr' ? '⬛ Vraie Ardoise' : '⬛ Real Slate'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'cahier' && styles.atelierChipActive]}
          onPress={() => setAtelier('cahier')}
        >
          <Text style={[styles.atelierText, atelier === 'cahier' && styles.atelierTextActive]}>
            {langue === 'fr' ? '📓 Vrai Cahier (26p)' : '📓 Notebook (26p)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'dessin' && styles.atelierChipActive]}
          onPress={() => setAtelier('dessin')}
        >
          <Text style={[styles.atelierText, atelier === 'dessin' && styles.atelierTextActive]}>
            {langue === 'fr' ? '🖍️ Dessiner (Feutre)' : '🖍️ Draw & Trace'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.atelierChip, atelier === 'animaux' && styles.atelierChipActive]}
          onPress={() => setAtelier('animaux')}
        >
          <Text style={[styles.atelierText, atelier === 'animaux' && styles.atelierTextActive]}>
            {langue === 'fr' ? '🦁 30 Animaux' : '🦁 30 Animals'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

             {atelier === 'alphabet' && (
        <View style={styles.card}>
          <View style={styles.showcaseBox}>
            <Text style={styles.bigLetter}>
              {lettreActive.maj}  {lettreActive.min}
            </Text>
            <Text style={styles.bigEmoji}>{lettreActive.emoji}</Text>
            <Text style={styles.bigWord}>{lettreActive.mot[langue]}</Text>
          </View>

          <View style={styles.lettersGrid}>
            {ALPHABET_COMPLET.map((item) => {
              const sel = lettreActive.maj === item.maj;
              return (
                <TouchableOpacity
                  key={item.maj}
                  style={[styles.letterBtn, sel && styles.letterBtnActive]}
                  onPress={() => {
                    setLettreActive(item);
                    parlerEnfant(
                      'Dro',
                      langue === 'fr'
                        ? item.maj + ', comme ' + item.mot.fr
                        : item.maj + ', for ' + item.mot.en
                    );
                  }}
                >
                  <Text style={[styles.letterBtnText, sel && { color: '#FFFFFF' }]}>
                    {item.maj}{item.min}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {atelier === 'ecrire' && (
        <View style={styles.card}>
          <View style={styles.modelTypeRow}>
            <TouchableOpacity
              style={[styles.typePill, typeArdoise === 'maj' && styles.typePillActive]}
              onPress={() => {
                setTypeArdoise('maj');
                setIndexArdoise(0);
                setTraitsArdoise([]);
              }}
            >
              <Text style={[styles.typePillText, typeArdoise === 'maj' && { color: '#FFFFFF' }]}>A–Z</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typePill, typeArdoise === 'min' && styles.typePillActive]}
              onPress={() => {
                setTypeArdoise('min');
                setIndexArdoise(0);
                setTraitsArdoise([]);
              }}
            >
              <Text style={[styles.typePillText, typeArdoise === 'min' && { color: '#FFFFFF' }]}>a–z</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typePill, typeArdoise === 'num' && styles.typePillActive]}
              onPress={() => {
                setTypeArdoise('num');
                setIndexArdoise(0);
                setTraitsArdoise([]);
              }}
            >
              <Text style={[styles.typePillText, typeArdoise === 'num' && { color: '#FFFFFF' }]}>1–100</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paperModelBox}>
            <View>
              <Text style={styles.paperModelLabel}>
                {langue === 'fr' ? '👀 Regarde et écris :' : '👀 Look and write:'}
              </Text>
              <Text style={styles.paperModelSub}>{modeleArdoiseCourant.nom}</Text>
            </View>
            <Text style={styles.paperModelBig}>{modeleArdoiseCourant.affichage}</Text>
            <TouchableOpacity style={styles.clearBtn} onPress={() => setTraitsArdoise([])}>
              <Feather name="trash-2" size={14} color="#FFFFFF" />
              <Text style={styles.clearBtnText}>{langue === 'fr' ? 'Effacer' : 'Clear'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.slateWoodFrame}>
            <View style={styles.slateSurface} {...panResponder.panHandlers}>
              <Svg height="100%" width="100%">
                {traitsArdoise.map((t, i) => (
                  <Path
                    key={i}
                    d={t.d}
                    stroke={t.couleur}
                    strokeWidth={t.epaisseur}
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
            <TouchableOpacity
              style={styles.nextModelBtn}
              onPress={() => {
                setTraitsArdoise([]);
                setIndexArdoise((prev) => prev + 1);
                onGagnerEtoiles(2);
              }}
            >
              <Text style={styles.nextModelText}>{langue === 'fr' ? 'Suivant ➔' : 'Next ➔'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {atelier === 'cahier' && (
        <View style={styles.card}>
          <View style={styles.notebookHeader}>
            <TouchableOpacity
              style={styles.pageNavBtn}
              onPress={() => setPageCahier((p) => (p - 1 + PAGES_CAHIER.length) % PAGES_CAHIER.length)}
            >
              <Feather name="chevron-left" size={18} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.notebookTitle}>{pageActuelleCahier.titre[langue]}</Text>
            <TouchableOpacity
              style={styles.pageNavBtn}
              onPress={() => {
                setPageCahier((p) => (p + 1) % PAGES_CAHIER.length);
                onGagnerEtoiles(3);
              }}
            >
              <Feather name="chevron-right" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.notebookSheet}>
            <View style={styles.redMarginLine} />
            <View style={styles.notebookModelRow}>
              <Text style={styles.notebookModelText}>{pageActuelleCahier.modele1}</Text>
            </View>
            <View style={styles.notebookWriteLine} />
            <View style={styles.notebookWriteLine} />

            <View style={[styles.notebookModelRow, { marginTop: 14 }]}>
              <Text style={styles.notebookModelText}>{pageActuelleCahier.modele2}</Text>
            </View>
            <View style={styles.notebookWriteLine} />
            <View style={styles.notebookWriteLine} />

            <View style={StyleSheet.absoluteFill} {...panResponder.panHandlers}>
              <Svg height="100%" width="100%">
                {traitsPageActuelle.map((t, i) => (
                  <Path
                    key={i}
                    d={t.d}
                    stroke={t.couleur}
                    strokeWidth={t.epaisseur}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
                {traitEnCours ? (
                  <Path
                    d={traitEnCours}
                    stroke={couleurStyloCahier}
                    strokeWidth={3.5}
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
              {['#1565C0', '#212121', '#2E7D32', '#C62828'].map((col) => (
                <TouchableOpacity
                  key={col}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: col },
                    couleurStyloCahier === col && styles.colorCircleActive,
                  ]}
                  onPress={() => setCouleurStyloCahier(col)}
                />
              ))}
            </View>
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => setTraitsParPage((prev) => ({ ...prev, [pageCahier]: [] }))}
            >
              <Feather name="trash-2" size={14} color="#FFFFFF" />
              <Text style={styles.clearBtnText}>
                {langue === 'fr' ? 'Effacer la page' : 'Clear Page'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {atelier === 'dessin' && (
        <View style={styles.card}>
          <View style={styles.modelTypeRow}>
            <TouchableOpacity
              style={[styles.typePill, outilDessin === 'crayon' && styles.typePillActive]}
              onPress={() => setOutilDessin('crayon')}
            >
              <Text style={[styles.typePillText, outilDessin === 'crayon' && { color: '#FFFFFF' }]}>
                ✏️ {langue === 'fr' ? 'Crayon Fin' : 'Thin Pencil'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typePill, outilDessin === 'feutre' && styles.typePillActive]}
              onPress={() => setOutilDessin('feutre')}
            >
              <Text style={[styles.typePillText, outilDessin === 'feutre' && { color: '#FFFFFF' }]}>
                🖍️ {langue === 'fr' ? 'Feutre Épais' : 'Thick Marker'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typePill, { backgroundColor: '#FFF3E0', borderColor: '#F77F00' }]}
              onPress={() => {
                setTraitsDessin([]);
                setIndexCalque((prev) => (prev + 1) % MODELES_CALQUE_DESSIN.length);
                onGagnerEtoiles(3);
              }}
            >
              <Text style={[styles.typePillText, { color: '#E65100' }]}>
                {langue === 'fr' ? 'Modèle ➔' : 'Next ➔'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.calqueHint}>
            {langue === 'fr'
              ? `Passe ton ${outilDessin} sur le dessin : ${calqueActuel.nom.fr}`
              : `Trace over the drawing: ${calqueActuel.nom.en}`}
          </Text>

          <View style={styles.drawingPad}>
            <View style={styles.calqueBackground} pointerEvents="none">
              <Text style={calqueActuel.type === 'Animal' ? styles.calqueEmojiBig : styles.calqueTextBig}>
                {calqueActuel.valeur}
              </Text>
            </View>

            <View style={StyleSheet.absoluteFill} {...panResponder.panHandlers}>
              <Svg height="100%" width="100%">
                {traitsDessin.map((t, i) => (
                  <Path
                    key={i}
                    d={t.d}
                    stroke={t.couleur}
                    strokeWidth={t.epaisseur}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
                {traitEnCours ? (
                  <Path
                    d={traitEnCours}
                    stroke={couleurFeutre}
                    strokeWidth={outilDessin === 'crayon' ? 3 : 10}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
              </Svg>
            </View>
          </View>

          <View style={styles.boardControls}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['#E53935', '#F77F00', '#FDD835', '#009E60', '#1E88E5', '#8E24AA'].map((col) => (
                <TouchableOpacity
                  key={col}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: col },
                    couleurFeutre === col && styles.colorCircleActive,
                  ]}
                  onPress={() => setCouleurFeutre(col)}
                />
              ))}
            </View>

            <TouchableOpacity style={styles.clearBtn} onPress={() => setTraitsDessin([])}>
              <Feather name="trash-2" size={14} color="#FFFFFF" />
              <Text style={styles.clearBtnText}>{langue === 'fr' ? 'Effacer' : 'Clear'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {atelier === 'animaux' && (
        <View style={styles.card}>
          <View style={styles.modelTypeRow}>
            <TouchableOpacity
              style={[styles.typePill, modeAnimaux === 'decouvrir' && styles.typePillActive]}
              onPress={() => setModeAnimaux('decouvrir')}
            >
              <Text style={[styles.typePillText, modeAnimaux === 'decouvrir' && { color: '#FFFFFF' }]}>
                {langue === 'fr' ? '📖 Découvrir les 30 Animaux' : '📖 Explore 30 Animals'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typePill, modeAnimaux === 'quiz' && styles.typePillActive]}
              onPress={() => {
                setChoixAnimal(null);
                setModeAnimaux('quiz');
              }}
            >
              <Text style={[styles.typePillText, modeAnimaux === 'quiz' && { color: '#FFFFFF' }]}>
                {langue === 'fr' ? '🎯 Quiz Animaux' : '🎯 Animal Quiz'}
              </Text>
            </TouchableOpacity>
          </View>

          {modeAnimaux === 'decouvrir' ? (
            <>
              <TouchableOpacity
                style={styles.animalDetailCard}
                onPress={() =>
                  parlerEnfant(
                    'Dro',
                    langue === 'fr'
                      ? `${animalSelectionne.nom.fr}. ${animalSelectionne.cri.fr}. Son habitat : ${animalSelectionne.habitat.fr}. ${animalSelectionne.description.fr}`
                      : `${animalSelectionne.nom.en}. ${animalSelectionne.cri.en}. Habitat: ${animalSelectionne.habitat.en}. ${animalSelectionne.description.en}`
                  )
                }
              >
                <Text style={{ fontSize: 64 }}>{animalSelectionne.emoji}</Text>
                <Text style={styles.animalDetailName}>{animalSelectionne.nom[langue]}</Text>
                <Text style={styles.animalCryText}>🔊 {animalSelectionne.cri[langue]}</Text>
                <Text style={styles.animalHabitatText}>🌍 {animalSelectionne.habitat[langue]}</Text>
                <Text style={styles.animalDescText}>{animalSelectionne.description[langue]}</Text>
              </TouchableOpacity>

              <View style={styles.animalsGrid}>
                {ANIMAUX_COMPLETS_DATA.map((anim) => {
                  const sel = animalSelectionne.id === anim.id;
                  return (
                    <TouchableOpacity
                      key={anim.id}
                      style={[styles.animalMiniTile, sel && styles.animalMiniTileActive]}
                      onPress={() => {
                        setAnimalSelectionne(anim);
                        parlerEnfant(
                          'Dro',
                          langue === 'fr'
                            ? `${anim.nom.fr}. ${anim.cri.fr}`
                            : `${anim.nom.en}. ${anim.cri.en}`
                        );
                      }}
                    >
                      <Text style={{ fontSize: 26 }}>{anim.emoji}</Text>
                      <Text numberOfLines={1} style={[styles.animalMiniName, sel && { color: '#FFFFFF' }]}>
                        {anim.nom[langue]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          ) : (
            <>
              <Text style={styles.sectionTitle}>
                {langue === 'fr' ? 'Quel est le nom de cet animal ?' : 'What is the name of this animal?'}
              </Text>

              <TouchableOpacity
                style={styles.animalImageBox}
                onPress={() => parlerEnfant('Dro', animalQuizActuel.cri[langue])}
              >
                <Text style={{ fontSize: 78 }}>{animalQuizActuel.emoji}</Text>
                <View style={styles.listenBadge}>
                  <Feather name="volume-2" size={14} color="#6A1B9A" />
                  <Text style={styles.listenBadgeText}>
                    {langue === 'fr' ? 'Écouter son cri' : 'Hear its sound'}
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={{ gap: 10 }}>
                {optionsAnimalActuel.map((opt, idx) => {
                  const estBonne = idx === indexBonneReponseAnimal;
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
                      <Text style={styleTxt}>{opt.nom[langue]}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {choixAnimal !== null && (
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    setChoixAnimal(null);
                    setIndexQuizAnimal((prev) => prev + 1);
                  }}
                >
                  <Text style={styles.primaryBtnText}>
                    {langue === 'fr' ? 'Animal suivant ➔' : 'Next animal ➔'}
                  </Text>
                </TouchableOpacity>
              )}
            </>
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
bannerTitle: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A' },
bannerSub: { fontSize: 11, color: '#555555', marginTop: 2 },
tabsRow: { gap: 8, paddingBottom: 12 },
atelierChip: { backgroundColor: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: '#CE93D8' },
atelierChipActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
atelierText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
atelierTextActive: { color: '#FFFFFF' },
card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#E1BEE7' },
sectionTitle: { fontSize: 14.5, fontWeight: 'bold', color: '#6A1B9A', marginBottom: 10 },
showcaseBox: { backgroundColor: '#F3E5F5', borderRadius: 16, padding: 14, alignItems: 'center', marginBottom: 12 },
bigLetter: { fontSize: 44, fontWeight: 'bold', color: '#6A1B9A' },
bigEmoji: { fontSize: 44, marginVertical: 2 },
bigWord: { fontSize: 17, fontWeight: 'bold', color: '#4A148C' },
lettersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, justifyContent: 'center' },
letterBtn: { width: 46, height: 44, borderRadius: 12, backgroundColor: '#F8F5FC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#CE93D8' },
letterBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
letterBtnText: { fontSize: 15, fontWeight: 'bold', color: '#6A1B9A' },
modelTypeRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
typePill: { flex: 1, backgroundColor: '#F3E5F5', paddingVertical: 8, paddingHorizontal: 4, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#CE93D8' },
typePillActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
typePillText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center' },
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
slateWoodFrame: { backgroundColor: '#6D4C41', padding: 8, borderRadius: 16, elevation: 4 },
slateSurface: { height: 230, backgroundColor: '#1C2526', borderRadius: 10, borderWidth: 1, borderColor: '#37474F', overflow: 'hidden' },
notebookHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
pageNavBtn: { backgroundColor: '#6A1B9A', width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
notebookTitle: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center', flex: 1 },
notebookSheet: {
height: 245,
backgroundColor: '#FFFDF7',
borderRadius: 12,
borderWidth: 1.5,
borderColor: '#90CAF9',
paddingLeft: 34,
paddingRight: 12,
paddingTop: 12,
overflow: 'hidden',
},
redMarginLine: { position: 'absolute', left: 26, top: 0, bottom: 0, width: 2, backgroundColor: '#EF9A9A' },
notebookModelRow: { borderBottomWidth: 1, borderBottomColor: '#BBDEFB', paddingBottom: 4 },
notebookModelText: { fontSize: 18, fontWeight: 'bold', color: '#546E7A', letterSpacing: 1 },
notebookWriteLine: { height: 32, borderBottomWidth: 1, borderBottomColor: '#BBDEFB' },
calqueHint: { fontSize: 12.5, fontWeight: 'bold', color: '#4A148C', textAlign: 'center', marginBottom: 8 },
drawingPad: {
height: 240,
backgroundColor: '#FFFFFF',
borderRadius: 16,
borderWidth: 2,
borderColor: '#CE93D8',
overflow: 'hidden',
},
calqueBackground: { flex: 1, justifyContent: 'center', alignItems: 'center', opacity: 0.28 },
calqueEmojiBig: { fontSize: 140 },
calqueTextBig: { fontSize: 82, fontWeight: 'bold', color: '#6A1B9A' },
boardControls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
colorCircle: { width: 26, height: 26, borderRadius: 13, borderWidth: 1, borderColor: '#999' },
colorCircleActive: { borderWidth: 3, borderColor: '#6A1B9A' },
nextModelBtn: { backgroundColor: '#6A1B9A', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 10 },
nextModelText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
animalDetailCard: {
backgroundColor: '#FFF8E1',
borderRadius: 16,
padding: 14,
alignItems: 'center',
marginBottom: 12,
borderWidth: 1.5,
borderColor: '#FFE082',
},
animalDetailName: { fontSize: 18, fontWeight: 'bold', color: '#6A1B9A', marginTop: 4 },
animalCryText: { fontSize: 13, fontWeight: 'bold', color: '#E65100', marginTop: 4 },
animalHabitatText: { fontSize: 12, fontWeight: '600', color: '#2E7D32', marginTop: 3, textAlign: 'center' },
animalDescText: { fontSize: 12, color: '#333333', textAlign: 'center', marginTop: 4, lineHeight: 17 },
animalsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6 },
animalMiniTile: {
width: '31%',
backgroundColor: '#F8F5FC',
borderRadius: 12,
paddingVertical: 8,
paddingHorizontal: 4,
alignItems: 'center',
borderWidth: 1,
borderColor: '#CE93D8',
},
animalMiniTileActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
animalMiniName: { fontSize: 10, fontWeight: 'bold', color: '#4A148C', marginTop: 3 },
animalImageBox: { backgroundColor: '#F8F5FC', borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 14, borderWidth: 1, borderColor: '#E1BEE7' },
listenBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#F3E5F5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
listenBadgeText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
animalOptionBtn: { backgroundColor: '#F8F5FC', padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1.5, borderColor: '#CE93D8' },
animalOptionText: { fontSize: 16, fontWeight: 'bold', color: '#4A148C' },
primaryBtn: { backgroundColor: '#6A1B9A', paddingVertical: 13, borderRadius: 12, alignItems: 'center', marginTop: 14 },
primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});