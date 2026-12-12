import * as SecureStore from 'expo-secure-store';

import type { Session } from './types';

// SecureStore encrypts with the Android Keystore and uses the Keychain on iOS.
const SESSION_KEY = 'passport.session';

export const sessionStorage = {
  async load(): Promise<Session | null> {
    const value = await SecureStore.getItemAsync(SESSION_KEY);
    return value ? (JSON.parse(value) as Session) : null;
  },
  save: (session: Session) => SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session)),
  clear: () => SecureStore.deleteItemAsync(SESSION_KEY),
};
