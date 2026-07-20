import { put } from '@vercel/blob';

export async function uploadImage(file: File, folder: string = 'uploads'): Promise<string> {
  try {
    const blob = await put(`${folder}/${Date.now()}-${file.name}`, file, {
      access: 'public',
    });
    return blob.url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw new Error('Failed to upload image');
  }
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Type de fichier non supporté. Utilisez JPEG, PNG, WebP ou GIF.' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'L\'image ne doit pas dépasser 5MB.' };
  }

  return { valid: true };
}
