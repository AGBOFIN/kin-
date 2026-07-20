import { getTestimonies } from '@/lib/actions/testimonies';
import { AnimatedSection, AnimatedCard } from '@/components/public/animated-section';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import Image from 'next/image';

export default async function TestimoniesPage() {
  const testimonies = await getTestimonies();

  return (
    <div className="container py-16 md:py-24">
      <AnimatedSection className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Témoignages</h1>
        <p className="text-lg text-muted-foreground">
          Ce que nos patients disent de nous
        </p>
      </AnimatedSection>

      {testimonies.length === 0 ? (
        <div className="text-center text-muted-foreground">
          Aucun témoignage disponible pour le moment.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {testimonies.map((testimony, index) => (
            <AnimatedCard key={testimony.id} delay={index * 0.1}>
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center space-x-1">
                    {[...Array(testimony.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="mb-4 text-muted-foreground">
                    &ldquo;{testimony.comment}&rdquo;
                  </p>
                  <div className="flex items-center space-x-3">
                    {testimony.avatarUrl && (
                      <div className="relative h-10 w-10 overflow-hidden rounded-full">
                        <Image
                          src={testimony.avatarUrl}
                          alt={testimony.patientName}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="font-semibold">{testimony.patientName}</p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      )}
    </div>
  );
}
