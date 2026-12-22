import SavoirTVScreen from './src/screens/SavoirTVScreen';
import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Network from 'expo-network';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import GuideJeu3D from './src/components/GuideJeu3D';
import LeconDuJourCard from './src/components/LeconDuJourCard';
import { Langue } from './src/data/savoirData';
import ChansonsScreen from './src/screens/ChansonsScreen';
import ClasseCIScreen from './src/screens/ClasseCIScreen';
import ConnexionScreen, { TrancheAge } from './src/screens/ConnexionScreen';
import CouleursFormesScreen from './src/screens/CouleursFormesScreen';
import HistoiresLanguesScreen from './src/screens/HistoiresLanguesScreen';
import JeuxEducatifsScreen from './src/screens/JeuxEducatifsScreen';
import LireEcrireScreen from './src/screens/LireEcrireScreen';
import MenuScreen from './src/screens/MenuScreen';
import MathsScreen from './src/screens/MathsScreen';
import DefiEtTropheesModal from './src/components/DefiEtTropheesModal';
import { useKeepAwake } from 'expo-keep-awake';
import { arreterVoixIA, CleVoixIA, jouerVoixIA, parlerEnfantIA } from './src/utils/voixIA';
import { supabase } from './src/config/supabaseClient';
import DicteeScreen from './src/screens/DicteeScreen';
import CivismeScreen from './src/screens/CivismeScreen';
import ColoriageScreen from './src/screens/ColoriageScreen';
import AnimauxScreen from './src/screens/AnimauxScreen';
  type EcranActif =
  | 'accueil'
  | 'alphabet'
  | 'maths'
  | 'animaux'
  | 'couleurs_formes'
  | 'chansons'
  | 'jeux'
  | 'histoires'
  | 'langues'
  | 'sciences'
  | 'histoire_geo'
  | 'dictee'
  | 'civisme'
  | 'coloriage' | 'tv'
  | 'parents';

