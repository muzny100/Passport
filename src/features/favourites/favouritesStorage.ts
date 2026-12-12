import AsyncStorage from '@react-native-async-storage/async-storage';

import type { CountrySummary } from '../countries/types';

const KEY = 'passport.favourites';

export const favouritesStorage = {
  async load(): Promise<CountrySummary[]> {
    try {
      const value = await AsyncStorage.getItem(KEY);
      return value ? (JSON.parse(value) as CountrySummary[]) : [];
    } catch {
      // Damaged data must not stop the app from starting.
      return [];
    }
  },
  save: (items: CountrySummary[]) => AsyncStorage.setItem(KEY, JSON.stringify(items)),
};
