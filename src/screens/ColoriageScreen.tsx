import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { arreterVoixIA, jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

interface Trait {
  d: string;
  couleur: string;
  epaisseur: number;
}

const MODELES_COLORIAGE = [
  { emoji: '🐘', nom: { fr: 'L’Éléphant de Côte d’Ivoire', en: 'Côte d’Ivoire Elephant' }, conseil: { fr: 'Colorie le grand éléphant en gris ou en marron !', en: 'Color the big elephant grey or brown!' } },
  { emoji: '🇨🇮', nom: { fr: 'Le Drapeau National', en: 'National Flag' }, conseil: { fr: 'Orange à gauche, Blanc au milieu, Vert à droite !', en: 'Orange on left, White middle, Green right!' } },
  { emoji: '🥭', nom: { fr: 'La Mangue Sucrée', en: 'Sweet Mango' }, conseil: { fr: 'Mélange du jaune, de l’orange et du vert !', en: 'Mix yellow, orange, and green!' } },
  { emoji: '🦁', nom: { fr: 'Le Lion de la Savane', en: 'Savanna Lion' }, conseil: { fr: 'Donne au lion une belle crinière dorée et marron !', en: 'Give the lion a golden brown mane!' } },
  { emoji: '🍍', nom: { fr: 'L’Ananas Doré', en: 'Golden Pineapple' }, conseil: { fr: 'Jaune doré pour le fruit et vert pour les feuilles !', en: 'Golden yellow fruit and green leaves!' } },
  { emoji: '🏡', nom: { fr: 'La Case du Village', en: 'Village Hut' }, conseil: { fr: 'Colorie le toit en paille dorée et les murs en ocre !', en: 'Color the roof golden straw and walls ochre!' } },
  { emoji: '🍫', nom: { fr: 'La Cabosse de Cacao', en: 'Cocoa Pod' }, conseil: { fr: 'Le cacao mûr est jaune orangé et marron !', en: 'Ripe cocoa is orange-yellow and brown!' } },
  { emoji: '🐢', nom: { fr: 'La Tortue Sage', en: 'Wise Turtle' }, conseil: { fr: 'Décore sa carapace avec de jolis motifs verts !', en: 'Decorate its shell with green patterns!' } },
  { emoji: '🦜', nom: { fr: 'Le Perroquet Coloré', en: 'Colorful Parrot' }, conseil: { fr: 'Utilise toutes les couleurs de l’arc-en-ciel !', en: 'Use all the rainbow colors!' } },
  { emoji: '🌴', nom: { fr: 'Le Palmier & Cocotier', en: 'Palm & Coconut Tree' }, conseil: { fr: 'De grandes palmes vertes sous un soleil jaune !', en: 'Big green leaves under a yellow sun!' } },
  { emoji: '🦋', nom: { fr: 'Le Papillon Magique', en: 'Magic Butterfly' }, conseil: { fr: 'Colorie ses deux ailes avec des couleurs vives !', en: 'Color both wings with bright colors!' } },
  { emoji: '🥁', nom: { fr: 'Le Djembé Africain', en: 'African Djembe' }, conseil: { fr: 'Décore le tambour avec des motifs traditionnels !', en: 'Decorate the drum with traditional patterns!' } },
];

const COULEURS_FEUTRES = [
  { hex: '#F77F00', nom: { fr: 'Orange', en: 'Orange' } },
  { hex: '#009E60', nom: { fr: 'Vert', en: 'Green' } },
  { hex: '#FFD600', nom: { fr: 'Jaune', en: 'Yellow' } },
  { hex: '#E53935', nom: { fr: 'Rouge', en: 'Red' } },
  { hex: '#1E88E5', nom: { fr: 'Bleu', en: 'Blue' } },
  { hex: '#8E24AA', nom: { fr: 'Violet', en: 'Purple' } },
  { hex: '#6D4C41', nom: { fr: 'Marron', en: 'Brown' } },
  { hex: '#212529', nom: { fr: 'Noir', en: 'Black' } },
  { hex: '#FFFFFF', nom: { fr: 'Gomme / Blanc', en: 'Eraser / White' } },
];

export default function ColoriageScreen({ langue, onGagnerEtoiles }: Props) {
  const [indexModele, setIndexModele] = useState(0);
  const [couleurActive, setCouleurActive] = useState('#F77F00');
  const [epaisseur, setEpaisseur] = useState(12);
  const [traits, setTraits] = useState<Trait[]>([]);
  const [traitCourant, setTraitCourant] = useState<string>('');
  const [bravo, setBravo] = useState(false);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  const couleurRef = useRef(couleurActive);
  const epaisseurRef = useRef(epaisseur);
  const traitCourantRef = useRef('');

  couleurRef.current = couleurActive;
  epaisseurRef.current = epaisseur;

  const modeleActuel = MODELES_COLORIAGE[indexModele];

  useEffect(() => {
    return () => arreterVoixIA();
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const debut = `M${locationX.toFixed(1)},${locationY.toFixed(1)}`;
        traitCourantRef.current = debut;
        setTraitCourant(debut);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const suite = `${traitCourantRef.current} L${locationX.toFixed(1)},${locationY.toFixed(1)}`;
        traitCourantRef.current = suite;
        setTraitCourant(suite);
      },
      onPanResponderRelease: () => {
        if (traitCourantRef.current) {
          const fini = traitCourantRef.current;
          setTraits((prev) => [
            ...prev,
            { d: fini, couleur: couleurRef.current, epaisseur: epaisseurRef.current },
          ]);
        }
        traitCourantRef.current = '';
        setTraitCourant('');
      },
    })
  ).current;

  const ecouterConseil = () => {
    arreterVoixIA();
    setQuiParle('Mahika');
    Speech.speak(modeleActuel.conseil[langue], {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: 1.45,
      onDone: () => setQuiParle(null),
    });
  };

  const validerOeuvre = () => {
    if (traits.length < 2) {
      Speech.stop();
      Speech.speak(
        langue === 'fr'
          ? 'Colorie d’abord ton dessin avec ton doigt avant de valider !'
          : 'Color your drawing with your finger first!',
        { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.4 }
      );
      return;
    }
    setBravo(true);
    onGagnerEtoiles(5);
    setQuiParle('Mahika');
    jouerVoixIA('bravo_mahika', langue, 'Magnificent artwork!', () => {
      setQuiParle(null);
      setBravo(false);
    });
  };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* EN-TÊTE DRO & MAHIKA */}
      <View style={styles.heroesRow}>
        <PersonnageAnime personnage="Dro" enTrainDeParler={quiParle === 'Dro'} applaudit={bravo} taille="petit" />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.title}>
            {langue === 'fr' ? '🎨 Cahier de Coloriage Géant' : '🎨 Giant Coloring Book'}
          </Text>
          <Text style={styles.subtitle}>{modeleActuel.nom[langue]}</Text>
        </View>
        <PersonnageAnime personnage="Mahika" enTrainDeParler={quiParle === 'Mahika'} applaudit={bravo} taille="petit" />
      </View>

      {/* SÉLECTEUR DES 12 MODÈLES DE CÔTE D'IVOIRE */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {MODELES_COLORIAGE.map((mod, idx) => {
          const actif = indexModele === idx;
          return (
            <TouchableOpacity
              key={idx}
              style={[styles.modelChip, actif && styles.modelChipActive]}
              onPress={() => {
                setIndexModele(idx);
                setTraits([]);
              }}
            >
              <Text style={{ fontSize: 22 }}>{mod.emoji}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* FEUILLE DE COLORIAGE INTERACTIVE */}
      <View style={styles.canvasCard}>
        <View style={styles.canvasTopRow}>
          <TouchableOpacity style={styles.hintBtn} onPress={ecouterConseil}>
            <Feather name="volume-2" size={16} color="#6A1B9A" />
            <Text style={styles.hintBtnText}>
              {langue === 'fr' ? 'Conseil de Mahika' : 'Mahika’s Tip'}
            </Text>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', gap: 6 }}>
            <TouchableOpacity
              style={styles.toolMiniBtn}
              onPress={() => setTraits((prev) => prev.slice(0, -1))}
            >
              <Feather name="corner-up-left" size={16} color="#6A1B9A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolMiniBtn} onPress={() => setTraits([])}>
              <Feather name="trash-2" size={16} color="#C62828" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.drawingBoard} {...panResponder.panHandlers}>
          {/* MODÈLE EN FILIGRANE AU CENTRE DE LA FEUILLE */}
          <View style={styles.watermarkCenter} pointerEvents="none">
            <Text style={styles.watermarkEmoji}>{modeleActuel.emoji}</Text>
            <Text style={styles.watermarkLabel}>{modeleActuel.nom[langue]}</Text>
          </View>

          <Svg style={StyleSheet.absoluteFill}>
            {traits.map((t, i) => (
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
            {traitCourant ? (
              <Path
                d={traitCourant}
                stroke={couleurActive}
                strokeWidth={epaisseur}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </Svg>
        </View>

        {/* TAILLE DU FEUTRE */}
        <View style={styles.sizeRow}>
          {[
            { label: langue === 'fr' ? 'Fin' : 'Thin', val: 6 },
            { label: langue === 'fr' ? 'Moyen' : 'Medium', val: 12 },
            { label: langue === 'fr' ? 'Gros Feutre' : 'Thick', val: 22 },
          ].map((sz) => (
            <TouchableOpacity
              key={sz.val}
              style={[styles.sizeBtn, epaisseur === sz.val && styles.sizeBtnActive]}
              onPress={() => setEpaisseur(sz.val)}
            >
              <Text style={[styles.sizeBtnText, epaisseur === sz.val && { color: '#FFFFFF' }]}>
                {sz.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* PALETTE DES 9 COULEURS */}
        <View style={styles.paletteRow}>
          {COULEURS_FEUTRES.map((col) => {
            const sel = couleurActive === col.hex;
            return (
              <TouchableOpacity
                key={col.hex}
                style={[
                  styles.colorDot,
                  { backgroundColor: col.hex },
                  col.hex === '#FFFFFF' && { borderColor: '#999999' },
                  sel && styles.colorDotActive,
                ]}
                onPress={() => setCouleurActive(col.hex)}
              />
            );
          })}
        </View>

        <TouchableOpacity style={styles.validateBtn} onPress={validerOeuvre}>
          <Feather name="award" size={18} color="#FFFFFF" />
          <Text style={styles.validateBtnText}>
            {langue === 'fr' ? 'Terminer mon dessin (+5 ⭐)' : 'Finish my drawing (+5 ⭐)'}
          </Text>
        </TouchableOpacity>
      </View>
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
  subtitle: { fontSize: 12, color: '#E65100', fontWeight: 'bold', textAlign: 'center', marginTop: 2 },
  modelChip: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CE93D8',
  },
  modelChipActive: { backgroundColor: '#FFF3E0', borderColor: '#F77F00', borderWidth: 2.5 },
  canvasCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 2,
    borderColor: '#CE93D8',
  },
  canvasTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  hintBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  hintBtnText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  toolMiniBtn: {
    backgroundColor: '#F8F5FC',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  drawingBoard: {
    height: 270,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#B39DDB',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  watermarkCenter: { alignItems: 'center', opacity: 0.25 },
  watermarkEmoji: { fontSize: 135 },
  watermarkLabel: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A', marginTop: 4 },
  sizeRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  sizeBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#F3E5F5',
    alignItems: 'center',
  },
  sizeBtnActive: { backgroundColor: '#6A1B9A' },
  sizeBtnText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  paletteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 14,
  },
  colorDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    elevation: 2,
  },
  colorDotActive: { transform: [{ scale: 1.25 }], borderColor: '#212529', borderWidth: 2.5 },
  validateBtn: {
    backgroundColor: '#F77F00',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
  },
  validateBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});
