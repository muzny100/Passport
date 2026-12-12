import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Button } from './Button';

type Props = {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Centred icon and message for empty and error states, with an optional button. */
export function StateView({ icon, title, message, actionLabel, onAction }: Props) {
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
      {actionLabel && onAction ? (
        <Button label={actionLabel} icon="refresh-cw" onPress={onAction} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
