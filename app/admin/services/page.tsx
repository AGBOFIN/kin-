import { getServices } from '@/lib/actions/services';
import { createService, deleteService } from '@/lib/actions/services';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Edit } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export default async function ServicesPage() {
  const services = await getServices(true);

  async function handleCreate(formData: FormData) {
    'use server';
    
    const imageFile = formData.get('imageFile') as File;
    const hasImage = imageFile && imageFile.size > 0;

    await createService({
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      imageUrl: hasImage ? undefined : (formData.get('imageUrl') as string || undefined),
      displayOrder: parseInt(formData.get('displayOrder') as string) || 0,
      isPublished: formData.get('isPublished') === 'true',
      imageFile: hasImage ? imageFile : undefined,
    });

    revalidatePath('/admin/services');
    revalidatePath('/services');
  }

  async function handleDelete(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await deleteService(id);
    revalidatePath('/admin/services');
    revalidatePath('/services');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Services</h1>
        <p className="text-muted-foreground">Gérez les services proposés par votre cabinet</p>
      </div>

      {/* Create Form */}
      <Card>
        <CardHeader>
          <CardTitle>Ajouter un service</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Titre *</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" name="description" rows={4} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="imageFile">Image</Label>
              <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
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

      {/* Services List */}
      <Card>
        <CardHeader>
          <CardTitle>Services existants ({services.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {services.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun service créé</p>
          ) : (
            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{service.title}</h3>
                      <Badge variant={service.isPublished ? 'default' : 'secondary'}>
                        {service.isPublished ? 'Publié' : 'Brouillon'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <form action={handleDelete}>
                      <input type="hidden" name="id" value={service.id} />
                      <Button type="submit" variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </form>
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
