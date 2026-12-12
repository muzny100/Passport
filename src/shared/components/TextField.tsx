import { Feather } from '@expo/vector-icons';
import { useState, type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { MIN_TOUCH, useTheme } from '../theme';

type Props = TextInputProps & {
  label: string;
  error?: string;
  ref?: ComponentProps<typeof TextInput>['ref'];
};

export function TextField({ label, error, secureTextEntry, ref, ...inputProps }: Props) {
  const { colors, radius, spacing, typography } = useTheme();
  const [hidden, setHidden] = useState(true);

  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={[typography.label, { color: colors.text }]}>{label}</Text>
      <View
        style={[
          styles.row,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.md,
          },
        ]}
      >
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          autoCapitalize="none"
          autoCorrect={false}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secureTextEntry && hidden}
          style={[
            styles.input,
            typography.body,
            { color: colors.text, paddingHorizontal: spacing.md },
          ]}
          {...inputProps}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${hidden ? 'Show' : 'Hide'} ${label}`}
            onPress={() => setHidden((value) => !value)}
            style={styles.toggle}
          >
            <Feather name={hidden ? 'eye' : 'eye-off'} size={20} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[typography.caption, { color: colors.danger }]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, minHeight: MIN_TOUCH },
  toggle: { width: MIN_TOUCH, height: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
});
