import { getErrorMessage } from './getErrorMessage';

describe('getErrorMessage', () => {
  it('explains a network failure', () => {
    expect(getErrorMessage({ status: 'FETCH_ERROR' })).toMatch(/no connection/i);
  });

  it('uses the message sent by the server', () => {
    expect(getErrorMessage({ status: 400, data: { message: 'Invalid credentials' } })).toBe(
      'Invalid credentials',
    );
  });

  it('falls back for unknown errors', () => {
    expect(getErrorMessage(undefined)).toBe('Something went wrong. Please try again.');
  });
});
