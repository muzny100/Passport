import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/authApi';
import { authReducer } from '../features/auth/authSlice';
import { countriesApi } from '../features/countries/countriesApi';
import { ratesApi } from '../features/currency/ratesApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [countriesApi.reducerPath]: countriesApi.reducer,
    [ratesApi.reducerPath]: ratesApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault().concat(authApi.middleware, countriesApi.middleware, ratesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
