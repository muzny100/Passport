import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CountrySummary } from '../countries/types';

type FavouritesState = { items: CountrySummary[]; loaded: boolean };

const initialState: FavouritesState = { items: [], loaded: false };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    favouritesLoaded: (state, { payload }: PayloadAction<CountrySummary[]>) => {
      state.items = payload;
      state.loaded = true;
    },
    favouriteToggled: (state, { payload }: PayloadAction<CountrySummary>) => {
      const index = state.items.findIndex((item) => item.code === payload.code);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(payload);
        state.items.sort((a, b) => a.name.localeCompare(b.name));
      }
    },
  },
});

export const { favouritesLoaded, favouriteToggled } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
