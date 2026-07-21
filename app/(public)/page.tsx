import { getConfig } from '@/lib/actions/config';
import { getServices } from '@/lib/actions/services';
import { getTestimonies } from '@/lib/actions/testimonies';
import { getGallery } from '@/lib/actions/gallery';
import { AnimatedSection, AnimatedCard, HeroAnimated } from '@/components/public/animated-section';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Calendar, Award, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default async function HomePage() {
  const [config, services, testimonies, gallery] = await Promise.all([
    getConfig(),
    getServices(),
    getTestimonies(),
    getGallery(),
  ]);

  // Provide default values if config is missing to prevent blocking
  const defaultConfig = {
    heroTitle: "RehabConnect",
    heroSubtitle: "Cabinet de kinésithérapie professionnel",
    practitionerName: "Votre Praticien",
    practitionerBio: "Bienvenue dans notre cabinet de kinésithérapie. Nous sommes dédiés à votre rétablissement et à votre bien-être.",
    qualification: "Kinésithérapeute",
    trainingInstitution: "Formation professionnelle",
  };

  const safeConfig = config || defaultConfig;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden py-20 md:py-32">
        <Image
          src="https://res.cloudinary.com/g36grm5h/image/upload/v1784573089/jpg_1_n0bisa.jpg" 
          alt="Cabinet de kinésithérapie"
          fill
          className="absolute inset-0 object-cover opacity-30"
          priority
        />
        <div className="container relative z-10">
          <HeroAnimated className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">{safeConfig.heroTitle}</h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">{safeConfig.heroSubtitle}</p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full">
                <Calendar className="mr-2 h-5 w-5" />
                Prendre Rendez-vous
              </Button>
            </Link>
          </HeroAnimated>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2">
            <AnimatedSection x={-20}>
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src="https://res.cloudinary.com/g36grm5h/image/upload/f_auto,q_auto/WhatsApp_Image_2026-07-20_at_17.58.18_q0sxfa"
                  alt={safeConfig.practitionerName}
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection x={20} className="flex flex-col justify-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">À Propos de {safeConfig.practitionerName}</h2>
              <p className="mb-4 text-lg text-muted-foreground">{safeConfig.practitionerBio}</p>
              <div className="space-y-2">
                <p className="font-semibold">{safeConfig.qualification}</p>
                <p className="text-muted-foreground">{safeConfig.trainingInstitution}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="mb-12 text-center text-3xl font-bold">Nos Services</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service, index) => {
              const images = [
                "https://res.cloudinary.com/g36grm5h/image/upload/v1784573089/jpg_1_n0bisa.jpg",
                "https://res.cloudinary.com/g36grm5h/image/upload/v1784573226/Former_TV_Host_Reveals_10-Year_Battle_With_Rare__sfeowg.jpg",
                "https://res.cloudinary.com/g36grm5h/image/upload/v1784573434/In_the_Orthotics_Prosthetics_program_patient_models_play_a_critical_role__Students_fine-tune_clinical_skills_in_the_areas_of_evaluation_assessment_and_measurement_shape_capture_as_well_as_learn_how_to_fit_custom_orthot_s8n5ra.jpg"
              ];
              return (
                <AnimatedCard key={service.id} delay={index * 0.1}>
                  <Card className="h-full overflow-hidden">
                    <div className="relative h-48 w-full">
                      <Image src={images[index]} alt={service.title} fill className="object-cover" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                      <p className="text-muted-foreground line-clamp-3">{service.description}</p>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container text-center">
          <h2 className="mb-12 text-3xl font-bold">Notre Cabinet</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <AnimatedCard key={i} delay={i * 0.1} scale className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="https://res.cloudinary.com/g36grm5h/image/upload/v1784574348/jpg_2_bofnky.jpg"
                  alt="Galerie du cabinet"
                  fill
                  className="object-cover transition-transform hover:scale-110"
                />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}