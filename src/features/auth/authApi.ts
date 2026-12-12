import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { User } from './types';

type LoginRequest = { username: string; password: string };
type LoginResponse = User & { accessToken: string };
export type RegisterRequest = LoginRequest & {
  firstName: string;
  lastName: string;
  email: string;
};

/** Tokens last 30 days so the user stays signed in between launches. */
const TOKEN_LIFETIME_MINUTES = 60 * 24 * 30;

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/', timeout: 15000 }),
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: 'auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: TOKEN_LIFETIME_MINUTES },
      }),
    }),
    // DummyJSON only simulates this: the new account is not saved on their server.
    register: build.mutation<User, RegisterRequest>({
      query: (body) => ({ url: 'users/add', method: 'POST', body }),
    }),
    getCurrentUser: build.query<User, string>({
      query: (token) => ({ url: 'auth/me', headers: { Authorization: `Bearer ${token}` } }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
