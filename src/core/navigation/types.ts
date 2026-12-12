export type AuthStackParamList = {
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Countries: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  Favourites: undefined;
  Profile: undefined;
};
