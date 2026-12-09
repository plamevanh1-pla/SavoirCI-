 import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Langue } from '../data/savoirData';
import PersonnageAnime from './PersonnageAnime';

interface Props {
  visible: boolean;
  onFermer: () => void;
  langue: Langue;
  etoilesTotales: number;
  onGagnerEtoiles: (points: number) => void;
}

const TROPHEES_LISTE = [
  { id: 't1', seuil: 5, emoji: '🌱', titre: { fr: 'Premier Pas', en: 'First Step' }, desc: { fr: 'Gagner 5 étoiles', en: 'Earn 5 stars' } },
  { id: 't2', seuil: 15, emoji: '🔤', titre: { fr: 'Ami des Lettres', en: 'Letter Friend' }, desc: { fr: 'Atteindre 15 étoiles', en: 'Reach 15 stars' } },
  { id: 't3', seuil: 30, emoji: '🦁', titre: 'Explorateur Savane', titreEn: 'Savanna Explorer', desc: { fr: 'Atteindre 30 étoiles', en: 'Reach 30 stars' } },
  { id: 't4', seuil: 50, emoji: '➗', titre: { fr: 'As du Calcul', en: 'Math Ace' }, desc: { fr: 'Atteindre 50 étoiles', en: 'Reach 50 stars' } },
  { id: 't5', seuil: 80, emoji: '🎨', titre: { fr: 'Artiste SavoirCI', en: 'SavoirCI Artist' }, desc: { fr: 'Atteindre 80 étoiles', en: 'Reach 80 stars' } },
  { id: 't6', seuil: 120, emoji: '👑', titre: { fr: 'Champion National CI', en: 'National Champion CI' }, desc: { fr: 'Atteindre 120 étoiles', en: 'Reach 120 stars' } },
];

type ObjetCase = 'etoile' | 'mangue' | 'nuage' | null;

