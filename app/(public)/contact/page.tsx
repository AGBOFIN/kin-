import { createAppointment } from '@/lib/actions/appointments';
import { AnimatedSection } from '@/components/public/animated-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calendar, Phone, Mail, MapPin } from 'lucide-react';
import { getConfig } from '@/lib/actions/config';
import { revalidatePath } from 'next/cache';

export default async function ContactPage() {
  const config = await getConfig();

  async function handleSubmit(formData: FormData) {
    'use server';
    
    await createAppointment({
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      message: formData.get('message') as string,
      requestedDate: formData.get('requestedDate') as string,
    });

    revalidatePath('/contact');
  }

  return (
    <div className="container py-16 md:py-24">
      <AnimatedSection className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Contact & Rendez-vous</h1>
        <p className="text-lg text-muted-foreground">
          Prenez rendez-vous ou contactez-nous pour toute question
        </p>
      </AnimatedSection>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact Info */}
        <AnimatedSection>
          <Card>
            <CardHeader>
              <CardTitle>Nos Coordonnées</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {config && (
                <>
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">Téléphone</p>
                      <p className="text-muted-foreground">{config.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-muted-foreground">{config.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">Adresse</p>
                      <p className="text-muted-foreground">{config.address}</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">Horaires d&apos;ouverture</p>
                    <p className="whitespace-pre-line text-muted-foreground text-sm">
                      {config?.openingHours}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Contact Form */}
        <AnimatedSection>
          <Card>
            <CardHeader>
              <CardTitle>Demander un Rendez-vous</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nom complet *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    required
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="votre@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    required
                    placeholder="+228 XX XX XX XX"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requestedDate">Date souhaitée</Label>
                  <Input
                    id="requestedDate"
                    name="requestedDate"
                    type="date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Décrivez votre besoin..."
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  <Calendar className="mr-2 h-5 w-5" />
                  Envoyer la demande
                </Button>
              </form>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  );
}
