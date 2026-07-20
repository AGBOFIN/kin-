import { getTestimonies } from '@/lib/actions/testimonies';
import { createTestimony, deleteTestimony, toggleTestimonyPublication } from '@/lib/actions/testimonies';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export default async function TestimoniesPage() {
  const testimonies = await getTestimonies(true);

  async function handleCreate(formData: FormData) {
    'use server';
    
    await createTestimony({
      patientName: formData.get('patientName') as string,
      rating: parseInt(formData.get('rating') as string),
      comment: formData.get('comment') as string,
      avatarUrl: formData.get('avatarUrl') as string || undefined,
      isPublished: formData.get('isPublished') === 'true',
    });

    revalidatePath('/admin/temoignages');
    revalidatePath('/temoignages');
  }

  async function handleDelete(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await deleteTestimony(id);
    revalidatePath('/admin/temoignages');
    revalidatePath('/temoignages');
  }

  async function handleToggle(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await toggleTestimonyPublication(id);
    revalidatePath('/admin/temoignages');
    revalidatePath('/temoignages');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Témoignages</h1>
        <p className="text-muted-foreground">Gérez les témoignages de vos patients</p>
      </div>

      {/* Create Form */}
      <Card>
        <CardHeader>
          <CardTitle>Ajouter un témoignage</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patientName">Nom du patient *</Label>
              <Input id="patientName" name="patientName" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Note (1-5) *</Label>
              <Input id="rating" name="rating" type="number" min="1" max="5" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment">Commentaire *</Label>
              <Textarea id="comment" name="comment" rows={4} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="avatarUrl">URL de l&apos;avatar (optionnel)</Label>
              <Input id="avatarUrl" name="avatarUrl" type="url" />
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

      {/* Testimonies List */}
      <Card>
        <CardHeader>
          <CardTitle>Témoignages existants ({testimonies.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {testimonies.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun témoignage créé</p>
          ) : (
            <div className="space-y-4">
              {testimonies.map((testimony) => (
                <div
                  key={testimony.id}
                  className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold">{testimony.patientName}</h3>
                      <Badge variant={testimony.isPublished ? 'default' : 'secondary'}>
                        {testimony.isPublished ? 'Publié' : 'Brouillon'}
                      </Badge>
                      <span className="text-yellow-500">{'★'.repeat(testimony.rating)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{testimony.comment}</p>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <form action={handleToggle}>
                      <input type="hidden" name="id" value={testimony.id} />
                      <Button type="submit" variant="ghost" size="icon">
                        {testimony.isPublished ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </form>
                    <form action={handleDelete}>
                      <input type="hidden" name="id" value={testimony.id} />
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
