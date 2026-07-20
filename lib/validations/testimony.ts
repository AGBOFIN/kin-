import { z } from 'zod';

export const testimonySchema = z.object({
  patientName: z.string().min(2, 'Le nom du patient doit contenir au moins 2 caractères'),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(10, 'Le commentaire doit contenir au moins 10 caractères'),
  avatarUrl: z.string().url().optional(),
  isPublished: z.boolean().default(false),
});

export type TestimonyInput = z.infer<typeof testimonySchema>;
