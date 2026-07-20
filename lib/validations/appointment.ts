import { z } from 'zod';

export const appointmentSchema = z.object({
  fullName: z.string().min(2, 'Le nom complet doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Le numéro de téléphone doit contenir au moins 10 caractères'),
  message: z.string().optional(),
  requestedDate: z.string().optional(),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
