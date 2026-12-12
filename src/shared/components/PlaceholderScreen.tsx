import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';

type Props = { icon: keyof typeof Feather.glyphMap; title: string; message: string };

/** Centred icon and message, used for empty screens. */
export function PlaceholderScreen({ icon, title, message }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, gap: spacing.sm, padding: spacing.lg },
      ]}
    >
      <Feather name={icon} size={48} color={colors.textMuted} />
      <Text style={[typography.heading, styles.center, { color: colors.text }]}>{title}</Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
