import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { CONTES_AFRICAINS_DATA, LANGUES_EXERCICES_DATA } from '../data/modulesData';
import { Langue } from '../data/savoirData';
import { TrancheAge } from './ConnexionScreen';
import { jouerVoixIA } from '../utils/voixIA';

interface Props {
  langue: Langue;
  trancheAge: TrancheAge;
  ongletInitial?: 'histoires' | 'langues';
  onGagnerEtoiles: (points: number) => void;
}

export default function HistoiresLanguesScreen({
  langue,
  trancheAge,
  ongletInitial = 'histoires',
  onGagnerEtoiles,
}: Props) {
  const [onglet, setOnglet] = useState<'histoires' | 'langues'>(ongletInitial);
  const [indexConte, setIndexConte] = useState(0);
  const [enLectureConte, setEnLectureConte] = useState(false);

  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);
  const [bravo, setBravo] = useState(false);

  const [indexExLangue, setIndexExLangue] = useState(0);
  const [choixLangue, setChoixLangue] = useState<number | null>(null);

  useEffect(() => {
    setOnglet(ongletInitial);
  }, [ongletInitial]);

  useEffect(() => {
    return () => {
      Speech.stop();
      setEnLectureConte(false);
      setQuiParle(null);
    };
  }, [onglet, indexConte, langue]);

  const conteActuel = CONTES_AFRICAINS_DATA[indexConte];

  // Priorité à l'exercice correspondant à l'âge choisi par l'enfant, suivi des autres
  const exercicesTries = [
    ...LANGUES_EXERCICES_DATA.filter((e) => e.ageCible === trancheAge),
    ...LANGUES_EXERCICES_DATA.filter((e) => e.ageCible !== trancheAge),
  ];
  const exActuel = exercicesTries[indexExLangue % exercicesTries.length];

  const lireConteAvecMahika = () => {
    Speech.stop();
    if (enLectureConte) {
      setEnLectureConte(false);
      setQuiParle(null);
      return;
    }

    setEnLectureConte(true);
    setQuiParle('Mahika');
    onGagnerEtoiles(5);

    const histoireComplete = `${conteActuel.titre[langue]}. ${conteActuel.texte[langue].join(' ')} ${conteActuel.morale[langue]}`;
    Speech.speak(histoireComplete, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: 1.44,
      rate: 0.92,
      onDone: () => {
        setEnLectureConte(false);
        setQuiParle(null);
      },
      onStopped: () => {
        setEnLectureConte(false);
        setQuiParle(null);
      },
      onError: () => {
        setEnLectureConte(false);
        setQuiParle(null);
      },
    });
  };

  const validerExerciceLangue = (idx: number) => {
    if (choixLangue !== null) return;
    setChoixLangue(idx);

    if (idx === exActuel.bonneReponse) {
      onGagnerEtoiles(5);
      Speech.stop();
      setQuiParle('Mahika');
      setBravo(true);
      Speech.speak(
        langue === 'fr'
          ? 'Félicitations ! Tu maîtrises très bien les langues ! Bravo !'
          : 'Congratulations! You are doing great with languages! Well done!',
        {
          language: langue === 'fr' ? 'fr-FR' : 'en-US',
          pitch: 1.48,
          onDone: () => {
            setQuiParle(null);
            setBravo(false);
          },
        }
      );
    } else {
      Speech.stop();
      setQuiParle('Dro');
      Speech.speak(
        langue === 'fr' ? 'Relis bien la question et essaie encore !' : 'Read again and try once more!',
        {
          language: langue === 'fr' ? 'fr-FR' : 'en-US',
          pitch: 1.32,
          onDone: () => setQuiParle(null),
        }
      );
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* BANNIÈRE MAHIKA & DRO */}
      <View style={styles.banner}>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={quiParle === 'Mahika'}
          applaudit={bravo}
          taille="petit"
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '📖 Contes & Langues (FR / EN)' : '📖 Stories & Languages (FR / EN)'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? `Programme adapté : ${trancheAge} ans • Accompagné par Mahika`
              : `Adapted program: Ages ${trancheAge} • Guided by Mahika`}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={quiParle === 'Dro'}
          applaudit={bravo}
          taille="petit"
        />
      </View>

      {/* ONGLETS CONTES AFRICAINS / FRANÇAIS & ANGLAIS */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'histoires' && styles.tabBtnActive]}
          onPress={() => setOnglet('histoires')}
        >
          <Text style={[styles.tabText, onglet === 'histoires' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🦁 Contes Africains' : '🦁 African Tales'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, onglet === 'langues' && styles.tabBtnActive]}
          onPress={() => {
            setChoixLangue(null);
            setOnglet('langues');
          }}
        >
          <Text style={[styles.tabText, onglet === 'langues' && { color: '#FFFFFF' }]}>
            {langue === 'fr' ? '🗣️ Français & Anglais' : '🗣️ French & English'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ONGLET 1 : CONTES AFRICAINS ILLUSTRÉS */}
      {onglet === 'histoires' && (
        <View style={styles.card}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, marginBottom: 12 }}>
            {CONTES_AFRICAINS_DATA.map((c, idx) => (
              <TouchableOpacity
                key={c.id}
                style={[styles.storyChip, indexConte === idx && styles.storyChipActive]}
                onPress={() => setIndexConte(idx)}
              >
                <Text style={[styles.storyChipText, indexConte === idx && { color: '#FFFFFF' }]}>
                  {langue === 'fr' ? `Conte ${idx + 1}` : `Story ${idx + 1}`}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.illustrationBox}>
            <Text style={{ fontSize: 44 }}>{conteActuel.illustration}</Text>
            <Text style={styles.storyTitle}>{conteActuel.titre[langue]}</Text>
          </View>

          <View style={styles.storyBody}>
            {conteActuel.texte[langue].map((para, i) => (
              <Text key={i} style={styles.storyParagraph}>
                {para}
              </Text>
            ))}
          </View>

          <View style={styles.moralBox}>
            <Text style={styles.moralText}>{conteActuel.morale[langue]}</Text>
          </View>

          <TouchableOpacity
            style={[styles.listenBtn, enLectureConte && { backgroundColor: '#D84315' }]}
            onPress={lireConteAvecMahika}
          >
            <Feather name={enLectureConte ? 'square' : 'volume-2'} size={18} color="#FFFFFF" />
            <Text style={styles.listenBtnText}>
              {enLectureConte
                ? langue === 'fr'
                  ? 'Arrêter la lecture'
                  : 'Stop Reading'
                : langue === 'fr'
                ? '🎧 Écouter Mahika raconter (+5 ⭐)'
                : '🎧 Listen to Mahika tell (+5 ⭐)'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ONGLET 2 : FRANÇAIS & ANGLAIS ADAPTÉS À L'ÂGE */}
      {onglet === 'langues' && (
        <View style={styles.card}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>{exActuel.sujet[langue]}</Text>
          </View>

          <Text style={styles.questionText}>{exActuel.question[langue]}</Text>

          <View style={{ gap: 10, marginTop: 14 }}>
            {exActuel.options[langue].map((opt, idx) => {
              const estBonne = idx === exActuel.bonneReponse;
              const estChoisi = choixLangue === idx;
              const styleBtn: any[] = [styles.optionBtn];
              const styleTxt: any[] = [styles.optionText];

              if (choixLangue !== null) {
                if (estBonne) {
                  styleBtn.push({ backgroundColor: '#2E7D32', borderColor: '#2E7D32' });
                  styleTxt.push({ color: '#FFFFFF' });
                } else if (estChoisi) {
                  styleBtn.push({ backgroundColor: '#C62828', borderColor: '#C62828' });
                  styleTxt.push({ color: '#FFFFFF' });
                }
              }

              return (
                <TouchableOpacity key={idx} style={styleBtn} onPress={() => validerExerciceLangue(idx)}>
                  <Text style={styleTxt}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {choixLangue !== null && (
            <TouchableOpacity
              style={styles.listenBtn}
              onPress={() => {
                setChoixLangue(null);
                setIndexExLangue((prev) => prev + 1);
              }}
            >
              <Text style={styles.listenBtnText}>
                {langue === 'fr' ? 'Exercice suivant ➔' : 'Next Exercise ➔'}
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
  tabText: { fontSize: 12.5, fontWeight: 'bold', color: '#6A1B9A' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  storyChip: {
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
  },
  storyChipActive: { backgroundColor: '#6A1B9A' },
  storyChipText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  illustrationBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  storyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4E342E',
    textAlign: 'center',
    marginTop: 6,
  },
  storyBody: { gap: 10, marginBottom: 12 },
  storyParagraph: { fontSize: 13.5, color: '#212529', lineHeight: 21 },
  moralBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  moralText: { fontSize: 12.5, fontWeight: 'bold', color: '#1B5E20', lineHeight: 18 },
  listenBtn: {
    backgroundColor: '#6A1B9A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
    marginTop: 8,
  },
  listenBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  levelBadge: {
    backgroundColor: '#F3E5F5',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 10,
  },
  levelBadgeText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
  questionText: { fontSize: 16.5, fontWeight: 'bold', color: '#212529', lineHeight: 24 },
  optionBtn: {
    backgroundColor: '#F8F5FC',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CE93D8',
    alignItems: 'center',
  },
  optionText: { fontSize: 15, fontWeight: 'bold', color: '#4A148C' },
});
