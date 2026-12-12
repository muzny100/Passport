import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/authApi';
import { authReducer } from '../features/auth/authSlice';
import { countriesApi } from '../features/countries/countriesApi';
import { ratesApi } from '../features/currency/ratesApi';
import { favouritesReducer, favouriteToggled } from '../features/favourites/favouritesSlice';
import { favouritesStorage } from '../features/favourites/favouritesStorage';
import { darkModeSet, themeReducer } from '../shared/theme/themeSlice';
import { themeStorage } from '../shared/theme/themeStorage';

const persistence = createListenerMiddleware();
persistence.startListening({
  actionCreator: favouriteToggled,
  effect: async (_action, api) => {
    const state = api.getState() as {
      favourites: { items: Parameters<typeof favouritesStorage.save>[0] };
    };
    await favouritesStorage.save(state.favourites.items);
  },
});

persistence.startListening({
  actionCreator: darkModeSet,
  effect: async (action) => {
    await themeStorage.save(action.payload);
  },
});

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    favourites: favouritesReducer,
    [authApi.reducerPath]: authApi.reducer,
    [countriesApi.reducerPath]: countriesApi.reducer,
    [ratesApi.reducerPath]: ratesApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault()
      .prepend(persistence.middleware)
      .concat(authApi.middleware, countriesApi.middleware, ratesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
