import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';

type Props = { title: string; message: string; icon?: keyof typeof Feather.glyphMap };

/** A short, boxed piece of information. */
export function Notice({ title, message, icon = 'info' }: Props) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View
      accessible
      style={[
        styles.box,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.md,
          gap: spacing.sm,
          padding: spacing.md,
        },
      ]}
    >
      <Feather name={icon} size={20} color={colors.primary} />
      <View style={[styles.text, { gap: spacing.xs }]}>
        <Text style={[typography.label, { color: colors.text }]}>{title}</Text>
        <Text style={[typography.caption, { color: colors.textMuted }]}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', borderWidth: 1 },
  text: { flex: 1 },
});
