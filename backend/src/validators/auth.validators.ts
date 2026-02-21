import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  lastname: z.string().min(1, 'Lastname is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(1, 'Phone is required'),
  document: z.string().min(1, 'Document is required'),
  country: z.string().min(1, 'Country is required'),
  date_register: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid date' }),
  gender: z.string().min(1, 'Gender is required'),
  rol: z.coerce.number().refine((v) => v === 0 || v === 1, { message: 'Role must be 0 or 1' }).default(1),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  password_confirm: z.string(),
}).refine((d) => d.password === d.password_confirm, { message: 'Passwords do not match', path: ['password_confirm'] });

export const signinSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});
