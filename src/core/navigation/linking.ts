import type { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';

import type { TabParamList } from './types';

export const linkingConfig: NonNullable<LinkingOptions<TabParamList>['config']> = {
  screens: {
    HomeTab: {
      // Keeps the list underneath, so Back works after opening a link.
      initialRouteName: 'Countries',
      screens: { CountryDetails: 'country/:countryCode' },
    },
  },
};

// A link opened while signed out is kept until the user has signed in.
let pendingUrl: string | null = null;
let launchUrlRead = false;

export const rememberLink = (url: string) => {
  pendingUrl = url;
};

/** Expo Go links look like exp://host/--/country/LKA; this gives them the app's own form. */
export const normalizeLink = (url: string) => url.replace(/^exps?:\/\/.*?\/--\//, 'passport://');

/** Returns the link that launched or woke the app, and only once. */
export async function takeInitialLink(): Promise<string | null> {
  if (!launchUrlRead) {
    launchUrlRead = true;
    pendingUrl ??= await Linking.getInitialURL();
  }
  const url = pendingUrl;
  pendingUrl = null;
  return url && normalizeLink(url);
}

export const linking: LinkingOptions<TabParamList> = {
  prefixes: ['passport://'],
  config: linkingConfig,
  getInitialURL: takeInitialLink,
  subscribe: (listener) => {
    const subscription = Linking.addEventListener('url', ({ url }) => listener(normalizeLink(url)));
    return () => subscription.remove();
  },
};
