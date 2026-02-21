import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  lastname: z.string().min(1, 'El apellido es requerido'),
  email: z.string().email('Email invalido'),
  phone: z.string().min(1, 'El telefono es requerido'),
  document: z.string().min(1, 'El documento es requerido'),
  country: z.string().min(1, 'El pais es requerido'),
  date_register: z.string().min(1, 'La fecha de registro es requerida'),
  gender: z.string().min(1, 'El genero es requerido'),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres'),
  password_confirm: z.string().min(1, 'Confirmar contrasena es requerido'),
}).refine((data) => data.password === data.password_confirm, {
  message: 'Las contrasenas no coinciden',
  path: ['password_confirm'],
});

export const signinSchema = z.object({
  email: z.string().email('Email invalido'),
  password: z.string().min(1, 'La contrasena es requerida'),
});

export type SignupFormData = z.infer<typeof signupSchema>;
export type SigninFormData = z.infer<typeof signinSchema>;
