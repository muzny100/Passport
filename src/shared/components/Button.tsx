import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { MIN_TOUCH, useTheme } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'link' | 'danger' | 'outline';
  icon?: keyof typeof Feather.glyphMap;
  loading?: boolean;
  testID?: string;
};

export function Button({ label, onPress, variant = 'primary', icon, loading, testID }: Props) {
  const { colors, radius, spacing, typography } = useTheme();
  const background = {
    primary: colors.primary,
    danger: colors.danger,
    link: 'transparent',
    outline: 'transparent',
  }[variant];
  const foreground = {
    primary: colors.onPrimary,
    danger: colors.onPrimary,
    link: colors.primary,
    outline: colors.onPhoto,
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: loading, busy: loading }}
      disabled={loading}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        variant === 'outline' && { borderWidth: 1.5, borderColor: colors.onPhoto },
        {
          backgroundColor: background,
          borderRadius: radius.md,
          gap: spacing.sm,
          paddingHorizontal: spacing.md,
          opacity: pressed || loading ? 0.7 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={foreground} />
      ) : (
        <>
          {icon ? <Feather name={icon} size={18} color={foreground} /> : null}
          <Text style={[typography.body, styles.label, { color: foreground }]}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontWeight: '600', textAlign: 'center' },
});
