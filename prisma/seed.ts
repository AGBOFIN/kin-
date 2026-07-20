import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hash du mot de passe admin
  const passwordHash = await bcrypt.hash('AdminRehab2026!', 10);

  // Créer l'utilisateur admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@rehabconnect.tg' },
    update: {},
    create: {
      email: 'admin@rehabconnect.tg',
      name: 'Administrateur',
      passwordHash,
      role: 'ADMIN', // Corrigé ici : chaîne de caractères brute
    },
  });

  // Créer la configuration du cabinet
  const config = await prisma.clinicConfig.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      clinicName: 'RehabConnect',
      practitionerName: 'NYADJO YAO RAYMOND',
      practitionerBio: 'Kinésithérapeute passionné par la réadaptation fonctionnelle et la rééducation sportive. Je m\'engage à accompagner chaque patient vers une récupération optimale avec un suivi personnalisé et des techniques modernes.',
      qualification: 'Licence professionnelle en sciences de la santé, mention Réadaptation',
      trainingInstitution: 'École Nationale des Auxiliaires Médicaux (E.N.A.M.)',
      profileImageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
      heroTitle: 'Votre Santé, Notre Priorité',
      heroSubtitle: 'Cabinet de kinésithérapie professionnel spécialisé dans la réadaptation et la rééducation. Une approche personnalisée pour votre bien-être.',
      yearsExperience: 3,
      phone: '+228 90 00 00 00',
      email: 'contact@rehabconnect.tg',
      address: 'Lomé, Togo',
      openingHours: 'Lundi - Vendredi: 8h00 - 18h00\nSamedi: 8h00 - 12h00\nDimanche: Fermé',
      facebookUrl: 'https://facebook.com/rehabconnect',
      instagramUrl: 'https://instagram.com/rehabconnect',
      whatsappUrl: 'https://wa.me/22890000000',
    },
  });

  // Créer des services exemples
  const services = await Promise.all([
    prisma.service.upsert({
      where: { id: 'service-1' },
      update: {},
      create: {
        id: 'service-1',
        title: 'Rééducation Fonctionnelle',
        description: 'Programme de rééducation personnalisé pour récupérer vos capacités motrices après une blessure ou une opération.',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
        displayOrder: 1,
        isPublished: true,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-2' },
      update: {},
      create: {
        id: 'service-2',
        title: 'Massothérapie',
        description: 'Techniques de massage thérapeutique pour soulager les douleurs musculaires et améliorer la circulation.',
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop',
        displayOrder: 2,
        isPublished: true,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-3' },
      update: {},
      create: {
        id: 'service-3',
        title: 'Rééducation Sportive',
        description: 'Accompagnement spécialisé pour les sportifs : préparation, récupération et rééducation après blessure.',
        imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
        displayOrder: 3,
        isPublished: true,
      },
    }),
  ]);

  // Créer des témoignages exemples
  const testimonies = await Promise.all([
    prisma.testimony.upsert({
      where: { id: 'testimony-1' },
      update: {},
      create: {
        id: 'testimony-1',
        patientName: 'Marie K.',
        rating: 5,
        comment: 'Excellent professionnel ! Grâce à sa rééducation, j\'ai retrouvé mobilité et confiance après mon accident.',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        isPublished: true,
      },
    }),
    prisma.testimony.upsert({
      where: { id: 'testimony-2' },
      update: {},
      create: {
        id: 'testimony-2',
        patientName: 'Jean-Pierre M.',
        rating: 5,
        comment: 'Un suivi personnalisé et des résultats visibles dès les premières séances. Je recommande vivement !',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        isPublished: true,
      },
    }),
  ]);

  // Créer des images galerie exemples
  const galleryItems = await Promise.all([
    prisma.gallery.upsert({
      where: { id: 'gallery-1' },
      update: {},
      create: {
        id: 'gallery-1',
        imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
        caption: 'Salle de rééducation équipée',
        displayOrder: 1,
        isPublished: true,
      },
    }),
    prisma.gallery.upsert({
      where: { id: 'gallery-2' },
      update: {},
      create: {
        id: 'gallery-2',
        imageUrl: 'https://images.unsplash.com/photo-1589363368928-2746e2a5983e?w=600&h=400&fit=crop',
        caption: 'Matériel de rééducation moderne',
        displayOrder: 2,
        isPublished: true,
      },
    }),
  ]);

  console.log('Seed completed successfully!');
  console.log('Admin user: admin@rehabconnect.tg / AdminRehab2026!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });