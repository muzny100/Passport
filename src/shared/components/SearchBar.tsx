import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { MIN_TOUCH, useTheme } from '../theme';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  glass?: boolean;
};

export function SearchBar({ value, onChangeText, placeholder, glass }: Props) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: glass ? colors.glass : colors.surface,
          borderColor: glass ? colors.glassBorder : colors.border,
          borderRadius: glass ? radius.lg : radius.md,
          paddingLeft: spacing.md,
        },
      ]}
    >
      <Feather name="search" size={20} color={colors.textMuted} />
      <TextInput
        accessibilityLabel={placeholder}
        autoCorrect={false}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={[
          styles.input,
          typography.body,
          { color: colors.text, paddingHorizontal: spacing.sm },
        ]}
        value={value}
      />
      {value ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}
          style={styles.clear}
        >
          <Feather name="x" size={20} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, minHeight: MIN_TOUCH },
  clear: { width: MIN_TOUCH, height: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
});
