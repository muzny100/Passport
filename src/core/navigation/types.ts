export type AuthStackParamList = {
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Countries: undefined;
  CountryDetails: { countryCode: string };
};

export type TabParamList = {
  HomeTab: undefined;
  Favourites: undefined;
  Converter: undefined;
  Profile: undefined;
};
