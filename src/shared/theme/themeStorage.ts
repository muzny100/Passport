import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'passport.darkMode';

export const themeStorage = {
  async load(): Promise<boolean> {
    try {
      return (await AsyncStorage.getItem(KEY)) === 'true';
    } catch {
      return false;
    }
  },
  save: (dark: boolean) => AsyncStorage.setItem(KEY, String(dark)),
};
