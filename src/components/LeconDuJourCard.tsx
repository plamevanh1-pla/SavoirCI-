  import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
}

const MESSAGES_DU_JOUR = [
  {
    fr: '🌟 LEÇON DU JOUR : « Petit à petit, l’oiseau fait son nid. » — Chaque exercice réussi fait grandir ton intelligence !  •  🇬🇧 Knowledge = Le Savoir',
    en: '🌟 LESSON OF THE DAY: “Little by little, the bird builds its nest.” — Every completed exercise grows your mind!  •  🇬🇧 Knowledge = Le Savoir',
  },
  {
    fr: '🇨🇮 SAGESSE IVOIRIENNE : « L’union fait la force. » — Respecte tes parents, tes maîtres et tes camarades de classe !  •  🇬🇧 Unity = L’Union',
    en: '🇨🇮 IVORIAN WISDOM: “Unity is strength.” — Respect your parents, teachers, and classmates!  •  🇬🇧 Unity = L’Union',
  },
  {
    fr: '📚 DÉFI LECTURE : Lis à voix haute 5 lettres de l’alphabet ou 5 mots avec Dro et Mahika aujourd’hui !  •  🇬🇧 Reading = La Lecture',
    en: '📚 READING CHALLENGE: Read 5 letters of the alphabet or 5 words out loud with Dro and Mahika today!  •  🇬🇧 Reading = La Lecture',
  },
  {
    fr: '🧼 SANTÉ & HYGIÈNE : Lave-toi toujours les mains avec de l’eau propre et du savon avant de manger !  •  🇬🇧 Clean = Propre',
    en: '🧼 HEALTH & HYGIENE: Always wash your hands with clean water and soap before eating!  •  🇬🇧 Clean = Propre',
  },
  {
    fr: '🔢 DÉFI CALCUL : Compte jusqu’à 100 avec Mahika et réussis une série d’exercices de Maths en 30 secondes !  •  🇬🇧 Number = Le Nombre',
    en: '🔢 MATH CHALLENGE: Count up to 100 with Mahika and complete a 30-second Math quiz!  •  🇬🇧 Number = Le Nombre',
  },
  {
    fr: '🌱 PROTECTION DE LA NATURE : L’éléphant 🐘 et les arbres 🌳 sont notre richesse. Garde ta cour propre !  •  🇬🇧 Nature = La Nature',
    en: '🌱 PROTECT NATURE: The elephant 🐘 and trees 🌳 are our treasure. Keep your yard clean!  •  🇬🇧 Nature = La Nature',
  },
  {
    fr: '✍️ DÉFI ARDOISE : Trace proprement 3 lettres et dessine un animal sur ta vraie ardoise avec Dro !  •  🇬🇧 Slate = L’Ardoise',
    en: '✍️ SLATE CHALLENGE: Neatly trace 3 letters and draw an animal on your real slate with Dro!  •  🇬🇧 Slate = L’Ardoise',
  },
  {
    fr: '👨‍👩‍👧‍👦 CONSEIL PARENTS : Félicitez chaque effort de votre enfant aujourd’hui pour renforcer sa confiance !  •  🇬🇧 Courage = Le Courage',
    en: '👨‍👩‍👧‍👦 PARENTS TIP: Praise every effort your child makes today to build their confidence!  •  🇬🇧 Courage = Le Courage',
  },
];

export default function LeconDuJourCard({ langue }: Props) {
  const [enLecture, setEnLecture] = useState(false);

  // Sélection automatique selon le jour de l'année + possibilité de passer au message suivant
  const jourInitial = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % MESSAGES_DU_JOUR.length;
  const [indexMsg, setIndexMsg] = useState(jourInitial);

  const scrollX = useRef(new Animated.Value(320)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const messageActuel = MESSAGES_DU_JOUR[indexMsg][langue];

  useEffect(() => {
    // Bordure lumineuse clignotante
    const boucleLumiere = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 650, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 650, useNativeDriver: false }),
      ])
    );
    boucleLumiere.start();

    return () => {
      boucleLumiere.stop();
      Speech.stop();
    };
  }, []);

  useEffect(() => {
    // Bande défilante continue de droite à gauche
    scrollX.setValue(320);
    const defilement = Animated.loop(
      Animated.timing(scrollX, {
        toValue: -680,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    defilement.start();
    return () => defilement.stop();
  }, [indexMsg, langue]);
  const ecouterMessage = () => {
    Speech.stop();
    if (enLecture) {
      setEnLecture(false);
      return;
    }
    setEnLecture(true);
    Speech.speak(messageActuel, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: 1.36,
      rate: 0.94,
      onDone: () => setEnLecture(false),
      onStopped: () => setEnLecture(false),
      onError: () => setEnLecture(false),
    });
  };

  const bordureLumineuse = glowAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#F77F00', '#FFD600', '#009E60'],
  });

  return (
    <Animated.View style={[styles.tickerContainer, { borderColor: bordureLumineuse }]}>
      {/* BADGE FIXE À GAUCHE */}
      <View style={styles.liveBadge}>
        <View style={styles.pulseDot} />
        <Text style={styles.liveText}>{langue === 'fr' ? 'ACTU' : 'NEWS'}</Text>
      </View>

      {/* BANDE DE TEXTE QUI CIRCULE */}
      <View style={styles.marqueeWindow}>
        <Animated.Text
          numberOfLines={1}
          style={[styles.marqueeText, { transform: [{ translateX: scrollX }] }]}
        >
          {messageActuel}
        </Animated.Text>
      </View>

      {/* BOUTONS ÉCOUTER & MESSAGE SUIVANT À DROITE */}
      <View style={styles.controlsRow}>
        <TouchableOpacity
          style={[styles.miniBtn, enLecture && styles.miniBtnActive]}
          onPress={ecouterMessage}
        >
          <Feather
            name={enLecture ? 'square' : 'volume-2'}
            size={13}
            color={enLecture ? '#FFFFFF' : '#6A1B9A'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.miniBtn}
          onPress={() => {
            Speech.stop();
            setEnLecture(false);
            setIndexMsg((prev) => (prev + 1) % MESSAGES_DU_JOUR.length);
          }}
        >
          <Feather name="skip-forward" size={13} color="#6A1B9A" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tickerContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2.5,
    paddingVertical: 7,
    paddingHorizontal: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    gap: 6,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6A1B9A',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFD600',
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: 'bold',
  },
  marqueeWindow: {
    flex: 1,
    overflow: 'hidden',
    height: 22,
    justifyContent: 'center',
  },
  marqueeText: {
    fontSize: 12.5,
    fontWeight: 'bold',
    color: '#212529',
    width: 950,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  miniBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  miniBtnActive: {
    backgroundColor: '#D84315',
    borderColor: '#D84315',
  },
});
