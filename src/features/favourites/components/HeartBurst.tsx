import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';

import { useTheme } from '../../../shared/theme';

// Each heart drifts to a different spot so the burst looks natural.
const HEARTS = [
  { x: -22, rise: 30, size: 14, start: 0 },
  { x: -8, rise: 44, size: 18, start: 0.15 },
  { x: 6, rise: 36, size: 12, start: 0.05 },
  { x: 18, rise: 48, size: 16, start: 0.25 },
  { x: -16, rise: 52, size: 12, start: 0.3 },
];

/** Small hearts that float up and fade out once, when mounted. */
export function HeartBurst() {
  const { colors } = useTheme();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 1100,
      easing: Easing.out(Easing.quad),
      // Runs on the UI thread, so it stays smooth while JavaScript is busy.
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [progress]);

  return HEARTS.map(({ x, rise, size, start }, index) => {
    const range = [start, 1];
    return (
      <Animated.View
        key={index}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={[
          styles.heart,
          {
            opacity: progress.interpolate({
              inputRange: [start, start + 0.1, 1],
              outputRange: [0, 1, 0],
              extrapolate: 'clamp',
            }),
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: range,
                  outputRange: [0, x],
                  extrapolate: 'clamp',
                }),
              },
              {
                translateY: progress.interpolate({
                  inputRange: range,
                  outputRange: [0, -rise],
                  extrapolate: 'clamp',
                }),
              },
            ],
          },
        ]}
      >
        <Feather name="heart" size={size} color={colors.danger} />
      </Animated.View>
    );
  });
}

const styles = StyleSheet.create({
  heart: { position: 'absolute', alignSelf: 'center', top: 12 },
});
