'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { gallerySchema, type GalleryInput } from '@/lib/validations/gallery';
import { uploadImage } from '@/lib/blob';

export async function getGallery(includeUnpublished = false) {
  try {
    const gallery = await prisma.gallery.findMany({
      where: includeUnpublished ? {} : { isPublished: true },
      orderBy: { displayOrder: 'asc' },
    });
    return gallery;
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return [];
  }
}

export async function getGalleryItem(id: string) {
  try {
    const item = await prisma.gallery.findUnique({
      where: { id },
    });
    return item;
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    return null;
  }
}

export async function createGalleryItem(data: GalleryInput & { imageFile: File }) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const validation = await import('@/lib/blob').then(m => m.validateImageFile(data.imageFile));
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const imageUrl = await uploadImage(data.imageFile, 'gallery');

    const validatedData = gallerySchema.parse({
      ...data,
      imageUrl,
    });

    const item = await prisma.gallery.create({
      data: validatedData,
    });

    revalidatePath('/galerie');
    revalidatePath('/admin/galerie');
    
    return { success: true, item };
  } catch (error) {
    console.error('Error creating gallery item:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function updateGalleryItem(id: string, data: GalleryInput & { imageFile?: File }) {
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
      imageUrl = await uploadImage(data.imageFile, 'gallery');
    }

    const validatedData = gallerySchema.parse({
      ...data,
      imageUrl,
    });

    const item = await prisma.gallery.update({
      where: { id },
      data: validatedData,
    });

    revalidatePath('/galerie');
    revalidatePath('/admin/galerie');
    
    return { success: true, item };
  } catch (error) {
    console.error('Error updating gallery item:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function deleteGalleryItem(id: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await prisma.gallery.delete({
      where: { id },
    });

    revalidatePath('/galerie');
    revalidatePath('/admin/galerie');
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function reorderGallery(ids: string[]) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await Promise.all(
      ids.map((id, index) =>
        prisma.gallery.update({
          where: { id },
          data: { displayOrder: index },
        })
      )
    );

    revalidatePath('/galerie');
    revalidatePath('/admin/galerie');
    
    return { success: true };
  } catch (error) {
    console.error('Error reordering gallery:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}
