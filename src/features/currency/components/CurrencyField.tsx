import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../../shared/theme';
import type { CurrencyOption } from '../currency';

type Props = { label: string; option: CurrencyOption; onPress: () => void };

/** Shows the chosen currency; tapping it opens the picker. */
export function CurrencyField({ label, option, onPress }: Props) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={[typography.label, { color: colors.text }]}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${option.name}. Change currency`}
        onPress={onPress}
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.md,
            gap: spacing.md,
            padding: spacing.md,
          },
        ]}
      >
        <Text style={[typography.heading, { color: colors.primary }]}>{option.code}</Text>
        <Text numberOfLines={1} style={[styles.name, typography.body, { color: colors.text }]}>
          {option.name}
        </Text>
        <Feather name="chevron-down" size={20} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, minHeight: 56 },
  name: { flex: 1 },
});
