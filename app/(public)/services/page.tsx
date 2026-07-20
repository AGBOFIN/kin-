import { getServices } from '@/lib/actions/services';
import { AnimatedSection, AnimatedCard } from '@/components/public/animated-section';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="container py-16 md:py-24">
      <AnimatedSection className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Nos Services</h1>
        <p className="text-lg text-muted-foreground">
          Des solutions de rééducation adaptées à vos besoins
        </p>
      </AnimatedSection>

      {services.length === 0 ? (
        <div className="text-center text-muted-foreground">
          Aucun service disponible pour le moment.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedCard key={service.id} delay={index * 0.1}>
              <Card className="h-full overflow-hidden">
                {service.imageUrl && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      )}
    </div>
  );
}
