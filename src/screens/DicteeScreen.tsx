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

interface MotDicteeItem {
  mot: string;
  emoji: string;
  perso: 'Dro' | 'Mahika';
  audio: any;
  en: string;
}

const LISTE_DICTEE_20: MotDicteeItem[] = [
  { mot: 'MAMAN', emoji: '👩🏾', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_maman.mp3'), en: 'MOM' },
  { mot: 'PAPA', emoji: '👨🏾', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_papa.mp3'), en: 'DAD' },
  { mot: 'ECOLE', emoji: '🏫', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_ecole.mp3'), en: 'SCHOOL' },
  { mot: 'LION', emoji: '🦁', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_lion.mp3'), en: 'LION' },
  { mot: 'MANGUE', emoji: '🥭', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_mangue.mp3'), en: 'MANGO' },
  { mot: 'CACAO', emoji: '🍫', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_cacao.mp3'), en: 'COCOA' },
  { mot: 'BANANE', emoji: '🍌', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_banane.mp3'), en: 'BANANA' },
  { mot: 'LIVRE', emoji: '📚', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_livre.mp3'), en: 'BOOK' },
  { mot: 'SOLEIL', emoji: '☀️', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_soleil.mp3'), en: 'SUN' },
  { mot: 'IVOIRE', emoji: '🇨🇮', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_ivoire.mp3'), en: 'IVORY' },
  { mot: 'BOUAKE', emoji: '🏙️', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_bouake.mp3'), en: 'BOUAKE' },
  { mot: 'BRAVO', emoji: '🎉', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_bravo.mp3'), en: 'BRAVO' },
  { mot: 'SAVANE', emoji: '🌾', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_savane.mp3'), en: 'SAVANNA' },
  { mot: 'FORET', emoji: '🌳', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_foret.mp3'), en: 'FOREST' },
  { mot: 'FAMILLE', emoji: '👨🏾‍👩🏾‍👧🏾‍👦🏾', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_famille.mp3'), en: 'FAMILY' },
  { mot: 'OISEAU', emoji: '🦜', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_oiseau.mp3'), en: 'BIRD' },
  { mot: 'TORTUE', emoji: '🐢', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_tortue.mp3'), en: 'TURTLE' },
  { mot: 'ANANAS', emoji: '🍍', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_ananas.mp3'), en: 'PINEAPPLE' },
  { mot: 'CAHIER', emoji: '📓', perso: 'Mahika', audio: require('../../assets/voix_ia/dictee_cahier.mp3'), en: 'NOTEBOOK' },
  { mot: 'DRAPEAU', emoji: '🇨🇮', perso: 'Dro', audio: require('../../assets/voix_ia/dictee_drapeau.mp3'), en: 'FLAG' },
];

export default function DicteeScreen({ langue, onGagnerEtoiles }: Props) {
  const [indexMot, setIndexMot] = useState(0);
  const [lettresDisponibles, setLettresDisponibles] = useState<{ id: number; lettre: string; utilisee: boolean }[]>([]);
  const [reponseEnfant, setReponseEnfant] = useState<{ id: number; lettre: string }[]>([]);
  const [etatResultat, setEtatResultat] = useState<'neutre' | 'bravo' | 'erreur'>('neutre');
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  const itemActuel = LISTE_DICTEE_20[indexMot];
  const motCible = langue === 'fr' ? itemActuel.mot : itemActuel.en;

  useEffect(() => {
    preparerMot();
    return () => arreterVoixIA();
  }, [indexMot, langue]);

  const preparerMot = () => {
    const lettres = motCible
      .split('')
      .map((l, idx) => ({ id: idx, lettre: l, utilisee: false }))
      .sort(() => Math.random() - 0.5);
    setLettresDisponibles(lettres);
    setReponseEnfant([]);
    setEtatResultat('neutre');
    ecouterDictee();
  };

  const ecouterDictee = () => {
    arreterVoixIA();
    setQuiParle(itemActuel.perso);
    if (langue === 'fr') {
      try {
        const player = createAudioPlayer(itemActuel.audio);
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
    Speech.speak(`Write the word: ${itemActuel.en}`, {
      language: 'en-US',
      pitch: itemActuel.perso === 'Mahika' ? 1.45 : 1.32,
      onDone: () => setQuiParle(null),
    });
  };
  const choisirLettre = (id: number, lettre: string) => {
    if (etatResultat === 'bravo') return;
    setEtatResultat('neutre');

    const majDispo = lettresDisponibles.map((item) =>
      item.id === id ? { ...item, utilisee: true } : item
    );
    const nouvelleReponse = [...reponseEnfant, { id, lettre }];

    setLettresDisponibles(majDispo);
    setReponseEnfant(nouvelleReponse);

    if (nouvelleReponse.length === motCible.length) {
      const motForme = nouvelleReponse.map((r) => r.lettre).join('');
      if (motForme === motCible) {
        setEtatResultat('bravo');
        onGagnerEtoiles(5);
        setQuiParle(itemActuel.perso);
        jouerVoixIA(
          itemActuel.perso === 'Dro' ? 'bravo_dro' : 'bravo_mahika',
          langue,
          'Bravo! You spelled it right!',
          () => setQuiParle(null)
        );
      } else {
        setEtatResultat('erreur');
        setQuiParle('Mahika');
        jouerVoixIA(
          'essaie_encore',
          langue,
          'Almost! Look carefully and try again!',
          () => setQuiParle(null)
        );
      }
    }
  };

  const retirerDerniereLettre = () => {
    if (reponseEnfant.length === 0 || etatResultat === 'bravo') return;
    const derniere = reponseEnfant[reponseEnfant.length - 1];
    setReponseEnfant(reponseEnfant.slice(0, -1));
    setLettresDisponibles(
      lettresDisponibles.map((item) =>
        item.id === derniere.id ? { ...item, utilisee: false } : item
      )
    );
    setEtatResultat('neutre');
  };

  const motSuivant = () => {
    setIndexMot((prev) => (prev + 1) % LISTE_DICTEE_20.length);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* EN-TÊTE DRO & MAHIKA */}
      <View style={styles.heroesRow}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          applaudit={etatResultat === 'bravo'}
          taille="petit"
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.title}>
            {langue === 'fr' ? '📝 Dictée Vocale IA' : '📝 AI Voice Spelling'}
          </Text>
          <Text style={styles.subtitle}>
            {langue === 'fr'
              ? `Mot ${indexMot + 1} sur ${LISTE_DICTEE_20.length}`
              : `Word ${indexMot + 1} of ${LISTE_DICTEE_20.length}`}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={etatResultat === 'bravo'}
          taille="petit"
        />
      </View>

      {/* CARTE DU MOT À ÉCRIRE */}
      <View style={styles.card}>
        <Text style={styles.emojiHero}>{itemActuel.emoji}</Text>

        <TouchableOpacity style={styles.listenBtn} onPress={ecouterDictee}>
          <Feather name="volume-2" size={20} color="#FFFFFF" />
          <Text style={styles.listenBtnText}>
            {langue === 'fr'
              ? `Écouter ${itemActuel.perso} dicter le mot`
              : `Listen to ${itemActuel.perso}`}
          </Text>
        </TouchableOpacity>

        {/* CASES DE RÉPONSE DE L'ENFANT */}
        <View style={styles.slotsRow}>
          {motCible.split('').map((_, idx) => {
            const lettreChoisie = reponseEnfant[idx]?.lettre || '';
            return (
              <View
                key={idx}
                style={[
                  styles.slotBox,
                  etatResultat === 'bravo' && styles.slotBravo,
                  etatResultat === 'erreur' && styles.slotErreur,
                ]}
              >
                <Text style={styles.slotText}>{lettreChoisie}</Text>
              </View>
            );
          })}
        </View>

        {/* CLAVIER DES LETTRES MÉLANGÉES */}
        <View style={styles.lettersPool}>
          {lettresDisponibles.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.letterBtn, item.utilisee && styles.letterBtnUsed]}
              disabled={item.utilisee || etatResultat === 'bravo'}
              onPress={() => choisirLettre(item.id, item.lettre)}
            >
              <Text style={[styles.letterBtnText, item.utilisee && { color: '#BDBDBD' }]}>
                {item.lettre}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ACTIONS : EFFACER OU MOT SUIVANT */}
        <View style={styles.actionsRow}>
          {etatResultat !== 'bravo' ? (
            <TouchableOpacity style={styles.eraseBtn} onPress={retirerDerniereLettre}>
              <Feather name="delete" size={18} color="#C62828" />
              <Text style={styles.eraseBtnText}>
                {langue === 'fr' ? 'Effacer' : 'Erase'}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.nextBtn} onPress={motSuivant}>
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Mot suivant (+5 ⭐) ➔' : 'Next Word (+5 ⭐) ➔'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 40, gap: 14 },
  heroesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    borderWidth: 1.5,
    borderColor: '#E1BEE7',
  },
  title: { fontSize: 16, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center' },
  subtitle: { fontSize: 12, color: '#666666', textAlign: 'center', marginTop: 2 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#CE93D8',
  },
  emojiHero: { fontSize: 64, marginBottom: 10 },
  listenBtn: {
    backgroundColor: '#F77F00',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
    gap: 8,
    marginBottom: 18,
  },
  listenBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13.5 },
  slotsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  slotBox: {
    width: 40,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#F8F5FC',
    borderWidth: 2,
    borderColor: '#6A1B9A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotBravo: { backgroundColor: '#E8F5E9', borderColor: '#2E7D32' },
  slotErreur: { backgroundColor: '#FFEBEE', borderColor: '#C62828' },
  slotText: { fontSize: 20, fontWeight: 'bold', color: '#212529' },
  lettersPool: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 18,
  },
  letterBtn: {
    width: 46,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#6A1B9A',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  letterBtnUsed: { backgroundColor: '#EEEEEE', elevation: 0 },
  letterBtnText: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  actionsRow: { width: '100%', alignItems: 'center' },
  eraseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  eraseBtnText: { color: '#C62828', fontWeight: 'bold', fontSize: 13.5 },
  nextBtn: {
    backgroundColor: '#009E60',
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 14,
  },
  nextBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14.5 },
});