const RECOMMANDATIONS_AGE: Record<TrancheAge, { titre: { fr: string; en: string }; modules: EcranActif[] }> = {
  '3-4': {
    titre: { fr: '🧸 3–4 ans (Découverte) : Sons, Couleurs, Animaux & Chansons', en: '🧸 Ages 3–4 (Discovery): Sounds, Colors, Animals & Songs' },
    modules: ['couleurs_formes', 'animaux', 'chansons', 'alphabet'],
  },
  '5-6': {
    titre: { fr: '🌱 5–6 ans (Éveil) : Alphabet, Chiffres, Syllabes & Ardoise', en: '🌱 Ages 5–6 (Awakening): Alphabet, Numbers, Syllables & Slate' },
    modules: ['alphabet', 'maths', 'langues', 'jeux'],
  },
  '7-8': {
    titre: { fr: '📚 7–8 ans (Apprentissage) : Lecture, Calculs, Anglais & Contes', en: '📚 Ages 7–8 (Learning): Reading, Math, English & Tales' },
    modules: ['langues', 'maths', 'histoires', 'animaux'],
  },
  '9-10': {
    titre: { fr: '🎓 9–10 ans (Perfectionnement) : Sciences, Problèmes, Grammaire & CI', en: '🎓 Ages 9–10 (Mastery): Science, Problems, Grammar & CI' },
    modules: ['sciences', 'maths', 'langues', 'histoire_geo'],
  },
};

 export default function App() {
  const [estConnecteApp, setEstConnecteApp] = useState(false);
  const [prenomEnfant, setPrenomEnfant] = useState('');
  const [trancheAge, setTrancheAge] = useState<TrancheAge>('5-6');
  const [ecran, setEcran] = useState<EcranActif>('accueil');
  const [langue, setLangue] = useState<Langue>('fr');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [etoilesTotales, setEtoilesTotales] = useState(0);
  const [modalDefiVisible, setModalDefiVisible] = useState(false);
  const [limiteMinutes, setLimiteMinutes] = useState<number | null>(null);
  const [tempsEcouleSec, setTempsEcouleSec] = useState(0);
  const [ecranPauseParental, setEcranPauseParental] = useState(false);
  const [identifiantUser, setIdentifiantUser] = useState('');
   
  const lightCycleAnim = useRef(new Animated.Value(0)).current;
  useKeepAwake();

  useEffect(() => {
    chargerPreferences();
    const boucleLumiere = Animated.loop(
      Animated.sequence([
        Animated.timing(lightCycleAnim, { toValue: 1, duration: 900, useNativeDriver: false }),
        Animated.timing(lightCycleAnim, { toValue: 0, duration: 900, useNativeDriver: false }),
      ])
    );
    boucleLumiere.start();
    return () => boucleLumiere.stop();
  }, []);

  useEffect(() => {
  if (!estConnecteApp || !limiteMinutes || ecranPauseParental) return;
  const chrono = setInterval(() => {
    setTempsEcouleSec((prev) => {
      if (prev + 1 >= limiteMinutes * 60) {
        Speech.stop();
        parlerEnfantIA(
          langue === 'fr'
            ? 'Le temps de jeu est terminé ! Repose tes yeux et appelle Papa ou Maman.'
            : 'Playtime is over! Rest your eyes and call Mom or Dad.', langue);
        setEcranPauseParental(true);
        return 0;
      }
      return prev + 1;
    });
  }, 1000);
  return () => clearInterval(chrono);
}, [estConnecteApp, limiteMinutes, ecranPauseParental, langue]);

  const chargerPreferences = async () => {
    try {
      const valEtoiles = await AsyncStorage.getItem('savoir_ci_etoiles');
      if (valEtoiles) setEtoilesTotales(parseInt(valEtoiles, 10));

      const valLangue = await AsyncStorage.getItem('savoir_ci_langue');
      if (valLangue === 'fr' || valLangue === 'en') setLangue(valLangue);

      const valTheme = await AsyncStorage.getItem('savoir_ci_darkmode');
      if (valTheme === 'true') setIsDarkMode(true);
    } catch (e) {}
  };

  const basculerLangue = async () => {
    const nouvelleLangue: Langue = langue === 'fr' ? 'en' : 'fr';
    setLangue(nouvelleLangue);
    try {
      await AsyncStorage.setItem('savoir_ci_langue', nouvelleLangue);
    } catch (e) {}
  };

  const basculerDarkMode = async () => {
    const nouveauMode = !isDarkMode;
    setIsDarkMode(nouveauMode);
    try {
      await AsyncStorage.setItem('savoir_ci_darkmode', nouveauMode.toString());
    } catch (e) {}
  };

  const ajouterEtoiles = async (points: number) => {
    const nouveauTotal = etoilesTotales + points;
    setEtoilesTotales(nouveauTotal);
    try {
      await AsyncStorage.setItem('savoir_ci_etoiles', nouveauTotal.toString());
      if (identifiantUser) {
        await supabase
          .from('profils_enfants')
          .update({ etoiles: nouveauTotal })
          .eq('identifiant', identifiantUser);
      }
    } catch (e) {}
  };

  const changerAgeRapide = () => {
    const ordre: TrancheAge[] = ['3-4', '5-6', '7-8', '9-10'];
    const suivant = ordre[(ordre.indexOf(trancheAge) + 1) % ordre.length];
    setTrancheAge(suivant);
    arreterVoixIA();
    parlerEnfantIA(
      langue === 'fr' ? `Programme ${suivant} ans activé !` : `Ages ${suivant} program activated!`, langue);
  };

   const VOIX_PAR_MODULE: Partial<Record<EcranActif, CleVoixIA>> = {
  alphabet: 'module_alphabet',

  maths: 'module_maths',
  animaux: 'module_animaux',
  couleurs_formes: 'module_couleurs',
  chansons: 'module_chansons',
  jeux: 'module_jeux',
  histoires: 'module_histoires',
  langues: 'module_langues',
  sciences: 'module_sciences',
  histoire_geo: 'module_histoire_geo',
};

const ouvrirModule = (cible: EcranActif, texteOuCle?: string, messageEn?: string) => {
  arreterVoixIA();
  setEcran(cible);
  const cleVoix = VOIX_PAR_MODULE[cible];
  if (cleVoix) {
    jouerVoixIA(cleVoix, langue, messageEn || texteOuCle || '');
  } else if (texteOuCle) {
    parlerEnfantIA(texteOuCle, langue);
  }
};



    

  if (!estConnecteApp) {
    return (
      <ConnexionScreen
        langue={langue}
        onBasculerLangue={basculerLangue}
        onConnexionReussie={(_parent, enfant, age) => {
          setPrenomEnfant(enfant);
          setTrancheAge(age);
          setEstConnecteApp(true);
        }}
      />
    );
  }

  const bgMain = isDarkMode ? '#121016' : '#F8F5FC';
  const bgCard = isDarkMode ? '#1E1B24' : '#FFFFFF';
  const textMain = isDarkMode ? '#FFFFFF' : '#212529';
  const textSub = isDarkMode ? '#D1C4E9' : '#555555';

  const lumiereA = lightCycleAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#F77F00', '#FFD600', '#009E60'],
  });
  const lumiereB = lightCycleAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#009E60', '#8E24AA', '#F77F00'],
  });

  const estRecommande = (id: EcranActif) => RECOMMANDATIONS_AGE[trancheAge].modules.includes(id);
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]}>
      <StatusBar barStyle="light-content" />

      {/* EN-TÊTE VIOLET ROYAL */}
      <View style={styles.header}>
        {ecran !== 'accueil' ? (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              Speech.stop();
              setEcran('accueil');
            }}
          >
            <Feather name="arrow-left" size={18} color="#6A1B9A" />
            <Text style={styles.backBtnText}>
              {langue === 'fr' ? 'Accueil' : 'Home'}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>SavoirCI 🇨🇮</Text>
            <Text style={styles.headerSubtitle}>
              {`Akwaba ${prenomEnfant} • Dro & Mahika`}
            </Text>
          </View>
        )}

        <View style={styles.headerActions}>
          {/* BOUTON DE CHANGEMENT D'ÂGE RAPIDE */}
          <TouchableOpacity style={styles.agePillBtn} onPress={changerAgeRapide}>
            <Text style={styles.agePillText}>🎂 {trancheAge}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.langBtn} onPress={basculerLangue}>
            <Text style={styles.langBtnText}>
              {langue === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
            </Text>
          </TouchableOpacity>

          <View style={styles.starBadge}>
            <Text style={styles.starBadgeText}>⭐ {etoilesTotales}</Text>
          </View>

          <TouchableOpacity
            style={styles.parentBtn}
            onPress={() => setEcran(ecran === 'parents' ? 'accueil' : 'parents')}
          >
            <Feather name="settings" size={15} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.parentBtn, { backgroundColor: '#C62828' }]}
            onPress={() => {
              Speech.stop();
              setEstConnecteApp(false);
            }}
          >
            <Feather name="log-out" size={14} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ÉCRAN D'ACCUEIL : LES 8 GRANDS MODULES AVEC JEUX DE LUMIÈRE */}
      {ecran === 'accueil' && (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <GuideJeu3D langue={langue} typeJeu="quiz" />

          <LeconDuJourCard langue={langue} />

          {/* BANDEAU PROGRAMME ADAPTÉ À L'ÂGE */}
          <TouchableOpacity style={styles.ageBanner} onPress={changerAgeRapide}>
            <Text style={styles.ageBannerTitle}>{RECOMMANDATIONS_AGE[trancheAge].titre[langue]}</Text>
            <Text style={styles.ageBannerSub}>
              {langue === 'fr'
                ? 'Touche ici pour changer la tranche d’âge (3–4, 5–6, 7–8, 9–10 ans)'
                : 'Tap here to switch age group (3–4, 5–6, 7–8, 9–10 yrs)'}
            </Text>
          </TouchableOpacity>

          <Text style={[styles.domainHeader, { color: textMain }]}>
            {langue === 'fr'
              ? '✨ Les 8 Grands Modules avec Dro & Mahika :'
              : '✨ The 8 Main Modules with Dro & Mahika:'}
          </Text>

          <View style={styles.domainsGrid}>
            {/* MODULE 1 : ALPHABET (Dro) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                {estRecommande('alphabet') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'alphabet',
                    langue === 'fr'
                      ? 'Bienvenue dans le module Alphabet avec Dro ! Découvre les lettres, les sons et la vraie ardoise !'
                      : 'Welcome to the Alphabet module with Dro! Discover letters, sounds, and the real slate!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#F3E5F5' }]}>
                  <Text style={styles.domainEmoji}>🔤</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '1. Alphabet' : '1. Alphabet'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Lettres, sons & Ardoise' : 'Letters, sounds & Slate'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 2 : MATHÉMATIQUES (Dro) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
                {estRecommande('maths') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'maths',
                    langue === 'fr'
                      ? 'Bienvenue en Mathématiques avec Dro ! Chiffres, calculs et exercices de 30 secondes !'
                      : 'Welcome to Mathematics with Dro! Numbers, calculations and 30-second exercises!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#EDE7F6' }]}>
                  <Text style={styles.domainEmoji}>➗</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '2. Mathématiques' : '2. Mathematics'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Chiffres, calculs & logique' : 'Numbers, math & logic'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 3 : LES 30 ANIMAUX (Dro) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
                {estRecommande('animaux') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'animaux',
                    langue === 'fr'
                      ? 'Découvrons les 30 animaux, leurs habitats et leurs cris avec Dro !'
                      : 'Let us discover 30 animals, their habitats and sounds with Dro!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FFF3E0' }]}>
                  <Text style={styles.domainEmoji}>🦁</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '3. Les Animaux' : '3. Animals'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? '30 noms, habitats & cris' : '30 names, habitats & sounds'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 4 : COULEURS ET FORMES (Mahika) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
                {estRecommande('couleurs_formes') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'couleurs_formes',
                    langue === 'fr'
                      ? 'Découvrons les couleurs et les formes géométriques avec Mahika !'
                      : 'Let us discover colors and shapes with Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#E8F5E9' }]}>
                  <Text style={styles.domainEmoji}>🎨</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '4. Couleurs & Formes' : '4. Colors & Shapes'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Reconnaissance & Association' : 'Recognition & Matching'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
            {/* MODULE 5 : CHANSONS (Dro & Mahika) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                {estRecommande('chansons') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'chansons',
                    langue === 'fr'
                      ? 'Chantons les comptines en musique avec Dro et Mahika !'
                      : 'Let us sing songs with music alongside Dro and Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FCE4EC' }]}>
                  <Text style={styles.domainEmoji}>🎶</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '5. Chansons' : '5. Songs'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Comptines FR & Anglais' : 'FR & English Rhymes'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 6 : JEUX ÉDUCATIFS (Mahika) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
                {estRecommande('jeux') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'jeux',
                    langue === 'fr'
                      ? 'Amusons-nous avec les jeux de mémoire et les puzzles avec Mahika !'
                      : 'Let us have fun with memory games and puzzles with Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FFFDE7' }]}>
                  <Text style={styles.domainEmoji}>🧩</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '6. Jeux Éducatifs' : '6. Educational Games'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Mémoire, puzzles & logique' : 'Memory, puzzles & logic'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 7 : HISTOIRES & CONTES AFRICAINS (Mahika) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                {estRecommande('histoires') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'histoires',
                    langue === 'fr'
                      ? 'Écoutons les beaux contes africains illustrés racontés par Mahika !'
                      : 'Let us listen to illustrated African tales told by Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FFF8E1' }]}>
                  <Text style={styles.domainEmoji}>📖</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '7. Histoires' : '7. Stories'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Contes africains illustrés' : 'Illustrated African tales'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* MODULE 8 : FRANÇAIS ET ANGLAIS (Mahika) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
                {estRecommande('langues') && <Text style={styles.recTag}>⭐ Conseillé</Text>}
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirModule(
                    'langues',
                    langue === 'fr'
                      ? 'Apprenons le Français et l’Anglais ensemble avec Mahika !'
                      : 'Let us learn French and English together with Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#E3F2FD' }]}>
                  <Text style={styles.domainEmoji}>🗣️</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? '8. Français & Anglais' : '8. French & English'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Syllabes, vocabulaire, grammaire' : 'Syllables, words & grammar'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

        {/* BARRE BONUS : SCIENCES & HISTOIRE-GÉO CI (POUR LES 7-10 ANS & CURIEUX) */}
          <View style={styles.bonusRow}>
            <TouchableOpacity
              style={styles.bonusChip}
              onPress={() =>
                ouvrirModule(
                  'sciences',
                  'module_sciences',
                  'Let us enter Science class with Dro!'
                )
              }
            >
              <Text style={styles.bonusChipText}>
                🔬 {langue === 'fr' ? 'Sciences & Bio (30s)' : 'Science & Bio (30s)'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bonusChip, { backgroundColor: '#009E60' }]}
              onPress={() =>
                ouvrirModule(
                  'histoire_geo',
                  'module_histoire_geo',
                  'Let us discover Côte d’Ivoire History and Geography!'
                )
              }
            >
              <Text style={styles.bonusChipText}>
                🇨🇮 {langue === 'fr' ? 'Histoire & Géo CI' : 'CI History & Geo'}
              </Text>
            </TouchableOpacity>
          </View>
        
          <TouchableOpacity
            style={{ backgroundColor: '#D81B60', borderRadius: 14, padding: 13, marginTop: 8, alignItems: 'center' }}
            onPress={() => {
              arreterVoixIA();
              setEcran('tv');
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 }}>
              {langue === 'fr' ? '📺 SavoirCI TV : 8 Dessins Animés Éducatifs' : '📺 SavoirCI TV: 8 Educational Cartoons'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}
     <TouchableOpacity
     style={{
    backgroundColor: '#6A1B9A',
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  }}
  onPress={() => ouvrirModule('dictee', 'module_alphabet', 'Welcome to AI Voice Spelling!')}
>
  <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 13.5 }}>
    {langue === 'fr' ? '📝 Dictée Vocale IA (20 Mots)' : '📝 AI Voice Spelling (20 Words)'}
  </Text>
  </TouchableOpacity>
   <TouchableOpacity
  style={{
    backgroundColor: '#009E60',
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  }}
  onPress={() => {
    arreterVoixIA();
    setEcran('civisme');
  }}
