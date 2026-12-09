    import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../config/supabaseClient';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  etoilesTotales: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  limiteMinutes: number | null;
  onChangerLimiteMinutes: (minutes: number | null) => void;
  onChangerOnglet: (onglet: string) => void;
}

interface ChampionItem {
  prenom_enfant: string;
  tranche_age: string;
  etoiles: number;
}

export default function MenuScreen({
  langue,
  etoilesTotales,
  isDarkMode,
  onToggleDarkMode,
  limiteMinutes,
  onChangerLimiteMinutes,
  onChangerOnglet,
}: Props) {
  const [champions, setChampions] = useState<ChampionItem[]>([]);
  const [chargementTop, setChargementTop] = useState(true);

  useEffect(() => {
    chargerClassementChampions();
  }, [etoilesTotales]);

  const chargerClassementChampions = async () => {
    setChargementTop(true);
    try {
      const { data, error } = await supabase
        .from('profils_enfants')
        .select('prenom_enfant, tranche_age, etoiles')
        .order('etoiles', { ascending: false })
        .limit(10);

      if (!error && data) {
        setChampions(data);
      }
    } catch (e) {
    } finally {
      setChargementTop(false);
    }
  };

  const getNiveauScolaire = () => {
    if (etoilesTotales >= 100) {
      return {
        titre: langue === 'fr' ? '🎓 Grand Savant de Côte d’Ivoire' : '🎓 Grand Scholar of Côte d’Ivoire',
        couleur: '#E65100',
      };
    }
    if (etoilesTotales >= 50) {
      return {
        titre: langue === 'fr' ? '🏅 Champion Junior' : '🏅 Junior Champion',
        couleur: '#2E7D32',
      };
    }
    if (etoilesTotales >= 20) {
      return {
        titre: langue === 'fr' ? '🌟 Élève Brillant' : '🌟 Bright Student',
        couleur: '#1565C0',
      };
    }
    return {
      titre: langue === 'fr' ? '🌱 Petit Explorateur' : '🌱 Little Explorer',
      couleur: '#6A1B9A',
    };
  };

  const niveau = getNiveauScolaire();
  const bgCard = isDarkMode ? '#1E1B24' : '#FFFFFF';
  const textMain = isDarkMode ? '#FFFFFF' : '#212529';
  const textSub = isDarkMode ? '#D1C4E9' : '#555555';

  const feliciterDiplome = () => {
    Speech.stop();
    Speech.speak(
      langue === 'fr'
        ? `Félicitations ! Tu as ${etoilesTotales} étoiles et ton grade est ${niveau.titre} !`
        : `Congratulations! You have ${etoilesTotales} stars and your rank is ${niveau.titre}!`,
      { language: langue === 'fr' ? 'fr-FR' : 'en-US', pitch: 1.4 }
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        style={[styles.diplomaCard, { backgroundColor: bgCard, borderColor: niveau.couleur }]}
        onPress={feliciterDiplome}
      >
        <Text style={styles.diplomaHeader}>
          {langue === 'fr' ? '🇨🇮 DIPLÔME OFFICIEL SAVOIRCI 🇨🇮' : '🇨🇮 OFFICIAL SAVOIRCI DIPLOMA 🇨🇮'}
        </Text>
        <Text style={[styles.diplomaRank, { color: niveau.couleur }]}>{niveau.titre}</Text>
        <Text style={[styles.diplomaStars, { color: textMain }]}>
          ⭐ {etoilesTotales} {langue === 'fr' ? 'Étoiles gagnées' : 'Stars earned'}
        </Text>
        <Text style={[styles.diplomaHint, { color: textSub }]}>
          {langue === 'fr'
            ? 'Touche ton diplôme pour écouter les félicitations !'
            : 'Tap your diploma to hear congratulations!'}
        </Text>
      </TouchableOpacity>

      <View style={[styles.card, { backgroundColor: bgCard }]}>
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: '#6A1B9A' }]}>
            {langue === 'fr'
              ? '🏆 Classement des Champions (Top 10 CI)'
              : '🏆 Champions Leaderboard (Top 10 CI)'}
          </Text>
          <TouchableOpacity style={styles.refreshMiniBtn} onPress={chargerClassementChampions}>
            <Feather name="refresh-cw" size={14} color="#6A1B9A" />
          </TouchableOpacity>
        </View>

        {chargementTop ? (
          <ActivityIndicator color="#6A1B9A" style={{ marginVertical: 14 }} />
        ) : champions.length === 0 ? (
          <Text style={[styles.emptyText, { color: textSub }]}>
            {langue === 'fr'
              ? 'Sois le premier champion à figurer au classement en gagnant des étoiles !'
              : 'Be the first champion on the leaderboard by earning stars!'}
          </Text>
        ) : (
          <View style={{ gap: 8 }}>
            {champions.map((eleve, idx) => {
              const medaille = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`;
              const estPodium = idx < 3;
              return (
                <View
                  key={idx}
                  style={[
                    styles.leaderRow,
                    estPodium && { backgroundColor: '#FFF8E1', borderColor: '#FFD54F' },
                  ]}
                >
                  <Text style={styles.rankMedal}>{medaille}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.championName}>{eleve.prenom_enfant}</Text>
                    <Text style={styles.championAge}>
                      {langue === 'fr' ? `Niveau ${eleve.tranche_age} ans` : `Ages ${eleve.tranche_age}`}
                    </Text>
                  </View>
                  <View style={styles.championStarsBadge}>
                    <Text style={styles.championStarsText}>⭐ {eleve.etoiles}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
      <View style={[styles.card, { backgroundColor: bgCard }]}>
        <Text style={[styles.sectionTitle, { color: '#6A1B9A', marginBottom: 8 }]}>
          {langue === 'fr' ? '📘 Comment utiliser SavoirCI ?' : '📘 How to use SavoirCI?'}
        </Text>
        <View style={{ gap: 8 }}>
          <Text style={[styles.guideStep, { color: textMain }]}>
            {langue === 'fr'
              ? '1️⃣ Choisis l’âge de l’enfant (3–4, 5–6, 7–8 ou 9–10 ans) : le programme s’adapte automatiquement.'
              : '1️⃣ Select the child’s age (3–4, 5–6, 7–8, or 9–10 yrs): activities adapt automatically.'}
          </Text>
          <Text style={[styles.guideStep, { color: textMain }]}>
            {langue === 'fr'
              ? '2️⃣ Touche Dro 👦🏾 ou Mahika 👧🏾 pour écouter les consignes, les lettres, les cris d’animaux et les contes.'
              : '2️⃣ Tap Dro 👦🏾 or Mahika 👧🏾 to listen to instructions, letters, animal sounds, and stories.'}
          </Text>
          <Text style={[styles.guideStep, { color: textMain }]}>
            {langue === 'fr'
              ? '3️⃣ Écris sur la Vraie Ardoise, tourne les 26 pages du Cahier et dessine au Feutre avec ton doigt.'
              : '3️⃣ Write on the Real Slate, turn the 26 Notebook pages, and draw with Markers using your finger.'}
          </Text>
          <Text style={[styles.guideStep, { color: textMain }]}>
            {langue === 'fr'
              ? '4️⃣ Gagne des Étoiles ⭐ à chaque exercice réussi pour monter dans le Classement Top 10 de Côte d’Ivoire !'
              : '4️⃣ Earn Stars ⭐ on every completed exercise to climb the Top 10 Côte d’Ivoire Leaderboard!'}
          </Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: bgCard }]}>
        <Text style={[styles.sectionTitle, { color: '#2E7D32', marginBottom: 8 }]}>
          {langue === 'fr'
            ? '🛡️ Politique de Confidentialité & Sécurité'
            : '🛡️ Privacy Policy & Child Safety'}
        </Text>
        <Text style={[styles.privacyText, { color: textSub }]}>
          {langue === 'fr'
            ? '• Protection des enfants : SavoirCI est conçu pour les enfants de 3 à 10 ans sous la supervision de leurs parents. Aucune publicité tierce ni contenu inapproprié n’est affiché.\n• Données collectées : Seuls le prénom de l’enfant, sa tranche d’âge, l’identifiant du parent et le score d’étoiles sont enregistrés sur nos serveurs sécurisés pour sauvegarder sa progression.\n• Contrôle parental : Les parents peuvent modifier ou supprimer le compte à tout moment sur simple demande. Les données ne sont jamais vendues ni partagées.'
            : '• Child Protection: SavoirCI is designed for children aged 3 to 10 under parental supervision. No third-party ads or inappropriate content are displayed.\n• Data Collected: Only the child’s first name, age group, parent ID, and star score are stored on our secure servers to save progress.\n• Parental Control: Parents can modify or delete the account at any time upon request. Data is never sold or shared.'}
        </Text>

      </View>

      <View style={[styles.card, { backgroundColor: bgCard }]}>
        <Text style={[styles.sectionTitle, { color: '#6A1B9A', marginBottom: 10 }]}>
          {langue === 'fr' ? '⚙️ Paramètres & Espace Parents' : '⚙️ Settings & Parents Space'}
        </Text>
        

        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: textMain }]}>
              {langue === 'fr' ? '🌙 Mode Nuit (Sombre)' : '🌙 Dark Mode'}
            </Text>
            <Text style={[styles.settingDesc, { color: textSub }]}>
              {langue === 'fr'
                ? 'Protège les yeux de l’enfant le soir'
                : 'Protects child’s eyes in the evening'}
            </Text>
          </View>
          <Switch value={isDarkMode} onValueChange={onToggleDarkMode} trackColor={{ true: '#6A1B9A' }} />
        </View>

        <TouchableOpacity style={styles.homeReturnBtn} onPress={() => onChangerOnglet('accueil')}>
          <Feather name="home" size={16} color="#FFFFFF" />
          <Text style={styles.homeReturnText}>
            {langue === 'fr' ? 'Retourner aux 8 Modules' : 'Back to the 8 Modules'}
          <Text style={[styles.settingLabel, { color: textMain, marginTop: 12 }]}>
          {langue === 'fr' ? '⏰ Minuteur Parental (Temps d’écran)' : '⏰ Parental Timer (Screen Time)'}
        </Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          {[
            { label: langue === 'fr' ? 'Illimité' : 'Unlimited', val: null },
            { label: '15 min', val: 15 },
            { label: '30 min', val: 30 },
          ].map((opt) => {
            const actif = limiteMinutes === opt.val;
            return (
              <TouchableOpacity
                key={String(opt.val)}
                style={{
                  flex: 1,
                  paddingVertical: 9,
                  borderRadius: 10,
                  alignItems: 'center',
                  backgroundColor: actif ? '#6A1B9A' : '#F3E5F5',
                  borderWidth: 1,
                  borderColor: '#CE93D8',
                }}
                onPress={() => onChangerLimiteMinutes(opt.val)}
              >
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: actif ? '#FFFFFF' : '#6A1B9A' }}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
    
        </Text>
        </TouchableOpacity>
      </View>
      {/* SIGNATURE OFFICIELLE SAVOIRCI */}
      <View style={styles.signatureBox}>
        <Text style={styles.signatureText}>
          {langue === 'fr'
            ? 'Produit par SavoirCI 🇨🇮 • Version 2.0.0\nTous droits réservés © 2026 • Bouaké, Côte d’Ivoire'
            : 'Produced by SavoirCI 🇨🇮 • Version 2.0.0\nAll rights reserved © 2026 • Bouaké, Côte d’Ivoire'}
        </Text>
      </View>

    </ScrollView>
  );
}
 

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 40, gap: 14 },
  diplomaCard: {
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    borderWidth: 2.5,
    elevation: 3,
  },
  diplomaHeader: { fontSize: 12, fontWeight: 'bold', color: '#E65100', letterSpacing: 0.5 },
  diplomaRank: { fontSize: 18, fontWeight: 'bold', marginVertical: 6, textAlign: 'center' },
  diplomaStars: { fontSize: 15, fontWeight: 'bold' },
  diplomaHint: { fontSize: 11, marginTop: 6, textAlign: 'center' },
  card: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14.5, fontWeight: 'bold' },
  refreshMiniBtn: {
    backgroundColor: '#F3E5F5',
    padding: 8,
    borderRadius: 10,
  },
  emptyText: { fontSize: 12.5, textAlign: 'center', paddingVertical: 10 },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F5FC',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1BEE7',
    gap: 10,
  },
  rankMedal: { fontSize: 18, fontWeight: 'bold', width: 28, textAlign: 'center', color: '#6A1B9A' },
  championName: { fontSize: 14, fontWeight: 'bold', color: '#212529' },
  championAge: { fontSize: 11, color: '#666666' },
  championStarsBadge: {
    backgroundColor: '#6A1B9A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  championStarsText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  guideStep: { fontSize: 12.5, lineHeight: 19 },
  privacyText: { fontSize: 12, lineHeight: 19 },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  settingLabel: { fontSize: 14, fontWeight: 'bold' },
  settingDesc: { fontSize: 11.5, marginTop: 2 },
  homeReturnBtn: {
    backgroundColor: '#6A1B9A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
    marginTop: 14,
  },
  homeReturnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
    signatureBox: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  signatureText: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#6A1B9A',
    textAlign: 'center',
    lineHeight: 17,
  },

});