export default function DefiEtTropheesModal({
  visible,
  onFermer,
  langue,
  etoilesTotales,
  onGagnerEtoiles,
}: Props) {
  const [onglet, setOnglet] = useState<'defi' | 'trophees'>('defi');
  const [dejaGagneAujourdhui, setDejaGagneAujourdhui] = useState(false);

  // États du Mini-Jeu d'Action "Attrape les Étoiles & Mangues"
  const [jeuEnCours, setJeuEnCours] = useState(false);
  const [tempsRestant, setTempsRestant] = useState(20);
  const [scoreJeu, setScoreJeu] = useState(0);
  const [grille, setGrille] = useState<ObjetCase[]>(Array(9).fill(null));
  const [bravo, setBravo] = useState(false);

  const aujourdhuiStr = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (visible) {
      verifierEtatDefi();
    } else {
      setJeuEnCours(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!jeuEnCours) return;

    const timerSec = setInterval(() => {
      setTempsRestant((prev) => {
        if (prev <= 1) {
          terminerPartie();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const timerApparition = setInterval(() => {
      const nouvelleGrille: ObjetCase[] = Array(9).fill(null);
      const pos1 = Math.floor(Math.random() * 9);
      let pos2 = Math.floor(Math.random() * 9);
      while (pos2 === pos1) pos2 = Math.floor(Math.random() * 9);

      nouvelleGrille[pos1] = Math.random() > 0.35 ? 'etoile' : 'mangue';
      nouvelleGrille[pos2] = Math.random() > 0.65 ? 'nuage' : 'mangue';
      setGrille(nouvelleGrille);
    }, 850);

    return () => {
      clearInterval(timerSec);
      clearInterval(timerApparition);
    };
  }, [jeuEnCours, scoreJeu]);

  const verifierEtatDefi = async () => {
    try {
      const dateSaved = await AsyncStorage.getItem('savoir_ci_defi_date');
      setDejaGagneAujourdhui(dateSaved === aujourdhuiStr);
    } catch (e) {}
  };

  const demarrerMiniJeu = () => {
    setScoreJeu(0);
    setTempsRestant(20);
    setGrille(Array(9).fill(null));
    setBravo(false);
    setJeuEnCours(true);
    Speech.stop();
    Speech.speak(
      langue === 'fr'
        ? 'C’est parti ! Attrape vite les étoiles et les mangues, mais évite les nuages !'
        : 'Go! Catch the stars and mangoes fast, and avoid the rain clouds!',
      { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.4 }
    );
  };

  const toucherCase = (idx: number) => {
    if (!jeuEnCours) return;
    const item = grille[idx];
    if (!item) return;

    const copie = [...grille];
    copie[idx] = null;
    setGrille(copie);

    if (item === 'etoile') {
      setScoreJeu((s) => s + 2);
    } else if (item === 'mangue') {
      setScoreJeu((s) => s + 1);
    } else if (item === 'nuage') {
      setScoreJeu((s) => Math.max(0, s - 1));
    }
  };

  const terminerPartie = async () => {
    setJeuEnCours(false);
    setGrille(Array(9).fill(null));

    if (scoreJeu >= 10) {
      setBravo(true);
      if (!dejaGagneAujourdhui) {
        setDejaGagneAujourdhui(true);
        onGagnerEtoiles(10);
        try {
          await AsyncStorage.setItem('savoir_ci_defi_date', aujourdhuiStr);
        } catch (e) {}
      } else {
        onGagnerEtoiles(3);
      }

      Speech.stop();
      Speech.speak(
        langue === 'fr'
          ? `Bravo ! Tu as attrapé ${scoreJeu} points ! Quel réflexe de champion !`
          : `Awesome! You caught ${scoreJeu} points! Champion reflexes!`,
        {
          language: langue === 'fr' ? 'fr-FR' : 'en-US',
          pitch: 1.48,
          onDone: () => setBravo(false),
        }
      );
    } else {
      Speech.stop();
      Speech.speak(
        langue === 'fr'
          ? 'Bien joué ! Essaie d’atteindre 10 points pour décrocher le super bonus !'
          : 'Good try! Reach 10 points to win the super bonus!',
        { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.35 }
      );
    }
  };
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onFermer}>
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* EN-TÊTE */}
          <View style={styles.headerRow}>
            <Text style={styles.modalTitle}>
              {langue === 'fr' ? '🎁 Défi Action & Trophées' : '🎁 Action Challenge & Trophies'}
            </Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onFermer}>
              <Feather name="x" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* ONGLETS */}
          <View style={styles.tabsRow}>
            <TouchableOpacity
              style={[styles.tabBtn, onglet === 'defi' && styles.tabBtnActive]}
              onPress={() => setOnglet('defi')}
            >
              <Text style={[styles.tabText, onglet === 'defi' && { color: '#FFFFFF' }]}>
                {langue === 'fr' ? '⚡ Jeu Étoiles (+10 ⭐)' : '⚡ Star Catch (+10 ⭐)'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabBtn, onglet === 'trophees' && styles.tabBtnActive]}
              onPress={() => setOnglet('trophees')}
            >
              <Text style={[styles.tabText, onglet === 'trophees' && { color: '#FFFFFF' }]}>
                {langue === 'fr' ? '🏅 Salle des Trophées' : '🏅 Trophy Room'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* ONGLET 1 : MINI-JEU D'ACTION ATTRAPE LES ÉTOILES & MANGUES */}
          {onglet === 'defi' && (
            <View style={{ alignItems: 'center' }}>
              <View style={styles.heroesMiniRow}>
                <PersonnageAnime personnage="Dro" enTrainDeParler={jeuEnCours} applaudit={bravo} taille="petit" />
                <View style={{ flex: 1, paddingHorizontal: 8 }}>
                  <Text style={styles.gameRule}>
                    {langue === 'fr'
                      ? '⭐ = +2 pts   •   🥭 = +1 pt   •   🌧️ = -1 pt\nObjectif : 10 points en 20 secondes !'
                      : '⭐ = +2 pts   •   🥭 = +1 pt   •   🌧️ = -1 pt\nGoal: 10 points in 20 seconds!'}
                  </Text>
                </View>
                <PersonnageAnime personnage="Mahika" enTrainDeParler={bravo} applaudit={bravo} taille="petit" />
              </View>

              <View style={styles.hudRow}>
                <View style={styles.hudBadge}>
                  <Text style={styles.hudText}>⏱️ {tempsRestant}s</Text>
                </View>
                <View style={[styles.hudBadge, { backgroundColor: '#FFF3E0', borderColor: '#F77F00' }]}>
                  <Text style={[styles.hudText, { color: '#E65100' }]}>🎯 {scoreJeu} / 10 pts</Text>
                </View>
              </View>

              <View style={styles.grid3x3}>
                {grille.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={[
                      styles.cellBox,
                      item === 'etoile' && { backgroundColor: '#FFF8E1', borderColor: '#FFD600' },
                      item === 'mangue' && { backgroundColor: '#E8F5E9', borderColor: '#009E60' },
                      item === 'nuage' && { backgroundColor: '#ECEFF1', borderColor: '#78909C' },
                    ]}
                    onPress={() => toucherCase(idx)}
                  >
                    <Text style={{ fontSize: 34 }}>
                      {item === 'etoile' ? '⭐' : item === 'mangue' ? '🥭' : item === 'nuage' ? '🌧️' : '🌱'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {!jeuEnCours && (
                <TouchableOpacity style={styles.startBtn} onPress={demarrerMiniJeu}>
                  <Feather name="play" size={18} color="#FFFFFF" />
                  <Text style={styles.startBtnText}>
                    {dejaGagneAujourdhui
                      ? langue === 'fr'
                        ? 'Rejouer pour le plaisir (+3 ⭐)'
                        : 'Play again for fun (+3 ⭐)'
                      : langue === 'fr'
                      ? 'Lancer le Défi du Jour (+10 ⭐)'
                      : 'Start Daily Challenge (+10 ⭐)'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* ONGLET 2 : SALLE DES TROPHÉES & BADGES */}
          {onglet === 'trophees' && (
            <ScrollView style={{ maxHeight: 370 }} showsVerticalScrollIndicator={false}>
              <Text style={styles.trophySummary}>
                {langue === 'fr'
                  ? `Tu as actuellement ⭐ ${etoilesTotales} étoiles !`
                  : `You currently have ⭐ ${etoilesTotales} stars!`}
              </Text>
              <View style={styles.trophiesGrid}>
                {TROPHEES_LISTE.map((tr) => {
                  const debloque = etoilesTotales >= tr.seuil;
                  const nomTrophe =
                    typeof tr.titre === 'string'
                      ? langue === 'fr'
                        ? tr.titre
                        : tr.titreEn || tr.titre
                      : tr.titre[langue];

                  return (
                    <View
                      key={tr.id}
                      style={[
                        styles.trophyCard,
                        debloque ? styles.trophyUnlocked : styles.trophyLocked,
                      ]}
                    >
                      <Text style={{ fontSize: 34, opacity: debloque ? 1 : 0.35 }}>
                        {debloque ? tr.emoji : '🔒'}
                      </Text>
                      <Text style={styles.trophyTitle}>{nomTrophe}</Text>
                      <Text style={styles.trophyDesc}>{tr.desc[langue]}</Text>
                      <Text style={[styles.trophyStatus, { color: debloque ? '#2E7D32' : '#888888' }]}>
                        {debloque
                          ? langue === 'fr'
                            ? '✅ Débloqué !'
                            : '✅ Unlocked!'
                          : `⭐ ${tr.seuil}`}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 16, 22, 0.72)',
    justifyContent: 'center',
    padding: 16,
  },
  modalBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    borderWidth: 2.5,
    borderColor: '#F77F00',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: { fontSize: 16, fontWeight: 'bold', color: '#6A1B9A' },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C62828',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tabBtn: {
    flex: 1,
    backgroundColor: '#F3E5F5',
    paddingVertical: 9,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  tabBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  tabText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  heroesMiniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F5FC',
    borderRadius: 14,
    padding: 8,
    marginBottom: 10,
    width: '100%',
  },
  gameRule: { fontSize: 11.5, fontWeight: 'bold', color: '#4A148C', textAlign: 'center', lineHeight: 17 },
  hudRow: { flexDirection: 'row', gap: 12, marginBottom: 10 },
  hudBadge: {
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#6A1B9A',
  },
  hudText: { fontSize: 13.5, fontWeight: 'bold', color: '#6A1B9A' },
  grid3x3: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: 258,
    gap: 8,
    marginBottom: 12,
  },
  cellBox: {
    width: 80,
    height: 76,
    borderRadius: 16,
    backgroundColor: '#F8F5FC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#CE93D8',
  },
  startBtn: {
    backgroundColor: '#F77F00',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
    gap: 8,
    width: '100%',
  },
  startBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  trophySummary: {
    fontSize: 13.5,
    fontWeight: 'bold',
    color: '#6A1B9A',
    textAlign: 'center',
    marginBottom: 10,
  },
  trophiesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  trophyCard: {
    width: '48%',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  trophyUnlocked: { backgroundColor: '#FFF8E1', borderColor: '#FFD54F' },
  trophyLocked: { backgroundColor: '#F5F5F5', borderColor: '#E0E0E0' },
  trophyTitle: { fontSize: 12.5, fontWeight: 'bold', color: '#212529', marginTop: 4, textAlign: 'center' },
  trophyDesc: { fontSize: 10.5, color: '#555555', textAlign: 'center', marginTop: 2 },
  trophyStatus: { fontSize: 11, fontWeight: 'bold', marginTop: 4 },
});
