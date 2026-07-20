import { getGallery } from '@/lib/actions/gallery';
import { createGalleryItem, deleteGalleryItem } from '@/lib/actions/gallery';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2 } from 'lucide-react';
import { revalidatePath } from 'next/cache';
import Image from 'next/image';

export default async function GalleryPage() {
  const gallery = await getGallery(true);

  async function handleCreate(formData: FormData) {
    'use server';
    
    const imageFile = formData.get('imageFile') as File;
    if (!imageFile || imageFile.size === 0) {
      throw new Error('Image requise');
    }

    await createGalleryItem({
      imageUrl: '',
      caption: formData.get('caption') as string || undefined,
      displayOrder: parseInt(formData.get('displayOrder') as string) || 0,
      isPublished: formData.get('isPublished') === 'true',
      imageFile,
    });

    revalidatePath('/admin/galerie');
    revalidatePath('/galerie');
  }

  async function handleDelete(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await deleteGalleryItem(id);
    revalidatePath('/admin/galerie');
    revalidatePath('/galerie');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Galerie</h1>
        <p className="text-muted-foreground">Gérez les images de votre galerie</p>
      </div>

      {/* Create Form */}
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une image</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="imageFile">Image *</Label>
              <Input id="imageFile" name="imageFile" type="file" accept="image/*" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="caption">Légende</Label>
              <Input id="caption" name="caption" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="displayOrder">Ordre d&apos;affichage</Label>
              <Input id="displayOrder" name="displayOrder" type="number" defaultValue="0" />
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="isPublished" name="isPublished" value="true" className="rounded" />
              <Label htmlFor="isPublished">Publier</Label>
            </div>
            <Button type="submit">
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Gallery Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Images existantes ({gallery.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {gallery.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune image dans la galerie</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <div key={item.id} className="relative group">
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={item.imageUrl}
                      alt={item.caption || 'Galerie'}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <form action={handleDelete}>
                        <input type="hidden" name="id" value={item.id} />
                        <Button type="submit" variant="destructive" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </div>
                  <div className="mt-2">
                    {item.caption && (
                      <p className="text-sm text-muted-foreground">{item.caption}</p>
                    )}
                    <Badge variant={item.isPublished ? 'default' : 'secondary'} className="mt-1">
                      {item.isPublished ? 'Publié' : 'Brouillon'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
