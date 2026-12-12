import type { AppDispatch } from '../../core/store';
import { authApi } from './authApi';
import { signedIn, signedOut } from './authSlice';
import { sessionStorage } from './sessionStorage';
import type { Session } from './types';

export const signIn = (session: Session) => async (dispatch: AppDispatch) => {
  await sessionStorage.save(session);
  dispatch(signedIn(session));
};

export const signOut = () => async (dispatch: AppDispatch) => {
  try {
    await sessionStorage.clear();
  } finally {
    dispatch(signedOut());
    dispatch(authApi.util.resetApiState());
  }
};

/** Runs once at launch. Signs in from secure storage, then checks the token is still valid. */
export const restoreSession = () => async (dispatch: AppDispatch) => {
  let session: Session | null = null;
  try {
    session = await sessionStorage.load();
  } catch {
    // An unreadable entry is treated the same as having none.
  }

  if (!session) {
    dispatch(signedOut());
    return;
  }
  dispatch(signedIn(session));

  const check = await dispatch(
    authApi.endpoints.getCurrentUser.initiate(session.token, { forceRefetch: true }),
  );
  // Only a rejected token signs out; being offline keeps the user signed in.
  const status = check.error && 'status' in check.error ? check.error.status : null;
  if (status === 401 || status === 403) {
    await dispatch(signOut());
  }
};
