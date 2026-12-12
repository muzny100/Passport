import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';

export function Loading({ label }: { label: string }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator accessibilityLabel={label} size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
