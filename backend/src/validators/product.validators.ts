import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(2, 'Name must be 2-120 chars').max(120, 'Name must be 2-120 chars'),
  price: z.coerce.number().min(0, 'Price must be >= 0'),
  brand: z.string().min(2, 'Brand must be 2-80 chars').max(80, 'Brand must be 2-80 chars'),
});

export const updateProductSchema = createProductSchema;

export const patchProductSchema = z.object({
  name: z.string().min(2).max(120).optional(),
  price: z.coerce.number().min(0).optional(),
  brand: z.string().min(2).max(80).optional(),
}).refine((d) => d.name || d.price !== undefined || d.brand, { message: 'At least one field required' });
