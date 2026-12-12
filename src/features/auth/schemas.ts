import { z } from 'zod';

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Enter your ${label.toLowerCase()}`)
    .min(2, `${label} must be at least 2 characters`)
    .max(30, `${label} must be at most 30 characters`)
    .regex(/^\p{L}[\p{L} '-]*$/u, `${label} can only contain letters`);

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter your username'),
  password: z.string().min(1, 'Enter your password'),
});

export const registerSchema = z
  .object({
    firstName: name('First name'),
    lastName: name('Last name'),
    username: z
      .string()
      .trim()
      .min(1, 'Choose a username')
      .min(3, 'Username must be at least 3 characters')
      .max(20, 'Username must be at most 20 characters')
      .regex(/^\w+$/, 'Use only letters, numbers and underscores'),
    email: z
      .string()
      .trim()
      .min(1, 'Enter your email')
      .pipe(z.email('Enter a valid email address')),
    password: z
      .string()
      .min(1, 'Choose a password')
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'Password needs at least one letter')
      .regex(/\d/, 'Password needs at least one number')
      .regex(/[^A-Za-z0-9\s]/, 'Password needs at least one symbol, such as ! @ # $'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
