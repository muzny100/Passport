import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { restoreSession } from '../../features/auth/thunks';
import { useTheme } from '../../shared/theme';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AuthNavigator } from './AuthNavigator';
import { MainTabs } from './MainTabs';

/** Shows the auth flow or the main tabs depending on the session. */
export function RootNavigator() {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (status === 'restoring') {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          primary: colors.primary,
          background: colors.background,
          card: colors.surface,
          text: colors.text,
          border: colors.border,
        },
      }}
    >
      {status === 'signedIn' ? <MainTabs /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
