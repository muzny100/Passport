import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export const themeSlice = createSlice({
  name: 'theme',
  initialState: { dark: false },
  reducers: {
    darkModeSet: (state, { payload }: PayloadAction<boolean>) => {
      state.dark = payload;
    },
  },
});

export const { darkModeSet } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
