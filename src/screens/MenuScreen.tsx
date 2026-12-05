 import Feather from '@expo/vector-icons/Feather';
import React, { useState } from 'react';
import { ScrollView, Share, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  etoilesTotales: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onChangerOnglet: (ecran: any) => void;
}

const DIPLOMES = [
  {
    id: 'd1',
    seuil: 50,
    icone: '🥉',
    titre: { fr: 'Apprenti Curieux', en: 'Curious Apprentice' },
    desc: { fr: 'Obtenir 50 étoiles avec Dro & Mahika', en: 'Earn 50 stars with Dro & Mahika' },
  },
  {
    id: 'd2',
    seuil: 150,
    icone: '🥈',
    titre: { fr: 'Champion de Côte d’Ivoire', en: 'Champion of Côte d’Ivoire' },
    desc: { fr: 'Obtenir 150 étoiles avec Dro & Mahika', en: 'Earn 150 stars with Dro & Mahika' },
  },
  {
    id: 'd3',
    seuil: 300,
    icone: '🥇',
    titre: { fr: 'Grand Maître du Savoir', en: 'Grand Master of Knowledge' },
    desc: { fr: 'Obtenir 300 étoiles avec Dro & Mahika', en: 'Earn 300 stars with Dro & Mahika' },
  },
  {
    id: 'd4',
    seuil: 500,
    icone: '👑',
    titre: { fr: 'Légende de l’Éducation CI', en: 'Legend of CI Education' },
    desc: { fr: 'Obtenir 500 étoiles avec Dro & Mahika', en: 'Earn 500 stars with Dro & Mahika' },
  },
];

