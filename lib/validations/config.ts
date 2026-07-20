import { z } from 'zod';

export const configSchema = z.object({
  clinicName: z.string().min(2, 'Le nom du cabinet doit contenir au moins 2 caractères'),
  practitionerName: z.string().min(2, 'Le nom du praticien doit contenir au moins 2 caractères'),
  practitionerBio: z.string().min(10, 'La biographie doit contenir au moins 10 caractères'),
  qualification: z.string().min(2, 'La qualification doit contenir au moins 2 caractères'),
  trainingInstitution: z.string().min(2, 'L\'institution de formation doit contenir au moins 2 caractères'),
  profileImageUrl: z.string().url().optional(),
  heroTitle: z.string().min(2, 'Le titre hero doit contenir au moins 2 caractères'),
  heroSubtitle: z.string().min(10, 'Le sous-titre hero doit contenir au moins 10 caractères'),
  yearsExperience: z.number().int().min(0).max(50),
  phone: z.string().min(10, 'Le numéro de téléphone doit contenir au moins 10 caractères'),
  email: z.string().email('Email invalide'),
  address: z.string().min(5, 'L\'adresse doit contenir au moins 5 caractères'),
  openingHours: z.string().min(5, 'Les horaires doivent contenir au moins 5 caractères'),
  facebookUrl: z.string().url().optional().or(z.literal('')),
  instagramUrl: z.string().url().optional().or(z.literal('')),
  whatsappUrl: z.string().url().optional().or(z.literal('')),
});

export type ConfigInput = z.infer<typeof configSchema>;
