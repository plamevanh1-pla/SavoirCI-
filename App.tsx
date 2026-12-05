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
import ConnexionScreen from './src/screens/ConnexionScreen';
import LireEcrireScreen from './src/screens/LireEcrireScreen';
import MenuScreen from './src/screens/MenuScreen';

type EcranActif =
  | 'accueil'
  | 'lire'
  | 'animaux'
  | 'chansons'
  | 'histoire_geo'
  | 'sciences'
  | 'maths'
  | 'parents';

export default function App() {
  const [estConnecteApp, setEstConnecteApp] = useState(false);
  const [prenomEnfant, setPrenomEnfant] = useState('');
  const [ecran, setEcran] = useState<EcranActif>('accueil');
  const [langue, setLangue] = useState<Langue>('fr');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [etoilesTotales, setEtoilesTotales] = useState(0);

  // Animation des jeux de lumière qui circulent autour des domaines
  const lightCycleAnim = useRef(new Animated.Value(0)).current;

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
    } catch (e) {}
  };

  const ouvrirDomaine = async (cible: EcranActif, messageVocal: string) => {
    // Vérifie qu'Internet est toujours actif avant d'ouvrir le domaine
    try {
      const etat = await Network.getNetworkStateAsync();
      if (!etat.isConnected || etat.isInternetReachable === false) {
        setEstConnecteApp(false);
        return;
      }
    } catch (e) {}

    Speech.stop();
    setEcran(cible);
    Speech.speak(messageVocal, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: 1.38,
      rate: 0.96,
    });
  };

  // Si l'utilisateur n'est pas encore connecté ou si Internet est coupé -> Écran de Connexion obligatoire
  if (!estConnecteApp) {
    return (
      <ConnexionScreen
        langue={langue}
        onBasculerLangue={basculerLangue}
        onConnexionReussie={(_parent, enfant) => {
          setPrenomEnfant(enfant);
          setEstConnecteApp(true);
        }}
      />
    );
  }

  const bgMain = isDarkMode ? '#121016' : '#F8F5FC';
  const bgCard = isDarkMode ? '#1E1B24' : '#FFFFFF';
  const textMain = isDarkMode ? '#FFFFFF' : '#212529';
  const textSub = isDarkMode ? '#D1C4E9' : '#555555';

  // Deux jeux de couleurs lumineuses alternées autour des cartes
  const lumiereA = lightCycleAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#F77F00', '#FFD600', '#009E60'],
  });
  const lumiereB = lightCycleAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#009E60', '#8E24AA', '#F77F00'],
  });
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
              {langue === 'fr'
                ? `Akwaba ${prenomEnfant} • Dro & Mahika`
                : `Akwaba ${prenomEnfant} • Dro & Mahika`}
            </Text>
          </View>
        )}

        <View style={styles.headerActions}>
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
            <Feather name="settings" size={16} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.parentBtn, { backgroundColor: '#C62828' }]}
            onPress={() => {
              Speech.stop();
              setEstConnecteApp(false);
            }}
          >
            <Feather name="log-out" size={15} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ÉCRAN D'ACCUEIL : LES DOMAINES AVEC JEUX DE LUMIÈRE QUI CIRCULENT AUTOUR */}
      {ecran === 'accueil' && (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <GuideJeu3D langue={langue} typeJeu="quiz" />

          <LeconDuJourCard langue={langue} />

          <Text style={[styles.domainHeader, { color: textMain }]}>
            {langue === 'fr'
              ? '✨ Choisis un domaine avec Dro & Mahika :'
              : '✨ Choose a subject with Dro & Mahika:'}
          </Text>

          <View style={styles.domainsGrid}>
            {/* 1. LIRE, COMPTER & VRAIE ARDOISE */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'lire',
                    langue === 'fr'
                      ? 'Bienvenue dans l’atelier Lire A à Z, Compter jusqu’à 100 et la Vraie Ardoise !'
                      : 'Welcome to Read A to Z, Count to 100 and the Real Slate!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#F3E5F5' }]}>
                  <Text style={styles.domainEmoji}>✍️</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Lire & Écrire' : 'Read & Write'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'A–Z, 1–100 & Vraie Ardoise' : 'A–Z, 1–100 & Real Slate'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* 2. CHANSONS & COMPTINES AVEC DRO & MAHIKA */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'chansons',
                    langue === 'fr'
                      ? 'Chantons ensemble les comptines avec Dro et Mahika !'
                      : 'Let us sing songs together with Dro and Mahika!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FCE4EC' }]}>
                  <Text style={styles.domainEmoji}>🎶</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Chansons' : 'Songs'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Chanter avec Dro & Mahika' : 'Sing with Dro & Mahika'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* 3. ANIMAUX & IMAGES */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'animaux',
                    langue === 'fr'
                      ? 'Découvrons les animaux et leurs images !'
                      : 'Let us discover animals and their pictures!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#FFF3E0' }]}>
                  <Text style={styles.domainEmoji}>🦁</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Animaux & Nature' : 'Animals & Nature'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Images, Noms & Jeux' : 'Pictures, Names & Games'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* 4. HISTOIRE & GÉOGRAPHIE CI (+ EXERCICES 30s) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#FFFFFF' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'histoire_geo',
                    langue === 'fr'
                      ? 'Entrons en classe pour l’Histoire, la Géographie et les exercices de 30 secondes !'
                      : 'Let us enter class for History, Geography and 30-second exercises!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#E8F5E9' }]}>
                  <Text style={styles.domainEmoji}>🗺️</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Histoire & Géo CI' : 'CI History & Geo'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Leçons & Exercices 30s' : 'Lessons & 30s Exercises'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

                         {/* 5. SCIENCES & BIOLOGIE (+ EXERCICES 30s) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereA }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#009E60' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'sciences',
                    langue === 'fr'
                      ? 'Découvrons la Biologie, les Sciences Physiques et les exercices de 30 secondes !'
                      : 'Let us discover Biology, Physical Science and 30-second exercises!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#E3F2FD' }]}>
                  <Text style={styles.domainEmoji}>🔬</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Sciences & Bio' : 'Science & Bio'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Leçons & Exercices 30s' : 'Lessons & 30s Exercises'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* 6. MATHÉMATIQUES (+ EXERCICES 30s) */}
            <Animated.View style={[styles.glowWrapper, { borderColor: lumiereB }]}>
              <View style={styles.cardLightsRow}>
                <View style={[styles.miniBulb, { backgroundColor: '#8E24AA' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#F77F00' }]} />
                <View style={[styles.miniBulb, { backgroundColor: '#FFD600' }]} />
              </View>
              <TouchableOpacity
                style={[styles.domainCard, { backgroundColor: bgCard }]}
                onPress={() =>
                  ouvrirDomaine(
                    'maths',
                    langue === 'fr'
                      ? 'Amusons-nous avec les Mathématiques et les exercices de 30 secondes !'
                      : 'Let us have fun with Mathematics and 30-second exercises!'
                  )
                }
              >
                <View style={[styles.domainIconBox, { backgroundColor: '#EDE7F6' }]}>
                  <Text style={styles.domainEmoji}>➗</Text>
                </View>
                <Text style={[styles.domainTitle, { color: textMain }]}>
                  {langue === 'fr' ? 'Mathématiques' : 'Mathematics'}
                </Text>
                <Text style={[styles.domainSub, { color: textSub }]}>
                  {langue === 'fr' ? 'Calculs & Exercices 30s' : 'Calculations & 30s Exercises'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </ScrollView>
      )}

      {/* ÉCRANS DES DOMAINES */}
      <View style={{ flex: ecran === 'accueil' ? 0 : 1 }}>
        {(ecran === 'lire' || ecran === 'animaux') && (
          <LireEcrireScreen
            langue={langue}
            onGagnerEtoiles={ajouterEtoiles}
            atelierInitial={ecran === 'animaux' ? 'animaux' : 'alphabet'}
          />
        )}
        {ecran === 'chansons' && (
          <ChansonsScreen langue={langue} onGagnerEtoiles={ajouterEtoiles} />
        )}
        {(ecran === 'histoire_geo' || ecran === 'sciences' || ecran === 'maths') && (
          <ClasseCIScreen
            langue={langue}
            domaineActif={ecran}
            onGagnerEtoiles={ajouterEtoiles}
          />
        )}
        {ecran === 'parents' && (
          <MenuScreen
            langue={langue}
            etoilesTotales={etoilesTotales}
            isDarkMode={isDarkMode}
            onToggleDarkMode={basculerDarkMode}
            onChangerOnglet={() => setEcran('accueil')}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: '#6A1B9A',
    paddingTop: 44,
    paddingBottom: 16,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  headerSubtitle: { color: '#E1BEE7', fontSize: 11, marginTop: 2 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    gap: 6,
  },
  backBtnText: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 13 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  langBtn: {
    backgroundColor: '#8E24AA',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  langBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 11 },
  starBadge: { backgroundColor: '#FFFFFF', paddingHorizontal: 8, paddingVertical: 6, borderRadius: 14 },
  starBadgeText: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 11 },
  parentBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8E24AA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  scrollContent: { padding: 14, paddingBottom: 40 },
  domainHeader: { fontSize: 15, fontWeight: 'bold', marginTop: 14, marginBottom: 12, paddingHorizontal: 4 },
  domainsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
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
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  miniBulb: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  domainCard: {
    borderRadius: 17,
    padding: 12,
    alignItems: 'center',
  },
  domainIconBox: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  domainEmoji: { fontSize: 27 },
  domainTitle: { fontSize: 14, fontWeight: 'bold', textAlign: 'center' },
  domainSub: { fontSize: 11, textAlign: 'center', marginTop: 3, lineHeight: 15 },
});
