import { z } from 'zod';

export const gallerySchema = z.object({
  imageUrl: z.string().url('URL de l\'image invalide'),
  caption: z.string().optional(),
  displayOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type GalleryInput = z.infer<typeof gallerySchema>;
