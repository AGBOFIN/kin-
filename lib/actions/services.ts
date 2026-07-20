'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { serviceSchema, type ServiceInput } from '@/lib/validations/service';
import { uploadImage } from '@/lib/blob';

export async function getServices(includeUnpublished = false) {
  try {
    const services = await prisma.service.findMany({
      where: includeUnpublished ? {} : { isPublished: true },
      orderBy: { displayOrder: 'asc' },
    });
    return services;
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

export async function getService(id: string) {
  try {
    const service = await prisma.service.findUnique({
      where: { id },
    });
    return service;
  } catch (error) {
    console.error('Error fetching service:', error);
    return null;
  }
}

export async function createService(data: ServiceInput & { imageFile?: File }) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    let imageUrl = data.imageUrl;

    if (data.imageFile) {
      const validation = await import('@/lib/blob').then(m => m.validateImageFile(data.imageFile!));
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      imageUrl = await uploadImage(data.imageFile, 'services');
    }

    const validatedData = serviceSchema.parse({
      ...data,
      imageUrl,
    });

    const service = await prisma.service.create({
      data: validatedData,
    });

    revalidatePath('/services');
    revalidatePath('/admin/services');
    
    return { success: true, service };
  } catch (error) {
    console.error('Error creating service:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function updateService(id: string, data: ServiceInput & { imageFile?: File }) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    let imageUrl = data.imageUrl;

    if (data.imageFile) {
      const validation = await import('@/lib/blob').then(m => m.validateImageFile(data.imageFile!));
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      imageUrl = await uploadImage(data.imageFile, 'services');
    }

    const validatedData = serviceSchema.parse({
      ...data,
      imageUrl,
    });

    const service = await prisma.service.update({
      where: { id },
      data: validatedData,
    });

    revalidatePath('/services');
    revalidatePath('/admin/services');
    
    return { success: true, service };
  } catch (error) {
    console.error('Error updating service:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function deleteService(id: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await prisma.service.delete({
      where: { id },
    });

    revalidatePath('/services');
    revalidatePath('/admin/services');
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting service:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function reorderServices(ids: string[]) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await Promise.all(
      ids.map((id, index) =>
        prisma.service.update({
          where: { id },
          data: { displayOrder: index },
        })
      )
    );

    revalidatePath('/services');
    revalidatePath('/admin/services');
    
    return { success: true };
  } catch (error) {
    console.error('Error reordering services:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}
