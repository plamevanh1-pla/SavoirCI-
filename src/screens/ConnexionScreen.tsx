  import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Network from 'expo-network';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Langue } from '../data/savoirData';

export type TrancheAge = '3-4' | '5-6' | '7-8' | '9-10';

interface Props {
  langue: Langue;
  onBasculerLangue: () => void;
  onConnexionReussie: (nomFamille: string, prenomEnfant: string, age: TrancheAge) => void;
}

interface CompteSauvegarde {
  nomParent: string;
  prenomEnfant: string;
  trancheAge: TrancheAge;
  identifiant: string;
  motDePasse: string;
}

const NIVEAUX_AGE: { id: TrancheAge; label: string; niveau: { fr: string; en: string }; emoji: string }[] = [
  { id: '3-4', label: '3–4 ans', niveau: { fr: 'Découverte', en: 'Discovery' }, emoji: '🧸' },
  { id: '5-6', label: '5–6 ans', niveau: { fr: 'Éveil', en: 'Awakening' }, emoji: '🌱' },
  { id: '7-8', label: '7–8 ans', niveau: { fr: 'Apprentissage', en: 'Learning' }, emoji: '📚' },
  { id: '9-10', label: '9–10 ans', niveau: { fr: 'Perfectionnement', en: 'Mastery' }, emoji: '🎓' },
];

