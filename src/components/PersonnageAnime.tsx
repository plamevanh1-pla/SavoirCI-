 import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  personnage: 'koffi' | 'aya' | 'Dro' | 'Mahika';
  enTrainDeParler?: boolean;
  onPress?: () => void;
  taille?: 'petit' | 'grand';
}

export default function PersonnageAnime({
  personnage,
  enTrainDeParler = false,
  onPress,
  taille = 'grand',
}: Props) {
  const rebondAnim = useRef(new Animated.Value(0)).current;
  const balancementAnim = useRef(new Animated.Value(0)).current;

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
    if (enTrainDeParler) {
      const boucleParole = Animated.loop(
        Animated.sequence([
          Animated.timing(rebondAnim, { toValue: -8, duration: 220, useNativeDriver: true }),
          Animated.timing(rebondAnim, { toValue: 0, duration: 220, useNativeDriver: true }),
        ])
      );
      boucleParole.start();
      return () => boucleParole.stop();
    } else {
      rebondAnim.setValue(0);
    }
  }, [enTrainDeParler]);

  const rotation = balancementAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-6deg', '6deg'],
  });

  const estGarcon = personnage === 'koffi' || personnage === 'Dro';
  const dim = taille === 'grand' ? 68 : 48;

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.wrapper}>
      <Animated.View
        style={[
          styles.avatarBox,
          {
            width: dim,
            height: dim,
            borderRadius: dim / 2,
            backgroundColor: estGarcon ? '#FFF3E0' : '#F3E5F5',
            borderColor: enTrainDeParler ? '#2E7D32' : estGarcon ? '#F57C00' : '#8E24AA',
            transform: [{ translateY: rebondAnim }, { rotate: rotation }],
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
  wrapper: { alignItems: 'center' },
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

