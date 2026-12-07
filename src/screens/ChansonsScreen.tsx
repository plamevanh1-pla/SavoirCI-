 import Feather from '@expo/vector-icons/Feather';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PersonnageAnime from '../components/PersonnageAnime';
import { Langue } from '../data/savoirData';

interface Props {
  langue: Langue;
  onGagnerEtoiles: (points: number) => void;
}

const CHANSONS_ENFANTS = [
  {
    id: 'ch1',
    icone: '🔤',
    audioSource: require('../../assets/audio/alphabet.mp3'),
    titre: { fr: '1. La Chanson de l’Alphabet (A à Z)', en: '1. The Alphabet Song (A to Z)' },
    rythme: { fr: '🎵 Mélodie & Instruments • 3 à 7 ans', en: '🎵 Melody & Instruments • Ages 3 to 7' },
    paroles: {
      fr: [
        '🎶 A, B, C, D, E, F, G !',
        '🎶 H, I, J, K, L, M, N, O, P !',
        '🎶 Q, R, S, T, U, V !',
        '🎶 W, X, Y et Z !',
        '👏 Maintenant je connais mon alphabet, chante avec Dro et Mahika !',
      ],
      en: [
        '🎶 A, B, C, D, E, F, G!',
        '🎶 H, I, J, K, L, M, N, O, P!',
        '🎶 Q, R, S, T, U, V!',
        '🎶 W, X, Y and Z!',
        '👏 Now I know my ABCs, sing along with Dro and Mahika!',
      ],
    },
  },
  {
    id: 'ch2',
    icone: '🇨🇮',
    audioSource: require('../../assets/audio/drapeau_ci.mp3'),
    titre: { fr: '2. La Comptine du Drapeau Ivoirien', en: '2. The Ivorian Flag Song' },
    rythme: { fr: '🥁 Tam-Tam & Balafon • Tous âges', en: '🥁 Drum & Balafon • All ages' },
    paroles: {
      fr: [
        '🟧 Orange comme la savane et la terre fertile !',
        '⬜ Blanc comme la paix dans toutes nos familles !',
        '🟩 Vert comme nos forêts et l’espoir qui brille !',
        '🇨🇮 Vive la Côte d’Ivoire, notre beau pays !',
      ],
      en: [
        '🟧 Orange like the savanna and fertile land!',
        '⬜ White like peace in all our families!',
        '🟩 Green like our forests and shining hope!',
        '🇨🇮 Long live Côte d’Ivoire, our beautiful country!',
      ],
    },
  },
  {
    id: 'ch3',
    icone: '🔢',
    audioSource: require('../../assets/audio/chiffres.mp3'),
    titre: { fr: '3. Chantons les Chiffres en rythme', en: '3. Let’s Count in Rhythm' },
    rythme: { fr: '🎹 Piano & Percussions • 3 à 8 ans', en: '🎹 Piano & Percussion • Ages 3 to 8' },
    paroles: {
      fr: [
        '1, 2, 3, nous irons au bois !',
        '4, 5, 6, cueillir des mangues douces !',
        '7, 8, 9, dans mon panier neuf !',
        '10, 11, 12, elles seront toutes rouges !',
      ],
      en: [
        '1, 2, 3, let’s walk to the trees!',
        '4, 5, 6, pick sweet mangoes!',
        '7, 8, 9, in my basket fine!',
        '10, 11, 12, ripe and golden too!',
      ],
    },
  },
  {
    id: 'ch4',
    icone: '🧼',
    audioSource: require('../../assets/audio/mains_propres.mp3'),
    titre: { fr: '4. La Chanson des Mains Propres', en: '4. The Clean Hands Song' },
    rythme: { fr: '🎸 Guitare Joyeuse • 3 à 10 ans', en: '🎸 Happy Guitar • Ages 3 to 10' },
    paroles: {
      fr: [
        '🫧 Frotte, frotte, frotte tes mains avec du savon !',
        '💧 Rince, rince, rince avec de l’eau claire !',
        '✨ Adieu les microbes, bonjour la santé !',
        '🍽️ Maintenant je peux manger en toute sécurité !',
      ],
      en: [
        '🫧 Scrub, scrub, scrub your hands with soap!',
        '💧 Rinse, rinse, rinse with clean water!',
        '✨ Goodbye germs, hello good health!',
        '🍽️ Now I can eat safely and happily!',
      ],
    },
  },
  {
    id: 'ch5',
    icone: '🦁',
    audioSource: require('../../assets/audio/animaux.mp3'),
    titre: { fr: '5. La Ronde des Animaux de la Savane', en: '5. The Savanna Animals Song' },
    rythme: { fr: '🥁 Djembé & Balafon • 3 à 8 ans', en: '🥁 Djembe & Balafon • Ages 3 to 8' },
    paroles: {
      fr: [
        '🐘 L’éléphant marche en faisant boum, boum, boum !',
        '🦁 Le lion rugit dans la savane : Roaaaar !',
        '🦜 Le perroquet chante dans les grands arbres : Cui-cui !',
        '🎶 Tous les animaux dansent avec Dro et Mahika !',
      ],
      en: [
        '🐘 The elephant walks going boom, boom, boom!',
        '🦁 The lion roars in the savanna: Roaaaar!',
        '🦜 The parrot sings in the tall trees: Chirp-chirp!',
        '🎶 All the animals dance with Dro and Mahika!',
      ],
    },
  },
  {
    id: 'ch6',
    icone: '🌈',
    audioSource: require('../../assets/audio/couleurs.mp3'),
    titre: { fr: '6. L’Arc-en-Ciel des Couleurs', en: '6. The Rainbow of Colors Song' },
    rythme: { fr: '🎹 Mélodie Joyeuse • 3 à 7 ans', en: '🎹 Joyful Melody • Ages 3 to 7' },
    paroles: {
      fr: [
        '🟧 Orange comme la mangue et le soleil couchant !',
        '🟩 Vert comme les feuilles de notre beau jardin !',
        '🟦 Bleu comme l’océan et les grands nuages blancs !',
        '🟨 Jaune comme la banane sucrée du matin !',
      ],
      en: [
        '🟧 Orange like a mango and the setting sun!',
        '🟩 Green like the leaves in our lovely garden!',
        '🟦 Blue like the ocean and the big white clouds!',
        '🟨 Yellow like a sweet banana in the morning!',
      ],
    },
  },
  {
    id: 'ch7',
    icone: '🏫',
    audioSource: require('../../assets/audio/ecole.mp3'),
    titre: { fr: '7. En Route pour l’École !', en: '7. On Our Way to School!' },
    rythme: { fr: '🎸 Guitare & Percussions • Tous âges', en: '🎸 Guitar & Percussion • All ages' },
    paroles: {
      fr: [
        '🎒 Mon cartable sur le dos, mon ardoise à la main !',
        '👋 Bonjour Papa, bonjour Maman, je pars ce matin !',
        '📚 Avec Dro et Mahika, j’apprends à lire et compter !',
        '⭐ À l’école SavoirCI, je vais toujours briller !',
      ],
      en: [
        '🎒 My backpack on my back, my slate in my hand!',
        '👋 Good morning Dad, good morning Mom, off I go today!',
        '📚 With Dro and Mahika, I learn to read and count!',
        '⭐ At SavoirCI school, I will always shine bright!',
      ],
    },
  },
  {
    id: 'ch8',
    icone: '🇬🇧',
    audioSource: require('../../assets/audio/bilingue.mp3'),
    titre: { fr: '8. Hello Friend ! (Français & Anglais)', en: '8. Hello Friend! (Bilingual Song)' },
    rythme: { fr: '🎶 Français & Anglais • 4 à 10 ans', en: '🎶 French & English • Ages 4 to 10' },
    paroles: {
      fr: [
        '👋 Hello my friend, bonjour mon ami !',
        '☀️ Good morning sun, bonjour le soleil !',
        '🙏 Thank you very much, merci beaucoup !',
        '🌟 We love learning together, nous aimons apprendre ensemble !',
      ],
      en: [
        '👋 Hello my friend, bonjour mon ami!',
        '☀️ Good morning sun, bonjour le soleil!',
        '🙏 Thank you very much, merci beaucoup!',
        '🌟 We love learning together, nous aimons apprendre ensemble!',
      ],
    },
  },
];
export default function ChansonsScreen({ langue, onGagnerEtoiles }: Props) {
  const [indexChanson, setIndexChanson] = useState(0);
  const [ligneActive, setLigneActive] = useState(0);
  const noteAnim = useRef(new Animated.Value(0)).current;

  const chanson = CHANSONS_ENFANTS[indexChanson];
  const player = useAudioPlayer(chanson.audioSource);
  const status = useAudioPlayerStatus(player);
  const enChant = status.playing;

  useEffect(() => {
    setLigneActive(0);
    return () => {
      try {
        player.pause();
      } catch (e) {}
    };
  }, [indexChanson]);

  useEffect(() => {
    if (!enChant) {
      noteAnim.setValue(0);
      return;
    }

    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(noteAnim, { toValue: -8, duration: 300, useNativeDriver: true }),
        Animated.timing(noteAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
      ])
    );
    bounce.start();

    const interval = setInterval(() => {
      setLigneActive((prev) => (prev + 1) % chanson.paroles[langue].length);
    }, 3000);

    return () => {
      bounce.stop();
      clearInterval(interval);
    };
  }, [enChant, indexChanson, langue]);

  const chanterComptine = () => {
    if (enChant) {
      player.pause();
      return;
    }

    if (status.didJustFinish) {
      player.seekTo(0);
    }

    setLigneActive(0);
    player.play();
    onGagnerEtoiles(5);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.musicBanner}>
        <PersonnageAnime
          personnage="Dro"
          enTrainDeParler={enChant}
          applaudit={enChant}
          taille="petit"
          onPress={chanterComptine}
        />
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <Text style={styles.bannerTitle}>
            {langue === 'fr' ? '🎶 8 Chansons avec Dro & Mahika' : '🎶 8 Songs with Dro & Mahika'}
          </Text>
          <Text style={styles.bannerSub}>
            {langue === 'fr'
              ? 'Écoute la musique avec instruments et chante en rythme !'
              : 'Listen to the music with instruments and sing in rhythm!'}
          </Text>
        </View>
        <PersonnageAnime
          personnage="Mahika"
          enTrainDeParler={enChant}
          applaudit={enChant}
          taille="petit"
          onPress={chanterComptine}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.songsTabs}>
        {CHANSONS_ENFANTS.map((item, idx) => {
          const active = indexChanson === idx;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.songChip, active && styles.songChipActive]}
              onPress={() => {
                player.pause();
                setIndexChanson(idx);
              }}
            >
              <Text style={[styles.songChipText, active && styles.songChipTextActive]}>
                {item.icone} {item.titre[langue]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.karaokeCard}>
        <View style={styles.karaokeTop}>
          <Animated.Text style={{ fontSize: 36, transform: [{ translateY: noteAnim }] }}>
            {chanson.icone}
          </Animated.Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>{chanson.titre[langue]}</Text>
            <Text style={styles.songRhythm}>{chanson.rythme[langue]}</Text>
          </View>
        </View>

        <View style={styles.lyricsBox}>
          {chanson.paroles[langue].map((ligne, idx) => {
            const estSurbrillance = enChant && ligneActive === idx;
            return (
              <View
                key={idx}
                style={[styles.lyricLineBox, estSurbrillance && styles.lyricLineActive]}
              >
                <Text style={[styles.lyricText, estSurbrillance && styles.lyricTextActive]}>
                  {ligne}
                </Text>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.singBtn, enChant && styles.singBtnStop]}
          onPress={chanterComptine}
        >
          <Feather name={enChant ? 'pause' : 'music'} size={18} color="#FFFFFF" />
          <Text style={styles.singBtnText}>
            {enChant
              ? langue === 'fr'
                ? 'Mettre la musique en pause'
                : 'Pause Music'
              : langue === 'fr'
              ? '🎵 Lancer la chanson en musique (+5 ⭐)'
              : '🎵 Play Song with Music (+5 ⭐)'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 14, paddingBottom: 40 },
  musicBanner: {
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
  songsTabs: { gap: 8, paddingBottom: 12 },
  songChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#CE93D8',
  },
  songChipActive: { backgroundColor: '#6A1B9A', borderColor: '#6A1B9A' },
  songChipText: { fontSize: 12, fontWeight: 'bold', color: '#6A1B9A' },
  songChipTextActive: { color: '#FFFFFF' },
  karaokeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#E1BEE7',
  },
  karaokeTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  songTitle: { fontSize: 16, fontWeight: 'bold', color: '#6A1B9A' },
  songRhythm: { fontSize: 11.5, color: '#E65100', fontWeight: 'bold', marginTop: 2 },
  lyricsBox: {
    backgroundColor: '#F8F5FC',
    borderRadius: 16,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  lyricLineBox: { padding: 10, borderRadius: 12 },
  lyricLineActive: { backgroundColor: '#F3E5F5', borderLeftWidth: 4, borderLeftColor: '#6A1B9A' },
  lyricText: { fontSize: 14, color: '#333333', fontWeight: '500', lineHeight: 20 },
  lyricTextActive: { color: '#6A1B9A', fontWeight: 'bold', fontSize: 15 },
  singBtn: {
    backgroundColor: '#6A1B9A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  singBtnStop: { backgroundColor: '#D84315' },
  singBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: 'bold' },
});
