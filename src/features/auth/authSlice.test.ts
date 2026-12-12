import { authReducer, signedIn, signedOut } from './authSlice';

const session = {
  token: 'abc',
  user: { id: 1, username: 'emilys', firstName: 'Emily', lastName: 'Johnson', email: 'e@x.com' },
};

describe('authSlice', () => {
  it('starts by restoring the saved session', () => {
    expect(authReducer(undefined, { type: 'init' }).status).toBe('restoring');
  });

  it('stores the user and token on sign in', () => {
    const state = authReducer(undefined, signedIn(session));
    expect(state).toEqual({ status: 'signedIn', ...session });
  });

  it('clears everything on sign out', () => {
    const state = authReducer(authReducer(undefined, signedIn(session)), signedOut());
    expect(state).toEqual({ status: 'signedOut', token: null, user: null });
  });
});
