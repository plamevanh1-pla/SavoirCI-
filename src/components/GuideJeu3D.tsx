 import Feather from '@expo/vector-icons/Feather';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  typeJeu: 'quiz' | 'chrono';
}

export default function GuideJeu3D({ langue, typeJeu }: Props) {
  const [enLecture, setEnLecture] = useState(false);
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const boucle = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -6, duration: 1000, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
      ])
    );
    boucle.start();
    return () => {
      boucle.stop();
      Speech.stop();
    };
  }, []);

  useEffect(() => {
    if (enLecture) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, { toValue: 1.05, duration: 280, useNativeDriver: true }),
          Animated.timing(scaleAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      scaleAnim.setValue(1);
    }
  }, [enLecture]);

  const texteExplication =
    typeJeu === 'quiz'
      ? langue === 'fr'
        ? 'Akwaba les amis ! Nous sommes Dro et Mahika. Choisis un domaine avec papa ou maman pour apprendre à lire, compter, écrire et découvrir la Côte d’Ivoire en t’amusant !'
        : 'Akwaba friends! We are Dro and Mahika. Pick a subject with mom or dad to learn reading, counting, writing, and discover Côte d’Ivoire while having fun!'
      : langue === 'fr'
      ? 'Akwaba en classe avec Dro et Mahika ! Voici les exercices de sciences et de culture générale. Tu as 30 secondes pour trouver la bonne réponse !'
      : 'Akwaba to class with Dro and Mahika! Here are the science and general knowledge exercises. You have 30 seconds to find the right answer!';

  const expliquerVocalement = () => {
    Speech.stop();
    if (enLecture) {
      setEnLecture(false);
      return;
    }
    setEnLecture(true);
    Speech.speak(texteExplication, {
      language: langue === 'fr' ? 'fr-FR' : 'en-US',
      pitch: 1.38,
      rate: 0.95,
      onDone: () => setEnLecture(false),
      onStopped: () => setEnLecture(false),
      onError: () => setEnLecture(false),
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.character3DBox,
          { transform: [{ translateY: floatAnim }, { scale: scaleAnim }] },
        ]}
      >
        <Image
          source={require('../../assets/enfants_3d.jpg')}
          style={styles.image3D}
          resizeMode="contain"
        />
      </Animated.View>

      <View style={styles.speechBubble}>
        <Text style={styles.guideTitle}>
          {langue === 'fr' ? '🎬 Dro & Mahika te guident :' : '🎬 Dro & Mahika guide you:'}
        </Text>
        <Text style={styles.guideText}>{texteExplication}</Text>

        <TouchableOpacity
          style={[styles.voiceBtn, enLecture && styles.voiceBtnActive]}
          onPress={expliquerVocalement}
        >
          <Feather name={enLecture ? 'square' : 'volume-2'} size={15} color="#FFFFFF" />
          <Text style={styles.voiceBtnText}>
            {enLecture
              ? 'Stop'
              : langue === 'fr'
              ? 'Écouter Dro & Mahika'
              : 'Listen to Dro & Mahika'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#CE93D8',
    elevation: 4,
    gap: 12,
  },
  character3DBox: {
    width: 96,
    height: 115,
    borderRadius: 16,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#8E24AA',
    overflow: 'hidden',
  },
  image3D: { width: 92, height: 112 },
  speechBubble: { flex: 1 },
  guideTitle: { fontSize: 13, fontWeight: 'bold', color: '#6A1B9A', marginBottom: 4 },
  guideText: { fontSize: 11.5, color: '#333333', lineHeight: 16, marginBottom: 8 },
  voiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: '#6A1B9A',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },
  voiceBtnActive: { backgroundColor: '#D84315' },
  voiceBtnText: { color: '#FFFFFF', fontSize: 11.5, fontWeight: 'bold' },
});
