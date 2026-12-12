import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AuthStackParamList } from '../../../core/navigation/types';
import { Button } from '../../../shared/components/Button';
import { PhotoBackground } from '../../../shared/components/PhotoBackground';
import { MAX_CONTENT_WIDTH, useTheme } from '../../../shared/theme';
import { AUTH_PHOTO } from '../authPhoto';
import { DEMO_ACCOUNT } from '../demoAccount';
import { useSignIn } from '../useSignIn';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const OVERLAY =
  'linear-gradient(to bottom, rgba(6,14,30,0.15) 0%, rgba(6,14,30,0.35) 45%, rgba(6,14,30,0.88) 100%)';

export function WelcomeScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const { submit, isLoading, error } = useSignIn();

  return (
    <PhotoBackground uri={AUTH_PHOTO} overlay={OVERLAY}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.fill}>
        <ScrollView contentContainerStyle={[styles.content, { padding: spacing.lg }]}>
          <View style={[styles.column, { gap: spacing.md }]}>
            <Image
              source={require('../../../../assets/logo.png')}
              style={styles.logo}
              accessibilityLabel="Passport logo"
            />
            <Text style={[typography.hero, { color: colors.onPhoto }]}>
              START YOUR ADVENTURE WITH US
            </Text>
            <Text style={[typography.body, { color: colors.onPhoto }]}>
              Explore every country, save your favourites and share them with friends.
            </Text>
            {error ? (
              <Text accessibilityRole="alert" style={[typography.label, { color: colors.onPhoto }]}>
                {error}
              </Text>
            ) : null}
            <Button label="Login" onPress={() => navigation.navigate('Login')} />
            <Button
              label="Register"
              variant="outline"
              onPress={() => navigation.navigate('Register')}
            />
            <Button
              label="Try the demo account"
              variant="outline"
              icon="user-check"
              loading={isLoading}
              onPress={() => void submit(DEMO_ACCOUNT)}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </PhotoBackground>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH },
  logo: { width: 64, height: 64 },
});