>
  <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 13.5 }}>
    {langue === 'fr' ? '🇨🇮 Éducation Civique & Politesse' : '🇨🇮 Civic Education & Manners'}
  </Text>
</TouchableOpacity>
<TouchableOpacity
  style={{
    backgroundColor: '#F77F00',
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  }}
  onPress={() => {
    arreterVoixIA();
    setEcran('coloriage');
  }}
>
  <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 13.5 }}>
    {langue === 'fr' ? '🎨 Cahier de Coloriage Géant (12 Modèles)' : '🎨 Giant Coloring Book (12 Models)'}
  </Text>
</TouchableOpacity>



      {/* AFFICHAGE DES 8 MODULES */}
      <View style={{ flex: ecran === 'accueil' ? 0 : 1 }}>
        {ecran === 'alphabet' && (
          <LireEcrireScreen
            langue={langue}
            onGagnerEtoiles={ajouterEtoiles}
            atelierInitial="alphabet"
          />
        )}
        {ecran === 'animaux' && (
          <AnimauxScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}

        {ecran === 'couleurs_formes' && (
          <CouleursFormesScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}
        {ecran === 'chansons' && (
          <ChansonsScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}
        {ecran === 'jeux' && (
          <JeuxEducatifsScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}
        {(ecran === 'histoires' || ecran === 'langues') && (
          <HistoiresLanguesScreen
            langue={langue}
            trancheAge={trancheAge}
            ongletInitial={ecran === 'langues' ? 'langues' : 'histoires'}
            onGagnerEtoiles={ajouterEtoiles}
          />
        )}
        {ecran === 'maths' && (
       <MathsScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
     )}
      {(ecran === 'sciences' || ecran === 'histoire_geo') && (
       <ClasseCIScreen
         langue={langue}
         domaineActif={ecran}
         onGagnerEtoiles={ajouterEtoiles}
       />
     )}
        {ecran === 'dictee' && (
         <DicteeScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
     )}
        {ecran === 'civisme' && (
        <CivismeScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
     )}
         {ecran === 'tv' && (
          <SavoirTVScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}
        {ecran === 'coloriage' && (
         <ColoriageScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
     )}

        {ecran === 'parents' && (
          <MenuScreen
            langue={langue}
            etoilesTotales={etoilesTotales}
            isDarkMode={isDarkMode}
            onToggleDarkMode={basculerDarkMode}
            limiteMinutes={limiteMinutes}
            onChangerLimiteMinutes={(min) => {
              setLimiteMinutes(min);
              setTempsEcouleSec(0);
            }}
            onChangerOnglet={() => setEcran('accueil')}
          />
        )}

      </View>
          
      <DefiEtTropheesModal
     visible={modalDefiVisible}
     onFermer={() => setModalDefiVisible(false)}
     langue={langue}
     etoilesTotales={etoilesTotales}
     onGagnerEtoiles={ajouterEtoiles}
   />

      {/* PIED DE PAGE OFFICIEL SAVOIRCI */}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>
          {langue === 'fr'
            ? 'Produit par SavoirCI 🇨🇮 • Version 2.0.0 • Tous droits réservés © 2026'
            : 'Produced by SavoirCI 🇨🇮 • Version 2.0.0 • All rights reserved © 2026'}
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: '#6A1B9A',
    paddingTop: 44,
    paddingBottom: 14,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold' },
  headerSubtitle: { color: '#E1BEE7', fontSize: 10.5, marginTop: 2 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 4,
  },
  backBtnText: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 12 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  agePillBtn: {
    backgroundColor: '#F77F00',
paddingHorizontal: 7,
paddingVertical: 5,
borderRadius: 12,
},
agePillText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 10.5 },
langBtn: {
backgroundColor: '#8E24AA',
paddingHorizontal: 7,
paddingVertical: 5,
borderRadius: 12,
borderWidth: 1,
borderColor: '#E1BEE7',
},
langBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 10.5 },
starBadge: { backgroundColor: '#FFFFFF', paddingHorizontal: 7, paddingVertical: 5, borderRadius: 12 },
starBadgeText: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 10.5 },
parentBtn: {
width: 29,
height: 29,
borderRadius: 15,
backgroundColor: '#8E24AA',
justifyContent: 'center',
alignItems: 'center',
borderWidth: 1,
borderColor: '#E1BEE7',
},
scrollContent: { padding: 14, paddingBottom: 40 },
ageBanner: {
backgroundColor: '#FFF8E1',
borderRadius: 14,
padding: 10,
marginTop: 6,
borderWidth: 1.5,
borderColor: '#FFD54F',
},
ageBannerTitle: { fontSize: 12, fontWeight: 'bold', color: '#4E342E' },
ageBannerSub: { fontSize: 10.5, color: '#E65100', marginTop: 2, fontWeight: '600' },
domainHeader: { fontSize: 14.5, fontWeight: 'bold', marginTop: 12, marginBottom: 10, paddingHorizontal: 2 },
domainsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 11 },
glowWrapper: {
width: '48%',
borderRadius: 20,
borderWidth: 3,
paddingTop: 4,
backgroundColor: 'rgba(255, 214, 0, 0.08)',
elevation: 4,
},
cardLightsRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
paddingHorizontal: 10,
marginBottom: 4,
},
miniBulb: { width: 7, height: 7, borderRadius: 4 },
recTag: { fontSize: 9.5, fontWeight: 'bold', color: '#E65100' },
domainCard: { borderRadius: 17, padding: 10, alignItems: 'center' },
domainIconBox: {
width: 50,
height: 50,
borderRadius: 25,
justifyContent: 'center',
alignItems: 'center',
marginBottom: 6,
},
domainEmoji: { fontSize: 25 },
domainTitle: { fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
domainSub: { fontSize: 10.5, textAlign: 'center', marginTop: 2, lineHeight: 14 },
bonusRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
bonusChip: {
flex: 1,
backgroundColor: '#6A1B9A',
paddingVertical: 11,
borderRadius: 14,
alignItems: 'center',
},
bonusChipText: { color: '#FFFFFF', fontSize: 11.5, fontWeight: 'bold' },
footerBar: {
backgroundColor: '#6A1B9A',
paddingVertical: 7,
paddingHorizontal: 12,
alignItems: 'center',
borderTopWidth: 1,
borderTopColor: '#8E24AA',
},
footerText: {
color: '#FFFFFF',
fontSize: 10.5,
fontWeight: 'bold',
textAlign: 'center',
},

});