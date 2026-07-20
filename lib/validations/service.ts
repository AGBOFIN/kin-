import { z } from 'zod';

export const serviceSchema = z.object({
  title: z.string().min(2, 'Le titre doit contenir au moins 2 caractères'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  imageUrl: z.string().url().optional(),
  displayOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