export default function ConnexionScreen({
  langue,
  onBasculerLangue,
  onConnexionReussie,
}: Props) {
  const [estConnecte, setEstConnecte] = useState<boolean | null>(null);
  const [verificationEnCours, setVerificationEnCours] = useState(true);
  const [modeAuth, setModeAuth] = useState<'inscription' | 'connexion'>('inscription');
  const [compteExistant, setCompteExistant] = useState<CompteSauvegarde | null>(null);
  const [biometrieDisponible, setBiometrieDisponible] = useState(false);

  const [nomParent, setNomParent] = useState('');
  const [prenomEnfant, setPrenomEnfant] = useState('');
  const [trancheAge, setTrancheAge] = useState<TrancheAge>('5-6');
  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreurForm, setErreurForm] = useState('');

  const lumiereAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    initialiserEcran();
    const boucleLumiere = Animated.loop(
      Animated.sequence([
        Animated.timing(lumiereAnim, { toValue: 1, duration: 700, useNativeDriver: false }),
        Animated.timing(lumiereAnim, { toValue: 0, duration: 700, useNativeDriver: false }),
      ])
    );
    boucleLumiere.start();
    return () => boucleLumiere.stop();
  }, []);

  const initialiserEcran = async () => {
    await verifierInternet();
    try {
      const saved = await AsyncStorage.getItem('savoir_ci_compte_famille');
      if (saved) {
        const parsed: CompteSauvegarde = JSON.parse(saved);
        setCompteExistant(parsed);
        setIdentifiant(parsed.identifiant);
        if (parsed.trancheAge) setTrancheAge(parsed.trancheAge);
        setModeAuth('connexion');
      }
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      setBiometrieDisponible(hasHardware && isEnrolled);
    } catch (e) {}
  };

  const verifierInternet = async () => {
    setVerificationEnCours(true);
    try {
      const etat = await Network.getNetworkStateAsync();
      const online = Boolean(etat.isConnected && etat.isInternetReachable !== false);
      setEstConnecte(online);
      return online;
    } catch (e) {
      setEstConnecte(false);
      return false;
    } finally {
      setVerificationEnCours(false);
    }
  };

  const ouvrirSession = (parent: string, enfant: string, age: TrancheAge) => {
    Speech.stop();
    Speech.speak(
      langue === 'fr'
        ? `Akwaba ${enfant} ! Ton espace ${age} ans est prêt avec Dro et Mahika !`
        : `Akwaba ${enfant}! Your ${age} years space is ready with Dro and Mahika!`,
      { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.38, rate: 0.95 }
    );
    onConnexionReussie(parent, enfant, age);
  };

  const connecterAvecBiometrie = async () => {
    setErreurForm('');
    const online = await verifierInternet();
    if (!online) return;

    if (!compteExistant) {
      setErreurForm(
        langue === 'fr'
          ? 'Crée d’abord ton compte une première fois pour activer l’empreinte !'
          : 'Create your account once first to enable fingerprint sign-in!'
      );
      return;
    }

    const resultat = await LocalAuthentication.authenticateAsync({
      promptMessage:
        langue === 'fr'
          ? 'Déverrouille SavoirCI avec ton empreinte ou ton visage'
          : 'Unlock SavoirCI with fingerprint or face',
      cancelLabel: langue === 'fr' ? 'Annuler' : 'Cancel',
    });

    if (resultat.success) {
      ouvrirSession(
        compteExistant.nomParent,
        compteExistant.prenomEnfant,
        compteExistant.trancheAge || trancheAge
      );
    } else {
      setErreurForm(
        langue === 'fr'
          ? 'Authentification biométrique annulée ou non reconnue.'
          : 'Biometric authentication cancelled or not recognized.'
      );
    }
  };

  const validerFormulaire = async () => {
    setErreurForm('');
    const online = await verifierInternet();
    if (!online) return;

    if (modeAuth === 'inscription') {
      if (!prenomEnfant.trim() || !identifiant.trim() || motDePasse.trim().length < 4) {
        setErreurForm(
          langue === 'fr'
            ? 'Remplis le prénom de l’enfant, ton numéro/email et un mot de passe (4 caractères min).'
            : 'Fill in child name, phone/email, and a password (min 4 characters).'
        );
        return;
      }

      const nouveauCompte: CompteSauvegarde = {
        nomParent: nomParent.trim() || 'Parent',
        prenomEnfant: prenomEnfant.trim(),
        trancheAge,
        identifiant: identifiant.trim(),
        motDePasse: motDePasse.trim(),
      };

      await AsyncStorage.setItem('savoir_ci_compte_famille', JSON.stringify(nouveauCompte));
      setCompteExistant(nouveauCompte);
      ouvrirSession(nouveauCompte.nomParent, nouveauCompte.prenomEnfant, nouveauCompte.trancheAge);
    } else {
      if (!compteExistant) {
        setErreurForm(
          langue === 'fr'
            ? 'Aucun compte trouvé. Clique sur « Créer un compte ».'
            : 'No account found. Tap "Create Account".'
        );
        return;
      }

      if (
        identifiant.trim().toLowerCase() !== compteExistant.identifiant.toLowerCase() ||
        motDePasse.trim() !== compteExistant.motDePasse
      ) {
        setErreurForm(
          langue === 'fr'
            ? 'Identifiant ou mot de passe incorrect.'
            : 'Incorrect phone/email or password.'
        );
        return;
      }

      ouvrirSession(
        compteExistant.nomParent,
        compteExistant.prenomEnfant,
        compteExistant.trancheAge || trancheAge
      );
    }
  };

  const couleurBordureLumiere = lumiereAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#F77F00', '#FFD600', '#009E60'],
  });
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Text style={styles.brandBadge}>SavoirCI 🇨🇮</Text>
          <TouchableOpacity style={styles.langBtn} onPress={onBasculerLangue}>
            <Text style={styles.langText}>{langue === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}</Text>
          </TouchableOpacity>
        </View>

        <Animated.View style={[styles.lightFrame, { borderColor: couleurBordureLumiere }]}>
          <View style={styles.bulbsRow}>
            {['#F77F00', '#FFFFFF', '#009E60', '#FFD600', '#F77F00', '#FFFFFF', '#009E60'].map(
              (col, i) => (
                <Animated.View
                  key={i}
                  style={[
                    styles.bulb,
                    { backgroundColor: col, opacity: i % 2 === 0 ? lumiereAnim : 1 },
                  ]}
                />
              )
            )}
          </View>

          <Image
            source={require('../../assets/enfants_3d.jpg')}
            style={styles.heroImage}
            resizeMode="contain"
          />

          <Text style={styles.welcomeTitle}>
            {langue === 'fr' ? 'Akwaba dans SavoirCI !' : 'Akwaba to SavoirCI!'}
          </Text>
          <Text style={styles.welcomeSub}>
            {langue === 'fr'
              ? 'Dro & Mahika t’accompagnent selon ton âge'
              : 'Dro & Mahika guide you according to your age'}
          </Text>
        </Animated.View>

        {verificationEnCours ? (
          <View style={styles.card}>
            <ActivityIndicator size="large" color="#6A1B9A" />
            <Text style={styles.checkingText}>
              {langue === 'fr'
                ? 'Vérification de la connexion Internet...'
                : 'Checking Internet connection...'}
            </Text>
          </View>
        ) : !estConnecte ? (
          <View style={[styles.card, { borderColor: '#C62828', borderWidth: 2 }]}>
            <View style={styles.offlineIcon}>
              <Feather name="wifi-off" size={32} color="#C62828" />
            </View>
            <Text style={styles.offlineTitle}>
              {langue === 'fr' ? 'Connexion Internet requise' : 'Internet Connection Required'}
            </Text>
            <Text style={styles.offlineDesc}>
              {langue === 'fr'
                ? 'Active tes données mobiles ou ton Wi-Fi pour ouvrir SavoirCI avec Dro et Mahika.'
                : 'Please turn on mobile data or Wi-Fi to open SavoirCI with Dro and Mahika.'}
            </Text>
            <TouchableOpacity style={styles.retryBtn} onPress={verifierInternet}>
              <Feather name="refresh-cw" size={16} color="#FFFFFF" />
              <Text style={styles.primaryBtnText}>
                {langue === 'fr' ? 'Réessayer la connexion' : 'Retry Connection'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.card}>
            <View style={styles.onlinePill}>
              <View style={styles.greenDot} />
              <Text style={styles.onlineText}>
                {langue === 'fr' ? 'Connecté à Internet' : 'Connected to Internet'}
              </Text>
            </View>

            <View style={styles.tabSwitchRow}>
              <TouchableOpacity
                style={[styles.tabBtn, modeAuth === 'inscription' && styles.tabBtnActive]}
                onPress={() => {
                  setModeAuth('inscription');
                  setErreurForm('');
                }}
              >
                <Text style={[styles.tabBtnText, modeAuth === 'inscription' && styles.tabBtnTextActive]}>
                  {langue === 'fr' ? '📝 Créer un compte' : '📝 Create Account'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tabBtn, modeAuth === 'connexion' && styles.tabBtnActive]}
                onPress={() => {
                  setModeAuth('connexion');
                  setErreurForm('');
                }}
              >
                <Text style={[styles.tabBtnText, modeAuth === 'connexion' && styles.tabBtnTextActive]}>
                  {langue === 'fr' ? '🔑 Se connecter' : '🔑 Sign In'}
                </Text>
              </TouchableOpacity>
            </View>

            {modeAuth === 'inscription' && (
              <>
                <Text style={styles.label}>
                  {langue === 'fr' ? '🎂 Choisis l’âge de l’enfant *' : '🎂 Select Child’s Age *'}
                </Text>
                <View style={styles.ageGrid}>
                  {NIVEAUX_AGE.map((niv) => {
                    const active = trancheAge === niv.id;
                    return (
                      <TouchableOpacity
                        key={niv.id}
                        style={[styles.ageCard, active && styles.ageCardActive]}
                        onPress={() => setTrancheAge(niv.id)}
                      >
                        <Text style={{ fontSize: 18 }}>{niv.emoji}</Text>
                        <Text style={[styles.ageLabel, active && { color: '#FFFFFF' }]}>
                          {niv.label}
                        </Text>
                        <Text style={[styles.ageSub, active && { color: '#FFE082' }]}>
                          {niv.niveau[langue]}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={styles.label}>
                  {langue === 'fr' ? 'Prénom de l’enfant *' : 'Child’s First Name *'}
                </Text>
                <TextInput
                  style={styles.input}
                  value={prenomEnfant}
                  onChangeText={setPrenomEnfant}
                  placeholder={langue === 'fr' ? 'Ex : Koffi, Aya, Junior...' : 'Ex: Junior, Sarah...'}
                  placeholderTextColor="#999999"
                />

                <Text style={styles.label}>
                  {langue === 'fr' ? 'Nom du Parent (facultatif)' : 'Parent’s Name (optional)'}
                </Text>
                <TextInput
                  style={styles.input}
                  value={nomParent}
                  onChangeText={setNomParent}
                  placeholder={langue === 'fr' ? 'Ex : M. Kouassi / Mme Koné' : 'Ex: Mr. Smith'}
                  placeholderTextColor="#999999"
                />
              </>
            )}

            <Text style={styles.label}>
              {langue === 'fr' ? 'Téléphone ou Email *' : 'Phone or Email *'}
            </Text>
            <TextInput
              style={styles.input}
              value={identifiant}
              onChangeText={setIdentifiant}
              autoCapitalize="none"
              placeholder={langue === 'fr' ? 'Ex : 0707000000 ou famille@email.ci' : 'Ex: 0707000000 or family@email.com'}
              placeholderTextColor="#999999"
            />

            <Text style={styles.label}>
              {langue === 'fr' ? 'Mot de passe (4 caractères min) *' : 'Password (min 4 chars) *'}
            </Text>
            <TextInput
              style={styles.input}
              value={motDePasse}
              onChangeText={setMotDePasse}
              secureTextEntry
              placeholder="••••••"
              placeholderTextColor="#999999"
            />

            {erreurForm ? <Text style={styles.errorText}>{erreurForm}</Text> : null}

            <TouchableOpacity style={styles.primaryBtn} onPress={validerFormulaire}>
              <Feather name={modeAuth === 'inscription' ? 'user-plus' : 'log-in'} size={18} color="#FFFFFF" />
              <Text style={styles.primaryBtnText}>
                {modeAuth === 'inscription'
                  ? langue === 'fr'
                    ? 'Créer mon compte & Commencer'
                    : 'Create Account & Start'
                  : langue === 'fr'
                  ? 'Se connecter à SavoirCI'
                  : 'Sign In to SavoirCI'}
              </Text>
            </TouchableOpacity>

            {biometrieDisponible && (
              <TouchableOpacity style={styles.bioBtn} onPress={connecterAvecBiometrie}>
                <Feather name="shield" size={18} color="#6A1B9A" />
                <Text style={styles.bioBtnText}>
                  {langue === 'fr'
                    ? '👆 Ouvrir avec Empreinte / Visage'
                    : '👆 Unlock with Fingerprint / Face'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#6A1B9A' },
  scrollContent: { padding: 16, paddingTop: 42, paddingBottom: 40 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandBadge: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  langBtn: {
    backgroundColor: '#8E24AA',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  langText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12 },
  lightFrame: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 12,
    alignItems: 'center',
    borderWidth: 4,
    marginBottom: 12,
    elevation: 6,
  },
  bulbsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 4,
  },
  bulb: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#6A1B9A',
  },
  heroImage: { width: 120, height: 120, marginVertical: 2 },
  welcomeTitle: { fontSize: 18, fontWeight: 'bold', color: '#6A1B9A', marginTop: 2 },
welcomeSub: { fontSize: 11.5, color: '#555555', textAlign: 'center', marginTop: 2 },
card: {
backgroundColor: '#FFFFFF',
borderRadius: 22,
padding: 16,
elevation: 4,
},
checkingText: { textAlign: 'center', color: '#6A1B9A', fontWeight: 'bold', marginTop: 12 },
offlineIcon: {
width: 60,
height: 60,
borderRadius: 30,
backgroundColor: '#FFEBEE',
justifyContent: 'center',
alignItems: 'center',
alignSelf: 'center',
marginBottom: 10,
},
offlineTitle: { fontSize: 17, fontWeight: 'bold', color: '#C62828', textAlign: 'center' },
offlineDesc: {
fontSize: 13,
color: '#444444',
textAlign: 'center',
lineHeight: 19,
marginVertical: 10,
},
retryBtn: {
backgroundColor: '#C62828',
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',
paddingVertical: 13,
borderRadius: 14,
gap: 8,
marginTop: 6,
},
onlinePill: {
flexDirection: 'row',
alignItems: 'center',
alignSelf: 'center',
backgroundColor: '#E8F5E9',
paddingHorizontal: 12,
paddingVertical: 4,
borderRadius: 12,
gap: 6,
marginBottom: 10,
},
greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2E7D32' },
onlineText: { fontSize: 11.5, fontWeight: 'bold', color: '#2E7D32' },
tabSwitchRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
tabBtn: {
flex: 1,
backgroundColor: '#F3E5F5',
paddingVertical: 10,
borderRadius: 12,
alignItems: 'center',
borderWidth: 1,
borderColor: '#CE93D8',
},
tabBtnActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
tabBtnText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
tabBtnTextActive: { color: '#FFFFFF' },
ageGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 6 },
ageCard: {
width: '48%',
backgroundColor: '#F8F5FC',
borderRadius: 12,
paddingVertical: 8,
paddingHorizontal: 6,
alignItems: 'center',
borderWidth: 1.5,
borderColor: '#CE93D8',
},
ageCardActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
ageLabel: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A', marginTop: 2 },
ageSub: { fontSize: 10.5, fontWeight: '600', color: '#E65100' },
label: { fontSize: 12, fontWeight: 'bold', color: '#4A148C', marginBottom: 4, marginTop: 8 },
input: {
backgroundColor: '#F8F5FC',
borderRadius: 12,
paddingHorizontal: 14,
height: 44,
borderWidth: 1.5,
borderColor: '#CE93D8',
color: '#212529',
fontSize: 14,
},
errorText: { color: '#C62828', fontSize: 12, fontWeight: 'bold', marginTop: 8, textAlign: 'center' },
primaryBtn: {
backgroundColor: '#6A1B9A',
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',
paddingVertical: 13,
borderRadius: 14,
gap: 8,
marginTop: 14,
},
primaryBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
bioBtn: {
backgroundColor: '#F3E5F5',
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',
paddingVertical: 12,
borderRadius: 14,
borderWidth: 1.5,
borderColor: '#6A1B9A',
gap: 8,
marginTop: 10,
},
bioBtnText: { color: '#6A1B9A', fontSize: 13.5, fontWeight: 'bold' },
});