'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { configSchema, type ConfigInput } from '@/lib/validations/config';
import { uploadImage } from '@/lib/blob';

export async function getConfig() {
  try {
    const config = await prisma.clinicConfig.findFirst({
      where: { id: 'default' },
    });
    return config;
  } catch (error) {
    console.error('Error fetching config:', error);
    return null;
  }
}

export async function updateConfig(data: ConfigInput & { profileImageFile?: File }) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    let profileImageUrl = data.profileImageUrl;

    if (data.profileImageFile) {
      const validation = await import('@/lib/blob').then(m => m.validateImageFile(data.profileImageFile!));
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      profileImageUrl = await uploadImage(data.profileImageFile, 'profile');
    }

    const validatedData = configSchema.parse({
      ...data,
      profileImageUrl,
    });

    const config = await prisma.clinicConfig.upsert({
      where: { id: 'default' },
      update: validatedData,
      create: {
        id: 'default',
        ...validatedData,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/configuration');
    
    return { success: true, config };
  } catch (error) {
    console.error('Error updating config:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}
