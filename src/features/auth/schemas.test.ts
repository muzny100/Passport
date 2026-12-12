import { loginSchema, registerSchema } from './schemas';

const valid = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  username: 'ada_l',
  email: 'ada@example.com',
  password: 'engine@1842',
  confirmPassword: 'engine@1842',
};

const errorsFor = (values: object) =>
  registerSchema.safeParse({ ...valid, ...values }).error?.issues.map((issue) => issue.message) ??
  [];

describe('registerSchema', () => {
  it('accepts valid details', () => {
    expect(errorsFor({})).toEqual([]);
  });

  it('rejects a bad email', () => {
    expect(errorsFor({ email: 'ada@' })).toContain('Enter a valid email address');
  });

  it('requires a number in the password', () => {
    expect(errorsFor({ password: 'password', confirmPassword: 'password' })).toContain(
      'Password needs at least one number',
    );
  });

  it('requires a symbol in the password', () => {
    expect(errorsFor({ password: 'engine1842', confirmPassword: 'engine1842' })).toContain(
      'Password needs at least one symbol, such as ! @ # $',
    );
  });

  it('requires matching passwords', () => {
    expect(errorsFor({ confirmPassword: 'engine@1843' })).toContain('Passwords do not match');
  });
});

describe('loginSchema', () => {
  it('rejects a blank username', () => {
    expect(loginSchema.safeParse({ username: '   ', password: 'x' }).success).toBe(false);
  });
});
