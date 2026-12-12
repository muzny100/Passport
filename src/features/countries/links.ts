import * as Linking from 'expo-linking';

/** passport://country/LKA in an installed build; Expo Go produces its own exp:// form. */
export const countryLink = (code: string) => Linking.createURL(`country/${code}`);