export default function MenuScreen({
  langue,
  etoilesTotales,
  isDarkMode,
  onToggleDarkMode,
  onChangerOnglet,
}: Props) {
  const [sectionOuverte, setSectionOuverte] = useState<'parents' | 'guide' | 'confidentialite' | null>('parents');

  const bgCard = isDarkMode ? '#1E1B24' : '#FFFFFF';
  const textMain = isDarkMode ? '#FFFFFF' : '#212529';
  const textSub = isDarkMode ? '#D1C4E9' : '#555555';
  const borderCol = isDarkMode ? '#382B47' : '#E1BEE7';

  const partagerDiplome = async (titreDiplome: string, icone: string) => {
    try {
      const msg =
        langue === 'fr'
          ? `${icone} Félicitations ! Notre enfant a débloqué le diplôme « ${titreDiplome} » sur l’application éducative ivoirienne SavoirCI avec ⭐ ${etoilesTotales} étoiles ! 🇨🇮`
          : `${icone} Congratulations! Our child unlocked the "${titreDiplome}" diploma on the Ivorian educational app SavoirCI with ⭐ ${etoilesTotales} stars! 🇨🇮`;
      await Share.share({ message: msg });
    } catch (e) {}
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* BLOC 1 : TABLEAU D'HONNEUR & DIPLÔMES DE L'ENFANT */}
      <View style={[styles.card, { backgroundColor: bgCard, borderColor: borderCol }]}>
        <View style={styles.diplomaHeaderRow}>
          <Text style={styles.sectionTitle}>
            {langue === 'fr' ? '🏅 Diplômes & Progrès de l’Enfant' : '🏅 Child Diplomas & Progress'}
          </Text>
          <View style={styles.starsPill}>
            <Text style={styles.starsPillText}>⭐ {etoilesTotales}</Text>
          </View>
        </View>

        <View style={{ gap: 10 }}>
          {DIPLOMES.map((dip) => {
            const debloque = etoilesTotales >= dip.seuil;
            const progression = Math.min(100, Math.round((etoilesTotales / dip.seuil) * 100));

            return (
              <View
                key={dip.id}
                style={[
                  styles.diplomaCard,
                  {
                    backgroundColor: debloque
                      ? isDarkMode
                        ? '#2A1B3D'
                        : '#F3E5F5'
                      : isDarkMode
                      ? '#16141B'
                      : '#F8F5FC',
                    borderColor: debloque ? '#8E24AA' : borderCol,
                  },
                ]}
              >
                <Text style={[styles.diplomaEmoji, !debloque && { opacity: 0.4 }]}>
                  {dip.icone}
                </Text>

                <View style={{ flex: 1 }}>
                  <Text style={[styles.diplomaTitle, { color: debloque ? '#6A1B9A' : textSub }]}>
                    {dip.titre[langue]}
                  </Text>
                  <Text style={[styles.diplomaDesc, { color: textSub }]}>
                    {debloque
                      ? langue === 'fr'
                        ? '✅ Diplôme obtenu !'
                        : '✅ Diploma earned!'
                      : `${dip.desc[langue]} (${progression}%)`}
                  </Text>

                  <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${progression}%` }]} />
                  </View>
                </View>

                {debloque ? (
                  <TouchableOpacity
                    style={styles.shareDiplomaBtn}
                    onPress={() => partagerDiplome(dip.titre[langue], dip.icone)}
                  >
                    <Feather name="share-2" size={15} color="#FFFFFF" />
                  </TouchableOpacity>
                ) : (
                  <Feather name="lock" size={18} color="#9E9E9E" />
                )}
              </View>
            );
          })}
        </View>
      </View>
      {/* BLOC 2 : ESPACE PARENTS, RÉGLAGES & CONFIDENTIALITÉ */}
      <View style={[styles.card, { backgroundColor: bgCard, borderColor: borderCol }]}>
        <Text style={styles.sectionTitle}>
          {langue === 'fr' ? '👨‍👩‍👧‍👦 Espace Parents & Réglages' : '👨‍👩‍👧‍👦 Parents Space & Settings'}
        </Text>

        {/* 1. APPARENCE (MODE CLAIR / SOMBRE) */}
        <View style={[styles.paramRow, { borderBottomColor: borderCol }]}>
          <View style={styles.paramLeft}>
            <View style={styles.iconCircle}>
              <Feather name={isDarkMode ? 'moon' : 'sun'} size={18} color="#6A1B9A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paramTitle, { color: textMain }]}>
                {langue === 'fr' ? 'Apparence de l’écran' : 'Screen Appearance'}
              </Text>
              <Text style={[styles.paramDesc, { color: textSub }]}>
                {isDarkMode
                  ? langue === 'fr'
                    ? 'Mode Sombre & Violet actif'
                    : 'Dark & Purple mode active'
                  : langue === 'fr'
                  ? 'Mode Clair & Violet Royal actif'
                  : 'Light & Royal Purple mode active'}
              </Text>
            </View>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={onToggleDarkMode}
            trackColor={{ false: '#CE93D8', true: '#6A1B9A' }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* 2. CONSEILS PÉDAGOGIQUES POUR LES PARENTS */}
        <TouchableOpacity
          style={[styles.paramRow, { borderBottomColor: borderCol }]}
          onPress={() => setSectionOuverte(sectionOuverte === 'parents' ? null : 'parents')}
        >
          <View style={styles.paramLeft}>
            <View style={styles.iconCircle}>
              <Feather name="heart" size={18} color="#6A1B9A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paramTitle, { color: textMain }]}>
                {langue === 'fr'
                  ? 'Guide des Parents : Enseigner à la maison'
                  : 'Parents Guide: Teaching at home'}
              </Text>
              <Text style={[styles.paramDesc, { color: textSub }]}>
                {langue === 'fr'
                  ? 'Méthode simple 15 minutes par jour (3 à 10 ans)'
                  : 'Simple 15-minute daily routine (Ages 3 to 10)'}
              </Text>
            </View>
          </View>
          <Feather
            name={sectionOuverte === 'parents' ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6A1B9A"
          />
        </TouchableOpacity>

        {sectionOuverte === 'parents' && (
          <View style={styles.accordionBox}>
            <Text style={styles.accordionText}>
              {langue === 'fr'
                ? '• 3 à 5 ans (Éveil) : Asseyez-vous 10 minutes avec votre enfant dans « Lire & Écrire » et « Animaux & Nature ». Laissez-le toucher les images, répéter les sons avec Dro et Zi et tracer les lettres avec son doigt sur l’ardoise.\n\n• 6 à 8 ans (CP – CE2) : Faites-lui compter les mangues jusqu’à 20, pratiquer les additions et découvrir les régions et ethnies de Côte d’Ivoire dans « Histoire & Géo CI ».\n\n• 9 à 10 ans (CM1 – CM2) : Encouragez-le à lire le tableau vert en « Sciences & Bio » puis à relever le défi chronométré de 30 secondes pour gagner ses diplômes !'
                : '• Ages 3 to 5 (Early Learning): Sit 10 minutes with your child in "Read & Write" and "Animals & Nature". Let them tap pictures, repeat sounds with Dro and Zi, and trace letters with their finger.\n\n• Ages 6 to 8 (Grades 1–3): Practice counting mangoes up to 20, simple additions, and learning Côte d’Ivoire regions and peoples in "CI History & Geo".\n\n• Ages 9 to 10 (Grades 4–5): Encourage reading the green board in "Science & Bio" and completing the 30-second timed challenges to earn diplomas!'}
            </Text>
          </View>
        )}

        {/* 3. COMMENT UTILISER L'APPLICATION */}
        <TouchableOpacity
          style={[styles.paramRow, { borderBottomColor: borderCol }]}
          onPress={() => setSectionOuverte(sectionOuverte === 'guide' ? null : 'guide')}
        >
          <View style={styles.paramLeft}>
            <View style={styles.iconCircle}>
              <Feather name="book-open" size={18} color="#6A1B9A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paramTitle, { color: textMain }]}>
                {langue === 'fr'
                  ? 'Comment utiliser cette application'
                  : 'How to use this application'}
              </Text>
              <Text style={[styles.paramDesc, { color: textSub }]}>
                {langue === 'fr'
                  ? 'Fonctionnement des domaines et de la voix'
                  : 'How subjects and voice guides work'}
              </Text>
            </View>
          </View>
          <Feather
            name={sectionOuverte === 'guide' ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6A1B9A"
          />
        </TouchableOpacity>

        {sectionOuverte === 'guide' && (
          <View style={styles.accordionBox}>
            <Text style={styles.accordionText}>
              {langue === 'fr'
                ? '1. Accueil : Choisissez l’un des 6 domaines illustrés avec Dro et Mahika.\n2. Voix des personnages : Touchez Dro ou Mahika à tout moment pour écouter les explications à voix haute.\n3. Ardoise Magique : Tracez directement sur l’écran avec le doigt et appuyez sur « Effacer » pour recommencer.\n4. Retour : Utilisez le bouton « Accueil » en haut à gauche pour revenir aux domaines.\n5. Langue : Appuyez sur FR / EN en haut pour basculer entre le Français et l’Anglais.'
                : '1. Home: Choose one of the 6 illustrated subjects with Dro and Mahika.\n2. Character Voices: Tap Dro or Mahika anytime to hear explanations out loud.\n3. Magic Board: Trace directly on screen with your finger and tap "Clear" to restart.\n4. Back: Use the "Home" button at top left to return to all subjects.\n5. Language: Tap FR / EN at the top to switch between French and English.'}
            </Text>
          </View>
        )}

        {/* 4. POLITIQUE DE CONFIDENTIALITÉ */}
        <TouchableOpacity
          style={[styles.paramRow, { borderBottomWidth: 0 }]}
          onPress={() =>
            setSectionOuverte(sectionOuverte === 'confidentialite' ? null : 'confidentialite')
          }
        >
          <View style={styles.paramLeft}>
            <View style={styles.iconCircle}>
              <Feather name="shield" size={18} color="#6A1B9A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paramTitle, { color: textMain }]}>
                {langue === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
              </Text>
              <Text style={[styles.paramDesc, { color: textSub }]}>
                {langue === 'fr'
                  ? 'Sécurité garantie pour les enfants et les familles'
                  : 'Guaranteed safety for children and families'}
              </Text>
            </View>
          </View>
          <Feather
            name={sectionOuverte === 'confidentialite' ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6A1B9A"
          />
        </TouchableOpacity>

        {sectionOuverte === 'confidentialite' && (
          <View style={styles.accordionBox}>
            <Text style={styles.accordionText}>
              {langue === 'fr'
                ? '• Sécurité des enfants : SavoirCI est un environnement éducatif sûr conçu pour les enfants de 3 à 10 ans et leurs parents. Aucune donnée personnelle sensible n’est collectée ou partagée.\n\n• Sauvegarde locale : Les étoiles gagnées, les diplômes débloqués et la langue choisie sont enregistrés directement sur votre téléphone.'
                : '• Child Safety: SavoirCI is a safe educational environment built for children ages 3 to 10 and their parents. No sensitive personal data is collected or shared.\n\n• Local Storage: Earned stars, unlocked diplomas, and language choices are saved directly on your device.'}
            </Text>
          </View>
        )}
      </View>

      {/* PIED DE PAGE OFFICIEL SAVOIR-CI 2026 */}
      <View style={[styles.footerBrandBox, { backgroundColor: bgCard, borderColor: borderCol }]}>
        <Text style={styles.footerBrandTitle}>Fabriqué par Savoir-CI 🇨🇮</Text>
        <Text style={[styles.footerBrandSub, { color: textSub }]}>
          {langue === 'fr'
            ? 'Version de l’application : 1.0.0'
            : 'Application Version: 1.0.0'}
        </Text>
        <Text style={[styles.footerCopyright, { color: textSub }]}>
          {langue === 'fr'
            ? '© 2026 Savoir-CI. Tous droits réservés.'
            : '© 2026 Savoir-CI. All rights reserved.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 16, paddingBottom: 40 },
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    elevation: 2,
  },
  diplomaHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6A1B9A',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  starsPill: {
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  starsPillText: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 12 },
  diplomaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 12,
  },
  diplomaEmoji: { fontSize: 30 },
  diplomaTitle: { fontSize: 14.5, fontWeight: 'bold' },
diplomaDesc: { fontSize: 11.5, marginTop: 2, marginBottom: 6 },
progressBg: { height: 6, backgroundColor: '#E1BEE7', borderRadius: 3, overflow: 'hidden' },
progressFill: { height: '100%', backgroundColor: '#6A1B9A' },
shareDiplomaBtn: {
width: 34,
height: 34,
borderRadius: 17,
backgroundColor: '#6A1B9A',
justifyContent: 'center',
alignItems: 'center',
},
paramRow: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
paddingVertical: 14,
borderBottomWidth: 1,
gap: 10,
},
paramLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 },
iconCircle: {
width: 38,
height: 38,
borderRadius: 19,
backgroundColor: '#F3E5F5',
justifyContent: 'center',
alignItems: 'center',
},
paramTitle: { fontSize: 14.5, fontWeight: 'bold' },
paramDesc: { fontSize: 11.5, marginTop: 2 },
accordionBox: {
backgroundColor: '#F8F5FC',
padding: 14,
borderRadius: 12,
marginTop: 6,
marginBottom: 8,
borderLeftWidth: 3,
borderLeftColor: '#6A1B9A',
},
accordionText: { fontSize: 13, color: '#333333', lineHeight: 20 },
footerBrandBox: {
alignItems: 'center',
paddingVertical: 18,
marginTop: 4,
borderRadius: 16,
borderWidth: 1,
},
footerBrandTitle: { fontSize: 15, fontWeight: 'bold', color: '#6A1B9A' },
footerBrandSub: { fontSize: 12, marginTop: 4, fontWeight: '600' },
footerCopyright: { fontSize: 11.5, marginTop: 3 },
});