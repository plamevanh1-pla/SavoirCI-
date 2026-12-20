import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';
import { jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

type TypeOperation = 'addition' | 'soustraction' | 'multiplication' | 'division';

const OPERATIONS_POSEES: {
  type: TypeOperation;
  symbole: string;
  haut: number;
  bas: number;
  resultat: number;
}[] = [
  { type: 'addition', symbole: '+', haut: 24, bas: 15, resultat: 39 },
  { type: 'addition', symbole: '+', haut: 47, bas: 36, resultat: 83 },
  { type: 'addition', symbole: '+', haut: 125, bas: 64, resultat: 189 },
  { type: 'soustraction', symbole: '-', haut: 48, bas: 23, resultat: 25 },
  { type: 'soustraction', symbole: '-', haut: 75, bas: 34, resultat: 41 },
  { type: 'soustraction', symbole: '-', haut: 90, bas: 45, resultat: 45 },
  { type: 'multiplication', symbole: '×', haut: 12, bas: 3, resultat: 36 },
  { type: 'multiplication', symbole: '×', haut: 24, bas: 2, resultat: 48 },
  { type: 'multiplication', symbole: '×', haut: 15, bas: 4, resultat: 60 },
  { type: 'division', symbole: '÷', haut: 18, bas: 3, resultat: 6 },
  { type: 'division', symbole: '÷', haut: 24, bas: 4, resultat: 6 },
  { type: 'division', symbole: '÷', haut: 35, bas: 5, resultat: 7 },
];

export default function MathsScreen({ langue, onGagnerEtoiles }: Props) {
  const [onglet, setOnglet] = useState<'tables' | 'poser' | 'nombres'>('tables');
  const [typeTable, setTypeTable] = useState<TypeOperation>('addition');
  const [tableChoisie, setTableChoisie] = useState<number>(2);

  const [indexPose, setIndexPose] = useState(0);
  const [saisieEnfant, setSaisieEnfant] = useState('');
  const [etatCorrection, setEtatCorrection] = useState<'neutre' | 'bravo' | 'erreur'>('neutre');

  const [chiffreActif, setChiffreActif] = useState(1);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);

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

  const operationActuelle = OPERATIONS_POSEES[indexPose % OPERATIONS_POSEES.length];

  const appuyerChiffre = (c: string) => {
    if (etatCorrection === 'bravo') return;
    setEtatCorrection('neutre');
    if (saisieEnfant.length < 4) {
      setSaisieEnfant((prev) => prev + c);
    }
  };

  const verifierOperationPosee = () => {
    if (!saisieEnfant) return;
    const val = parseInt(saisieEnfant, 10);
    if (val === operationActuelle.resultat) {
      setEtatCorrection('bravo');
      onGagnerEtoiles(5);
      parler(
        'Dro',
        langue === 'fr'
          ? 'Bravo ! ' + operationActuelle.haut + ' ' + operationActuelle.symbole + ' ' + operationActuelle.bas + ' égale ' + operationActuelle.resultat + ' ! Tu es un champion en calcul !'
          : 'Great job! ' + operationActuelle.haut + ' ' + operationActuelle.symbole + ' ' + operationActuelle.bas + ' equals ' + operationActuelle.resultat + '!',
        true
      );
    } else {
      setEtatCorrection('erreur');
      parler(
        'Mahika',
        langue === 'fr'
          ? 'Pas tout à fait, recompte bien les unités et les dizaines puis réessaie !'
          : 'Not quite, recount carefully and try again!',
        false
      );
    }
  };

  const genererLignesTable = () => {
    const lignes = [];
    for (let i = 1; i <= 12; i++) {
      if (typeTable === 'addition') {
        lignes.push({ gauche: `${tableChoisie} + ${i}`, droite: `${tableChoisie + i}`, vocal: `${tableChoisie} plus ${i} égale ${tableChoisie + i}` });
      } else if (typeTable === 'soustraction') {
        const grand = tableChoisie + i;
        lignes.push({ gauche: `${grand} - ${tableChoisie}`, droite: `${i}`, vocal: `${grand} moins ${tableChoisie} égale ${i}` });
      } else if (typeTable === 'multiplication') {
        lignes.push({ gauche: `${tableChoisie} × ${i}`, droite: `${tableChoisie * i}`, vocal: `${tableChoisie} fois ${i} égale ${tableChoisie * i}` });
      } else {
        const dividende = tableChoisie * i;
        lignes.push({ gauche: `${dividende} ÷ ${tableChoisie}`, droite: `${i}`, vocal: `${dividende} divisé par ${tableChoisie} égale ${i}` });
      }
    }
    return lignes;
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
            parler(
              'Dro',
              langue === 'fr'
                ? 'Révise les 4 tables et pose tes opérations comme sur un cahier d’école !'
                : 'Review all 4 math tables and solve vertical operations like in school!'
            )
          }
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '➗ Mathématiques & Calcul Posé' : '➗ Math Tables & Vertical Math'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'Tables (+, -, ×, ÷) • Pose et Effectue • 1–100'
              : 'Tables (+, -, ×, ÷) • Vertical Operations • 1–100'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
        />
      </View>

      {/* LES 3 ONGLETS */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'tables' && styles.tabBtnActive]}
          onPress={() => setOnglet('tables')}
        >
          <Text style={[styles.tabText, onglet === 'tables' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '📋 Les 4 Tables' : '📋 4 Tables'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'poser' && styles.tabBtnActive]}
          onPress={() => {
            setSaisieEnfant('');
            setEtatCorrection('neutre');
            setOnglet('poser');
          }}
        >
          <Text style={[styles.tabText, onglet === 'poser' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '✍️ Pose & Effectue' : '✍️ Vertical Math'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'nombres' && styles.tabBtnActive]}
          onPress={() => setOnglet('nombres')}
        >
          <Text style={[styles.tabText, onglet === 'nombres' && { color: '#FFFFFF' }]}>
            1–100
          </Text>
        </TouchableOpacity>
      </View>

      {/* ONGLET 1 : LES 4 TABLES (ADDITION, SOUSTRACTION, MULTIPLICATION, DIVISION) */}
      {onglet === 'tables' && (
        <View style={styles.card}>
          <View style={styles.opTypeRow}>
            {[
              { id: 'addition', label: '➕ Add' },
              { id: 'soustraction', label: '➖ Sous' },
              { id: 'multiplication', label: '✖️ Mult' },
              { id: 'division', label: '➗ Div' },
            ].map((op) => {
              const active = typeTable === op.id;
              return (
                <TouchableOpacity
                  key={op.id}
                  style={[styles.opPill, active && styles.opPillActive]}
                  onPress={() => setTypeTable(op.id as TypeOperation)}
                >
                  <Text style={[styles.opPillText, active && { color: '#FFFFFF' }]}>{op.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.subLabel}>
            {langue === 'fr' ? 'Choisis la table de :' : 'Choose table of:'}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, marginBottom: 12 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
              const active = tableChoisie === num;
              return (
                <TouchableOpacity
                  key={num}
                  style={[styles.numChip, active && styles.numChipActive]}
                  onPress={() => {
                    setTableChoisie(num);
                    parler('Dro', (langue === 'fr' ? 'Table de ' : 'Table of ') + num);
                  }}
                >
                  <Text style={[styles.numChipText, active && { color: '#FFFFFF' }]}>{num}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.tableGrid}>
            {genererLignesTable().map((ligne, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.tableRowBox}
                onPress={() => parler('Dro', ligne.vocal)}
              >
                <Text style={styles.tableLeft}>{ligne.gauche} =</Text>
                <Text style={styles.tableRight}>{ligne.droite}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* ONGLET 2 : POSE ET EFFECTUE */}
      {onglet === 'poser' && (
        <View style={styles.card}>
          <Text style={styles.poseHeader}>
            {langue === 'fr'
              ? `Exercice ${indexPose + 1} : Pose et effectue l'opération`
              : `Exercise ${indexPose + 1}: Solve the vertical operation`}
          </Text>

          <View style={styles.verticalBoard}>
            <View style={styles.verticalLine}>
              <Text style={styles.verticalNumber}>{operationActuelle.haut}</Text>
            </View>
            <View style={styles.verticalLine}>
              <Text style={styles.verticalSymbol}>{operationActuelle.symbole}</Text>
              <Text style={styles.verticalNumber}>{operationActuelle.bas}</Text>
            </View>
            <View style={styles.equalsBar} />
            <View
              style={[
                styles.answerSlot,
                etatCorrection === 'bravo' && { borderColor: '#2E7D32', backgroundColor: '#E8F5E9' },
                etatCorrection === 'erreur' && { borderColor: '#C62828', backgroundColor: '#FFEBEE' },
              ]}
            >
              <Text style={styles.answerSlotText}>{saisieEnfant || '?'}</Text>
            </View>
          </View>

          {/* PAVÉ NUMÉRIQUE POUR L'ENFANT */}
          <View style={styles.numpadGrid}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((chiffre) => (
              <TouchableOpacity
                key={chiffre}
                style={styles.padKey}
                onPress={() => appuyerChiffre(chiffre)}
              >
                <Text style={styles.padKeyText}>{chiffre}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.padKey, { backgroundColor: '#FFEBEE', borderColor: '#C62828' }]}
              onPress={() => {
                setSaisieEnfant((prev) => prev.slice(0, -1));
                setEtatCorrection('neutre');
              }}
            >
              <Feather name="delete" size={18} color="#C62828" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.padKey, { backgroundColor: '#2E7D32', borderColor: '#2E7D32' }]}
              onPress={verifierOperationPosee}
            >
              <Feather name="check" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {etatCorrection === 'bravo' && (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => {
                setIndexPose((prev) => prev + 1);
                setSaisieEnfant('');
                setEtatCorrection('neutre');
              }}
            >
              <Text style={styles.nextBtnText}>
                {langue === 'fr' ? 'Opération suivante ➔' : 'Next Operation ➔'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      {/* ONGLET 3 : NOMBRES 1 À 100 */}
      {onglet === 'nombres' && (
        <View style={styles.card}>
          <View style={styles.showcaseBox}>
            <Text style={styles.bigNumber}>{chiffreActif}</Text>
            <Text style={styles.tensInfo}>
              {langue === 'fr'
                ? `${Math.floor(chiffreActif / 10)} dizaine(s) et ${chiffreActif % 10} unité(s)`
                : `${Math.floor(chiffreActif / 10)} ten(s) and ${chiffreActif % 10} unit(s)`}
            </Text>
            <Text style={{ fontSize: 20, textAlign: 'center', marginTop: 4 }}>
              {'🥭 '.repeat(Math.min(chiffreActif, 10))}
            </Text>
          </View>

          <View style={styles.numbersGrid}>
            {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => {
              const sel = chiffreActif === num;
              return (
                <TouchableOpacity
                  key={num}
                  style={[styles.gridNumBtn, sel && { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' }]}
                  onPress={() => {
                    setChiffreActif(num);
                    parler('Dro', String(num));
                  }}
                >
                  <Text style={[styles.gridNumText, sel && { color: '#FFFFFF' }]}>{num}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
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
  bannerTitle: { fontSize: 13.5, fontWeight: 'bold', color: '#6A1B9A' },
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  opTypeRow: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  opPill: {
    flex: 1,
    backgroundColor: '#F3E5F5',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  opPillActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  opPillText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
  subLabel: { fontSize: 12, fontWeight: 'bold', color: '#4A148C', marginBottom: 6 },
  numChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F5FC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  numChipActive: { backgroundColor: '#F77F00', borderColor: '#F77F00' },
  numChipText: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A' },
  tableGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  tableRowBox: {
    width: '48%',
    backgroundColor: '#F8F5FC',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  tableLeft: { fontSize: 14, fontWeight: '600', color: '#333333' },
  tableRight: { fontSize: 16, fontWeight: 'bold', color: '#6A1B9A' },
  poseHeader: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center', marginBottom: 12 },
  verticalBoard: {
    backgroundColor: '#FFFDF7',
    borderRadius: 16,
    padding: 18,
    alignItems: 'flex-end',
    alignSelf: 'center',
    width: 210,
    borderWidth: 2,
    borderColor: '#90CAF9',
    marginBottom: 16,
  },
  verticalLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', width: '100%' },
  verticalSymbol: { fontSize: 28, fontWeight: 'bold', color: '#E65100', marginRight: 24 },
  verticalNumber: { fontSize: 34, fontWeight: 'bold', color: '#212529', letterSpacing: 4 },
  equalsBar: { width: '100%', height: 3, backgroundColor: '#212529', marginVertical: 8 },
  answerSlot: {
    minWidth: 110,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6A1B9A',
    backgroundColor: '#F3E5F5',
    alignItems: 'flex-end',
  },
  answerSlotText: { fontSize: 30, fontWeight: 'bold', color: '#6A1B9A', letterSpacing: 3 },
  numpadGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  padKey: {
    width: '22%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F8F5FC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CE93D8',
  },
  padKeyText: { fontSize: 18, fontWeight: 'bold', color: '#4A148C' },
  nextBtn: {
    backgroundColor: '#6A1B9A',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
  showcaseBox: { backgroundColor: '#F3E5F5', borderRadius: 16, padding: 14, alignItems: 'center', marginBottom: 12 },
  bigNumber: { fontSize: 44, fontWeight: 'bold', color: '#6A1B9A' },
  tensInfo: { fontSize: 12.5, fontWeight: 'bold', color: '#E65100', marginVertical: 4 },
  numbersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' },
  gridNumBtn: {
    width: 44,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F8F5FC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  gridNumText: { fontSize: 13.5, fontWeight: 'bold', color: '#6A1B9A' },
});
