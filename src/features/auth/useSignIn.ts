import { useState } from 'react';

import { useAppDispatch } from '../../core/hooks';
import { getErrorMessage } from '../../shared/utils/getErrorMessage';
import { useLoginMutation } from './authApi';
import type { LoginValues } from './schemas';
import { signIn } from './thunks';

/** Logs in, stores the session and reports what went wrong. */
export function useSignIn() {
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState<string | null>(null);

  const submit = async (values: LoginValues) => {
    setError(null);
    try {
      const { accessToken, id, username, firstName, lastName, email } =
        await login(values).unwrap();
      const user = { id, username, firstName, lastName, email };
      await dispatch(signIn({ token: accessToken, user }));
    } catch (caught) {
      const rejected = (caught as { status?: unknown }).status === 400;
      setError(rejected ? 'Incorrect username or password.' : getErrorMessage(caught));
    }
  };

  return { submit, isLoading, error };
}
