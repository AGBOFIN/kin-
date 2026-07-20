'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { testimonySchema, type TestimonyInput } from '@/lib/validations/testimony';

export async function getTestimonies(includeUnpublished = false) {
  try {
    const testimonies = await prisma.testimony.findMany({
      where: includeUnpublished ? {} : { isPublished: true },
      orderBy: { createdAt: 'desc' },
    });
    return testimonies;
  } catch (error) {
    console.error('Error fetching testimonies:', error);
    return [];
  }
}

export async function getTestimony(id: string) {
  try {
    const testimony = await prisma.testimony.findUnique({
      where: { id },
    });
    return testimony;
  } catch (error) {
    console.error('Error fetching testimony:', error);
    return null;
  }
}

export async function createTestimony(data: TestimonyInput) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const validatedData = testimonySchema.parse(data);

    const testimony = await prisma.testimony.create({
      data: validatedData,
    });

    revalidatePath('/temoignages');
    revalidatePath('/admin/temoignages');
    
    return { success: true, testimony };
  } catch (error) {
    console.error('Error creating testimony:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function updateTestimony(id: string, data: TestimonyInput) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const validatedData = testimonySchema.parse(data);

    const testimony = await prisma.testimony.update({
      where: { id },
      data: validatedData,
    });

    revalidatePath('/temoignages');
    revalidatePath('/admin/temoignages');
    
    return { success: true, testimony };
  } catch (error) {
    console.error('Error updating testimony:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function deleteTestimony(id: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await prisma.testimony.delete({
      where: { id },
    });

    revalidatePath('/temoignages');
    revalidatePath('/admin/temoignages');
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting testimony:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function toggleTestimonyPublication(id: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const testimony = await prisma.testimony.findUnique({
      where: { id },
    });

    if (!testimony) {
      throw new Error('Témoignage non trouvé');
    }

    const updated = await prisma.testimony.update({
      where: { id },
      data: { isPublished: !testimony.isPublished },
    });

    revalidatePath('/temoignages');
    revalidatePath('/admin/temoignages');
    
    return { success: true, testimony: updated };
  } catch (error) {
    console.error('Error toggling testimony publication:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}
