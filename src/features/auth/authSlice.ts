import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Session, User } from './types';

type AuthState = {
  status: 'restoring' | 'signedOut' | 'signedIn';
  token: string | null;
  user: User | null;
};

const initialState: AuthState = { status: 'restoring', token: null, user: null };
const signedOutState: AuthState = { status: 'signedOut', token: null, user: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signedIn: (_state, { payload }: PayloadAction<Session>): AuthState => ({
      status: 'signedIn',
      token: payload.token,
      user: payload.user,
    }),
    signedOut: () => signedOutState,
  },
});

export const { signedIn, signedOut } = authSlice.actions;
export const authReducer = authSlice.reducer;
