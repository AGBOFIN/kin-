import { getConfig } from '@/lib/actions/config';
import { updateConfig } from '@/lib/actions/config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function ConfigurationPage() {
  const config = await getConfig();

  async function handleSubmit(formData: FormData) {
    'use server';
    
    const profileImageFile = formData.get('profileImageFile') as File;
    const hasImage = profileImageFile && profileImageFile.size > 0;

    await updateConfig({
      clinicName: formData.get('clinicName') as string,
      practitionerName: formData.get('practitionerName') as string,
      practitionerBio: formData.get('practitionerBio') as string,
      qualification: formData.get('qualification') as string,
      trainingInstitution: formData.get('trainingInstitution') as string,
      profileImageUrl: formData.get('profileImageUrl') as string,
      heroTitle: formData.get('heroTitle') as string,
      heroSubtitle: formData.get('heroSubtitle') as string,
      yearsExperience: parseInt(formData.get('yearsExperience') as string),
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      address: formData.get('address') as string,
      openingHours: formData.get('openingHours') as string,
      facebookUrl: formData.get('facebookUrl') as string || '',
      instagramUrl: formData.get('instagramUrl') as string || '',
      whatsappUrl: formData.get('whatsappUrl') as string || '',
      profileImageFile: hasImage ? profileImageFile : undefined,
    });

    revalidatePath('/admin/configuration');
    revalidatePath('/');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configuration du Cabinet</h1>
        <p className="text-muted-foreground">Modifiez les informations de votre cabinet</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations générales</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="clinicName">Nom du cabinet *</Label>
                <Input
                  id="clinicName"
                  name="clinicName"
                  defaultValue={config?.clinicName}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="practitionerName">Nom du praticien *</Label>
                <Input
                  id="practitionerName"
                  name="practitionerName"
                  defaultValue={config?.practitionerName}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="practitionerBio">Biographie du praticien *</Label>
              <Textarea
                id="practitionerBio"
                name="practitionerBio"
                defaultValue={config?.practitionerBio}
                rows={4}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification *</Label>
                <Input
                  id="qualification"
                  name="qualification"
                  defaultValue={config?.qualification}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="trainingInstitution">Institution de formation *</Label>
                <Input
                  id="trainingInstitution"
                  name="trainingInstitution"
                  defaultValue={config?.trainingInstitution}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profileImageFile">Photo du praticien</Label>
              <Input
                id="profileImageFile"
                name="profileImageFile"
                type="file"
                accept="image/*"
              />
              {config?.profileImageUrl && (
                <p className="text-sm text-muted-foreground">
                  Image actuelle: {config.profileImageUrl}
                </p>
              )}
              <input type="hidden" name="profileImageUrl" value={config?.profileImageUrl || ''} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="heroTitle">Titre Hero *</Label>
              <Input
                id="heroTitle"
                name="heroTitle"
                defaultValue={config?.heroTitle}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="heroSubtitle">Sous-titre Hero *</Label>
              <Textarea
                id="heroSubtitle"
                name="heroSubtitle"
                defaultValue={config?.heroSubtitle}
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="yearsExperience">Années d&apos;expérience *</Label>
              <Input
                id="yearsExperience"
                name="yearsExperience"
                type="number"
                defaultValue={config?.yearsExperience}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  name="phone"
                  defaultValue={config?.phone}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={config?.email}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Adresse *</Label>
              <Input
                id="address"
                name="address"
                defaultValue={config?.address}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="openingHours">Horaires d&apos;ouverture *</Label>
              <Textarea
                id="openingHours"
                name="openingHours"
                defaultValue={config?.openingHours}
                rows={4}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="facebookUrl">Facebook URL</Label>
                <Input
                  id="facebookUrl"
                  name="facebookUrl"
                  defaultValue={config?.facebookUrl || ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagramUrl">Instagram URL</Label>
                <Input
                  id="instagramUrl"
                  name="instagramUrl"
                  defaultValue={config?.instagramUrl || ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsappUrl">WhatsApp URL</Label>
                <Input
                  id="whatsappUrl"
                  name="whatsappUrl"
                  defaultValue={config?.whatsappUrl || ''}
                />
              </div>
            </div>

            <Button type="submit" size="lg">
              Enregistrer les modifications
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
