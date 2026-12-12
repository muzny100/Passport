import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

/** Details receives only the code and loads its own data. */
export type DetailsParamList = {
  CountryDetails: { countryCode: string };
};

export type HomeStackParamList = DetailsParamList & {
  Countries: undefined;
};

export type FavouritesStackParamList = DetailsParamList & {
  FavouritesList: undefined;
};

export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: NavigatorScreenParams<FavouritesStackParamList> | undefined;
  Converter: undefined;
  Profile: undefined;
};
