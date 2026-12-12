import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { MAX_CONTENT_WIDTH, useTheme } from '../theme';
import { PhotoBackground } from './PhotoBackground';

type Props = PropsWithChildren<{ photo?: string; edges?: Edge[] }>;

/** A scrollable, keyboard-aware form on a panel over a photo. */
export function FormScreen({ children, photo, edges = ['top', 'bottom', 'left', 'right'] }: Props) {
  const { colors, radius, spacing } = useTheme();

  const form = (
    <SafeAreaView
      edges={edges}
      style={[styles.fill, !photo && { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView
          contentContainerStyle={[styles.content, { padding: spacing.md }]}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.column,
              {
                gap: spacing.md,
              },
              // Almost solid, so that the form stays easy to read.
              photo && {
                padding: spacing.lg,
                borderRadius: radius.lg,
                backgroundColor: `${colors.surface}F0`,
              },
            ]}
          >
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );

  return photo ? (
    <PhotoBackground
      uri={photo}
      overlay="linear-gradient(to bottom, rgba(6,14,30,0.2), rgba(6,14,30,0.55))"
    >
      {form}
    </PhotoBackground>
  ) : (
    form
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH },
});
