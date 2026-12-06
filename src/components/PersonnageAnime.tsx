 import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  personnage: 'koffi' | 'aya' | 'Dro' | 'Mahika';
  enTrainDeParler?: boolean;
  applaudit?: boolean;
  onPress?: () => void;
  taille?: 'petit' | 'grand';
}

export default function PersonnageAnime({
  personnage,
  enTrainDeParler = false,
  applaudit = false,
  onPress,
  taille = 'grand',
}: Props) {
  const rebondAnim = useRef(new Animated.Value(0)).current;
  const balancementAnim = useRef(new Animated.Value(0)).current;
  const bravoScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const boucleDouce = Animated.loop(
      Animated.sequence([
        Animated.timing(balancementAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(balancementAnim, { toValue: -1, duration: 900, useNativeDriver: true }),
        Animated.timing(balancementAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    boucleDouce.start();
    return () => boucleDouce.stop();
  }, []);

  useEffect(() => {
    if (enTrainDeParler || applaudit) {
      const boucleParole = Animated.loop(
        Animated.sequence([
          Animated.timing(rebondAnim, { toValue: -9, duration: 200, useNativeDriver: true }),
          Animated.timing(rebondAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
        ])
      );
      const boucleBravo = Animated.loop(
        Animated.sequence([
          Animated.timing(bravoScale, { toValue: 1.15, duration: 220, useNativeDriver: true }),
          Animated.timing(bravoScale, { toValue: 1, duration: 220, useNativeDriver: true }),
        ])
      );
      boucleParole.start();
      if (applaudit) boucleBravo.start();
      return () => {
        boucleParole.stop();
        boucleBravo.stop();
      };
    } else {
      rebondAnim.setValue(0);
      bravoScale.setValue(1);
    }
  }, [enTrainDeParler, applaudit]);

  const rotation = balancementAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-6deg', '6deg'],
  });

  const estGarcon = personnage === 'koffi' || personnage === 'Dro';
  const dim = taille === 'grand' ? 68 : 48;

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.wrapper}>
      {applaudit && (
        <Animated.View style={[styles.clapBubble, { transform: [{ scale: bravoScale }] }]}>
          <Text style={styles.clapText}>👏 Bravo ! 🎉</Text>
        </Animated.View>
      )}

      <Animated.View
        style={[
          styles.avatarBox,
          {
            width: dim,
            height: dim,
            borderRadius: dim / 2,
            backgroundColor: estGarcon ? '#FFF3E0' : '#F3E5F5',
            borderColor: applaudit
              ? '#FFD600'
              : enTrainDeParler
              ? '#2E7D32'
              : estGarcon
              ? '#F57C00'
              : '#8E24AA',
            transform: [{ translateY: rebondAnim }, { rotate: rotation }, { scale: bravoScale }],
          },
        ]}
      >
        <Text style={{ fontSize: taille === 'grand' ? 36 : 24 }}>
          {estGarcon ? '👦🏾' : '👧🏾'}
        </Text>
        <View
          style={[
            styles.tenueBadge,
            { backgroundColor: estGarcon ? '#E65100' : '#6A1B9A' },
          ]}
        >
          <Text style={styles.tenueText}>{estGarcon ? 'DAN' : 'YACOUBA'}</Text>
        </View>
      </Animated.View>

      <Text style={styles.nameLabel}>{estGarcon ? 'Dro' : 'Mahika'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', position: 'relative' },
  clapBubble: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
    marginBottom: 4,
  },
  clapText: { color: '#FFFFFF', fontSize: 9.5, fontWeight: 'bold' },
  avatarBox: {
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    elevation: 3,
  },
  tenueBadge: {
    position: 'absolute',
    bottom: -5,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  tenueText: { color: '#FFFFFF', fontSize: 7.5, fontWeight: 'bold' },
  nameLabel: { fontSize: 11.5, fontWeight: 'bold', color: '#4A148C', marginTop: 6 },
});
