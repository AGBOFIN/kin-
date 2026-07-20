import { getGallery } from '@/lib/actions/gallery';
import { AnimatedSection, AnimatedCard } from '@/components/public/animated-section';
import Image from 'next/image';

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <div className="container py-16 md:py-24">
      <AnimatedSection className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Notre Galerie</h1>
        <p className="text-lg text-muted-foreground">
          Découvrez nos installations et notre environnement
        </p>
      </AnimatedSection>

      {gallery.length === 0 ? (
        <div className="text-center text-muted-foreground">
          Aucune image disponible pour le moment.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <AnimatedCard key={item.id} delay={index * 0.1} className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={item.imageUrl}
                alt={item.caption || 'Galerie'}
                fill
                className="object-cover transition-transform hover:scale-110"
              />
              {item.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-sm text-white">{item.caption}</p>
                </div>
              )}
            </AnimatedCard>
          ))}
        </div>
      )}
    </div>
  );
}
