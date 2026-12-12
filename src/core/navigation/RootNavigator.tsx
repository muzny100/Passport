import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { restoreSession } from '../../features/auth/thunks';
import { favouritesLoaded } from '../../features/favourites/favouritesSlice';
import { favouritesStorage } from '../../features/favourites/favouritesStorage';
import { useTheme } from '../../shared/theme';
import { darkModeSet } from '../../shared/theme/themeSlice';
import { themeStorage } from '../../shared/theme/themeStorage';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AuthNavigator } from './AuthNavigator';
import { linking, rememberLink } from './linking';
import { MainTabs } from './MainTabs';

/** Shows the auth flow or the main tabs depending on the session. */
export function RootNavigator() {
  const { colors, dark } = useTheme();
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const favouritesReady = useAppSelector((state) => state.favourites.loaded);

  useEffect(() => {
    dispatch(restoreSession());
    void themeStorage.load().then((saved) => dispatch(darkModeSet(saved)));
    void favouritesStorage.load().then((items) => dispatch(favouritesLoaded(items)));
  }, [dispatch]);

  useEffect(() => {
    if (status === 'signedIn') {
      return;
    }
    const subscription = Linking.addEventListener('url', ({ url }) => rememberLink(url));
    return () => subscription.remove();
  }, [status]);

  const base = dark ? DarkTheme : DefaultTheme;

  if (status === 'restoring' || !favouritesReady) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer
      // A fresh container after sign in picks up a waiting link.
      key={status}
      linking={status === 'signedIn' ? linking : undefined}
      theme={{
        ...base,
        colors: {
          ...base.colors,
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
