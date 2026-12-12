import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { MIN_TOUCH, useTheme } from '../theme';

type Props = {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  color?: string;
  highlighted?: boolean;
};

export function IconButton({ icon, label, onPress, color, highlighted }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: highlighted }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: highlighted ? colors.dangerSoft : 'transparent' },
        pressed && styles.pressed,
      ]}
    >
      <Feather name={icon} size={22} color={color ?? colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    borderRadius: MIN_TOUCH / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.6 },
});
