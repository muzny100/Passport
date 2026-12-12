import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../../shared/theme';

type Props = {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string | null | undefined;
};

export function InfoRow({ icon, label, value }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <View accessible style={[styles.row, { gap: spacing.md, paddingVertical: spacing.md }]}>
      <Feather name={icon} size={20} color={colors.primary} />
      <View style={[styles.text, { gap: spacing.xs }]}>
        <Text style={[typography.label, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[typography.body, { color: colors.text }]}>{value || 'Not available'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  text: { flex: 1 },
});
