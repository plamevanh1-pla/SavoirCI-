  import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import GuideJeu3D from '../components/GuideJeu3D';
import PersonnageAnime from '../components/PersonnageAnime';
import { LECONS_COMPLETES_CLASSE, QUESTIONS_CHRONO_CLASSE } from '../data/classeData';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  domaineActif: 'histoire_geo' | 'sciences' | 'maths';
  onGagnerEtoiles?: (points: number) => void;
}

export default function ClasseCIScreen({ langue, domaineActif, onGagnerEtoiles }: Props) {
  const [modeClasse, setModeClasse] = useState<'lecons' | 'jeu'>('lecons');
  const [indexLecon, setIndexLecon] = useState(0);
  const [quiParle, setQuiParle] = useState<'Dro' | 'Mahika' | null>(null);

  // Vraie horloge murale qui tourne chaque seconde
  const [maintenant, setMaintenant] = useState(new Date());

  const [indexChrono, setIndexChrono] = useState(0);
  const [tempsRestant, setTempsRestant] = useState(30);
  const [scoreChrono, setScoreChrono] = useState(0);
  const [reponseChrono, setReponseChrono] = useState<number | null>(null);
  const [jeuTermine, setJeuTermine] = useState(false);

  const leconsDuDomaine = LECONS_COMPLETES_CLASSE.filter((l) => l.domaine === domaineActif);
  const questionsDuDomaine = QUESTIONS_CHRONO_CLASSE.filter((q) => q.domaine === domaineActif);

  useEffect(() => {
    const horlogeTimer = setInterval(() => {
      setMaintenant(new Date());
    }, 1000);
    return () => clearInterval(horlogeTimer);
  }, []);

  useEffect(() => {
    setIndexLecon(0);
    setIndexChrono(0);
    setTempsRestant(30);
    setScoreChrono(0);
    setReponseChrono(null);
    setJeuTermine(false);
    setModeClasse('lecons');
  }, [domaineActif]);

  useEffect(() => {
    return () => {
      Speech.stop();
      setQuiParle(null);
    };
  }, [indexLecon, modeClasse, langue, domaineActif]);

  useEffect(() => {
    if (modeClasse !== 'jeu' || jeuTermine || reponseChrono !== null) return;
    if (tempsRestant === 0) {
      setReponseChrono(-1);
      return;
    }
    const timer = setTimeout(() => setTempsRestant((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [modeClasse, tempsRestant, jeuTermine, reponseChrono]);

  // Calcul des angles réels des aiguilles de la montre
  const heures = maintenant.getHours();
  const minutes = maintenant.getMinutes();
  const secondes = maintenant.getSeconds();

  const angleSecondes = secondes * 6;
  const angleMinutes = minutes * 6 + secondes * 0.1;
  const angleHeures = ((heures % 12) * 30) + (minutes * 0.5);

  const heureFormatee = `${String(heures).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;

  const leconActuelle = leconsDuDomaine[indexLecon] || leconsDuDomaine[0] || LECONS_COMPLETES_CLASSE[0];
  const questionChronoActuelle =
    questionsDuDomaine[indexChrono] || questionsDuDomaine[0] || QUESTIONS_CHRONO_CLASSE[0];

  const titreExerciceBouton =
    domaineActif === 'histoire_geo'
      ? langue === 'fr'
        ? '🗺️ Exercices Histoire-Géo (30s)'
        : '🗺️ History-Geo Exercises (30s)'
      : domaineActif === 'maths'
      ? langue === 'fr'
        ? '➗ Exercices Maths (30s)'
        : '➗ Math Exercises (30s)'
      : langue === 'fr'
      ? '🔬 Exercices Sciences (30s)'
      : '🔬 Science Exercises (30s)';

  const faireParlerEnfant = (enfant: 'Dro' | 'Mahika') => {
    Speech.stop();
    if (quiParle === enfant) {
      setQuiParle(null);
      return;
    }
    setQuiParle(enfant);
    const texte =
      enfant === 'Dro' ? leconActuelle.dialogueKoffi[langue] : leconActuelle.dialogueAya[langue];
    Speech.speak(texte, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: enfant === 'Dro' ? 1.32 : 1.48,
      rate: 0.96,
      onDone: () => setQuiParle(null),
      onStopped: () => setQuiParle(null),
      onError: () => setQuiParle(null),
    });
  };

  const validerChoixChrono = (idx: number) => {
    if (reponseChrono !== null) return;
    setReponseChrono(idx);
    if (idx === questionChronoActuelle.bonneReponse) {
      setScoreChrono((prev) => prev + 1);
      if (onGagnerEtoiles) onGagnerEtoiles(5);
    }
  };

  const questionChronoSuivante = () => {
    if (indexChrono + 1 < questionsDuDomaine.length) {
      setIndexChrono((prev) => prev + 1);
      setTempsRestant(30);
      setReponseChrono(null);
    } else {
      setJeuTermine(true);
    }
  };

  const recommencerJeuChrono = () => {
    setIndexChrono(0);
    setTempsRestant(30);
    setScoreChrono(0);
    setReponseChrono(null);
    setJeuTermine(false);
  };
     return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* MUR DE LA CLASSE AVEC VRAIE HORLOGE MURALE QUI TOURNE */}
      <View style={styles.classroomWall}>
        <View style={styles.flagMini}>
          <View style={{ flex: 1, backgroundColor: '#F77F00' }} />
          <View style={{ flex: 1, backgroundColor: '#FFFFFF' }} />
          <View style={{ flex: 1, backgroundColor: '#009E60' }} />
        </View>

        <Text style={styles.wallTitle}>
          {langue === 'fr' ? '🏫 SALLE DE CLASSE SAVOIR-CI' : '🏫 SAVOIR-CI CLASSROOM'}
        </Text>

        {/* MONTRE ANALOGIQUE + HEURE RÉELLE EN DIRECT */}
        <View style={styles.clockContainer}>
          <Svg width={44} height={44} viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="46" fill="#FFFFFF" stroke="#6A1B9A" strokeWidth="6" />
            <Circle cx="50" cy="12" r="3" fill="#6A1B9A" />
            <Circle cx="88" cy="50" r="3" fill="#6A1B9A" />
            <Circle cx="50" cy="88" r="3" fill="#6A1B9A" />
            <Circle cx="12" cy="50" r="3" fill="#6A1B9A" />
            <Line
              x1="50"
              y1="50"
              x2="50"
              y2="25"
              stroke="#212529"
              strokeWidth="6"
              strokeLinecap="round"
              transform={`rotate(${angleHeures}, 50, 50)`}
            />
            <Line
              x1="50"
              y1="50"
              x2="50"
              y2="16"
              stroke="#6A1B9A"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${angleMinutes}, 50, 50)`}
            />
            <Line
              x1="50"
              y1="56"
              x2="50"
              y2="12"
              stroke="#D32F2F"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${angleSecondes}, 50, 50)`}
            />
            <Circle cx="50" cy="50" r="4.5" fill="#D32F2F" />
          </Svg>
          <Text style={styles.digitalTimeText}>{heureFormatee}</Text>
        </View>
      </View>

      {/* BASCULE ENTRE LEÇONS AU TABLEAU & EXERCICES CHRONOMÉTRÉS (30 SECONDES) */}
      <View style={styles.modeSwitchRow}>
        <TouchableOpacity
          style={[styles.modeBtn, modeClasse === 'lecons' && styles.modeBtnActive]}
          onPress={() => setModeClasse('lecons')}
        >
          <Text style={[styles.modeBtnText, modeClasse === 'lecons' && styles.modeBtnTextActive]}>
            {langue === 'fr' ? '📚 Leçons au Tableau' : '📚 Board Lessons'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeBtn, modeClasse === 'jeu' && styles.modeBtnActive]}
          onPress={() => {
            recommencerJeuChrono();
            setModeClasse('jeu');
          }}
        >
          <Text style={[styles.modeBtnText, modeClasse === 'jeu' && styles.modeBtnTextActive]}>
            {titreExerciceBouton}
          </Text>
        </TouchableOpacity>
      </View>

      {modeClasse === 'lecons' ? (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.lessonTabs}>
            {leconsDuDomaine.map((lec, idx) => {
              const active = indexLecon === idx;
              return (
                <TouchableOpacity
                  key={lec.id}
                  style={[styles.lessonChip, active && styles.lessonChipActive]}
                  onPress={() => setIndexLecon(idx)}
                >
                  <Text style={[styles.lessonChipText, active && styles.lessonChipTextActive]}>
                    {lec.categorie[langue]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.boardAndTeacherRow}>
            <View style={styles.teachersColumn}>
              <PersonnageAnime
                personnage="Dro"
                enTrainDeParler={quiParle === 'Dro'}
                taille="petit"
                onPress={() => faireParlerEnfant('Dro')}
              />
              <TouchableOpacity
                style={[styles.miniVoiceBtn, quiParle === 'Dro' && styles.miniVoiceBtnActive]}
                onPress={() => faireParlerEnfant('Dro')}
              >
                <Feather name={quiParle === 'Dro' ? 'square' : 'volume-2'} size={12} color="#FFFFFF" />
                <Text style={styles.miniVoiceTxt}>Dro</Text>
              </TouchableOpacity>

              <View style={{ height: 10 }} />

              <PersonnageAnime
                personnage="Mahika"
                enTrainDeParler={quiParle === 'Mahika'}
                taille="petit"
                onPress={() => faireParlerEnfant('Mahika')}
              />
              <TouchableOpacity
                style={[
                  styles.miniVoiceBtn,
                  { backgroundColor: '#8E24AA' },
                  quiParle === 'Mahika' && styles.miniVoiceBtnActive,
                ]}
                onPress={() => faireParlerEnfant('Mahika')}
              >
                <Feather name={quiParle === 'Mahika' ? 'square' : 'volume-2'} size={12} color="#FFFFFF" />
                <Text style={styles.miniVoiceTxt}>Mahika</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.blackboardFrame}>
              <View style={styles.blackboardInner}>
                <Text style={styles.chalkTitle}>{leconActuelle.titreTableau[langue]}</Text>
                <View style={styles.chalkDivider} />
                {leconActuelle.pointsTableau[langue].map((ligne, i) => (
                  <Text key={i} style={styles.chalkLine}>
                    {ligne}
                  </Text>
                ))}
              </View>
              <View style={styles.chalkTray}>
                <View style={[styles.chalkPiece, { backgroundColor: '#FFFFFF' }]} />
                <View style={[styles.chalkPiece, { backgroundColor: '#FFF59D' }]} />
                <View style={[styles.chalkPiece, { backgroundColor: '#F48FB1' }]} />
              </View>
            </View>
          </View>

          <View style={styles.teacherSpeechCard}>
            <Text style={styles.speechLabel}>👦🏾 Dro :</Text>
            <Text style={styles.speechText}>{leconActuelle.dialogueKoffi[langue]}</Text>
            <Text style={[styles.speechLabel, { marginTop: 8, color: '#8E24AA' }]}>👧🏾 Mahika :</Text>
            <Text style={styles.speechText}>{leconActuelle.dialogueAya[langue]}</Text>
          </View>
        </>
      ) : (
        <>
          <GuideJeu3D langue={langue} typeJeu="chrono" />

          <View style={styles.chronoCard}>
            {jeuTermine ? (
              <View style={{ alignItems: 'center', paddingVertical: 16 }}>
                <Text style={{ fontSize: 48, marginBottom: 8 }}>🏆</Text>
                <Text style={styles.chronoResultTitle}>
                  {langue === 'fr' ? 'Exercices Terminés !' : 'Exercises Completed!'}
                </Text>
                <Text style={styles.chronoResultScore}>
                  {langue === 'fr'
                    ? `Score final : ${scoreChrono} / ${questionsDuDomaine.length}`
                    : `Final Score: ${scoreChrono} / ${questionsDuDomaine.length}`}
                </Text>
                <TouchableOpacity style={styles.primaryBtn} onPress={recommencerJeuChrono}>
                  <Feather name="rotate-ccw" size={16} color="#FFFFFF" />
                  <Text style={styles.primaryBtnText}>
                    {langue === 'fr' ? 'Recommencer les Exercices' : 'Restart Exercises'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.chronoHeader}>
                  <Text style={styles.chronoStep}>
                    {indexChrono + 1} / {questionsDuDomaine.length}
                  </Text>
                  <View style={[styles.timerPill, tempsRestant <= 5 && { backgroundColor: '#C62828' }]}>
                    <Feather name="clock" size={14} color="#FFFFFF" />
                    <Text style={styles.timerText}>{tempsRestant}s</Text>
                  </View>
                  <Text style={styles.chronoScoreText}>Score: {scoreChrono}</Text>
                </View>

                <Text style={styles.chronoQuestion}>{questionChronoActuelle.question[langue]}</Text>

                <View style={{ gap: 10, marginTop: 14 }}>
                  {questionChronoActuelle.options[langue].map((opt, idx) => {
                    const estBonne = idx === questionChronoActuelle.bonneReponse;
                    const estChoisie = reponseChrono === idx;
                    const styleOpt: any[] = [styles.optionBtn];
                    const styleTxt: any[] = [styles.optionText];

                    if (reponseChrono !== null) {
                      if (estBonne) {
                        styleOpt.push(styles.optionCorrect);
                        styleTxt.push({ color: '#FFFFFF', fontWeight: 'bold' });
                      } else if (estChoisie) {
                        styleOpt.push(styles.optionWrong);
                        styleTxt.push({ color: '#FFFFFF', fontWeight: 'bold' });
                      }
                    }

                    return (
                      <TouchableOpacity key={idx} style={styleOpt} onPress={() => validerChoixChrono(idx)}>
                        <Text style={styleTxt}>{opt}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                                 {reponseChrono !== null && (
                  <View style={{ marginTop: 14 }}>
                    <Text style={styles.feedbackText}>
                      {reponseChrono === -1
                        ? langue === 'fr'
                          ? '⏰ Temps écoulé (30s) !'
                          : '⏰ Time is up (30s)!'
                        : reponseChrono === questionChronoActuelle.bonneReponse
                        ? langue === 'fr'
                          ? '✅ Bravo, bonne réponse ! (+5 ⭐)'
                          : '✅ Great, correct answer! (+5 ⭐)'
                        : langue === 'fr'
                        ? '❌ Mauvaise réponse !'
                        : '❌ Wrong answer!'}
                    </Text>
                    <TouchableOpacity style={styles.primaryBtn} onPress={questionChronoSuivante}>
                      <Text style={styles.primaryBtnText}>
                        {langue === 'fr' ? 'Question suivante ➔' : 'Next question ➔'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 12, paddingBottom: 40 },
  classroomWall: {
    backgroundColor: '#FFF8E1',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: '#FFE082',
    marginBottom: 10,
  },
  flagMini: { width: 28, height: 18, flexDirection: 'row', borderRadius: 3, overflow: 'hidden', borderWidth: 0.5, borderColor: '#CCC' },
  wallTitle: { fontSize: 12, fontWeight: 'bold', color: '#4E342E', letterSpacing: 0.4 },
  clockContainer: { alignItems: 'center' },
  digitalTimeText: { fontSize: 10, fontWeight: 'bold', color: '#6A1B9A', marginTop: 2 },
  modeSwitchRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  modeBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  modeBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  modeBtnText: { fontSize: 11, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center' },
  modeBtnTextActive: { color: '#FFFFFF' },
  lessonTabs: { gap: 8, paddingBottom: 10 },
  lessonChip: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, borderWidth: 1, borderColor: '#CE93D8' },
  lessonChipActive: { backgroundColor: '#8E24AA', borderColor: '#8E24AA' },
  lessonChipText: { fontSize: 11.5, fontWeight: 'bold', color: '#6A1B9A' },
  lessonChipTextActive: { color: '#FFFFFF' },
  boardAndTeacherRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  teachersColumn: { alignItems: 'center', width: 72, backgroundColor: '#FFFFFF', paddingVertical: 10, borderRadius: 14, borderWidth: 1, borderColor: '#E1BEE7' },
  miniVoiceBtn: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#6A1B9A', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, marginTop: 4 },
  miniVoiceBtnActive: { backgroundColor: '#D84315' },
  miniVoiceTxt: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
  blackboardFrame: { flex: 1, backgroundColor: '#6D4C41', padding: 7, borderRadius: 16, elevation: 4 },
  blackboardInner: { backgroundColor: '#1B5E20', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#2E7D32' },
  chalkTitle: { color: '#FFF59D', fontSize: 13, fontWeight: 'bold', marginBottom: 6 },
  chalkDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 8 },
  chalkLine: { color: '#FFFFFF', fontSize: 12, lineHeight: 18, marginBottom: 5, fontWeight: '500' },
  chalkTray: { flexDirection: 'row', justifyContent: 'flex-end', gap: 6, marginTop: 6, paddingRight: 8 },
  chalkPiece: { width: 16, height: 4, borderRadius: 2 },
  teacherSpeechCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#E1BEE7' },
  speechLabel: { fontSize: 12.5, fontWeight: 'bold', color: '#E65100', marginBottom: 2 },
  speechText: { fontSize: 12.5, color: '#333333', lineHeight: 18 },
  chronoCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#E1BEE7' },
  chronoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  chronoStep: { fontSize: 12, fontWeight: 'bold', color: '#8E24AA' },
  timerPill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#6A1B9A', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 14 },
  timerText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  chronoScoreText: { fontSize: 12, fontWeight: 'bold', color: '#4A148C' },
  chronoQuestion: { fontSize: 17, fontWeight: 'bold', color: '#212529', lineHeight: 24 },
  optionBtn: { backgroundColor: '#F8F5FC', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#CE93D8' },
  optionCorrect: { backgroundColor: '#2E7D32', borderColor: '#2E7D32' },
  optionWrong: { backgroundColor: '#C62828', borderColor: '#C62828' },
  optionText: { fontSize: 14, color: '#4A148C', fontWeight: '600' },
  feedbackText: { fontSize: 14, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center', marginBottom: 8 },
  primaryBtn: { backgroundColor: '#6A1B9A', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 12, gap: 8, marginTop: 6 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
  chronoResultTitle: { fontSize: 20, fontWeight: 'bold', color: '#6A1B9A' },
  chronoResultScore: { fontSize: 16, fontWeight: 'bold', color: '#212529', marginVertical: 10 },
});
