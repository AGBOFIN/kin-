# RehabConnect - Cabinet de Kinésithérapie

Application web professionnelle et premium pour le cabinet de kinésithérapie RehabConnect, développée sous l'entité Moses Empire.

## 🎯 Objectif

Le kinésithérapeute peut mettre à jour l'intégralité du contenu public depuis un espace administrateur sécurisé, sans modifier le code ni les fichiers source. Tout le contenu métier affiché sur les pages publiques provient de la base de données.

## 🛠 Stack Technologique

- **Framework** : Next.js 15 avec App Router
- **Langage** : TypeScript strict
- **Styling** : Tailwind CSS + Shadcn UI
- **Animations** : Framer Motion
- **ORM** : Prisma avec SQLite
- **Authentification** : NextAuth.js v5 (Credentials strategy)
- **Stockage** : Vercel Blob pour les images
- **Validation** : Zod côté serveur
- **Mutations** : Server Actions sécurisées

## 📋 Prérequis

- Node.js 20+ 
- Compte Vercel (optionnel, pour le stockage Blob et le déploiement)

## 🚀 Installation

### 1. Cloner le projet

```bash
cd "c:\Users\Moses\Desktop\Kiné"
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configuration des variables d'environnement

Créez un fichier `.env` à la racine du projet en vous basant sur `.env.example` :

```env
# Database
DATABASE_URL="file:./dev.db"

# Auth.js (NextAuth v5)
AUTH_SECRET="votre-secret-key-ici"

# Vercel Blob
BLOB_READ_WRITE_TOKEN="votre-vercel-blob-token-ici"
```

#### Configuration de la base de données SQLite

Le projet utilise SQLite par défaut avec un fichier local `dev.db`. Aucune configuration supplémentaire n'est nécessaire.

#### Configuration de Vercel Blob

1. Allez sur [vercel.com/storage/blob](https://vercel.com/storage/blob)
2. Créez un nouveau store Blob
3. Récupérez le `BLOB_READ_WRITE_TOKEN` dans les settings
4. Copiez-le dans votre `.env`

### 4. Initialiser Prisma

```bash
# Générer le client Prisma
npx prisma generate

# Pousser le schéma vers la base de données SQLite
npx prisma db push

# Peupler la base de données avec les données initiales
npx prisma db seed
```

### 5. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🔐 Identifiants Admin par défaut

- **Email** : admin@rehabconnect.tg
- **Mot de passe** : AdminRehab2026!

⚠️ **Important** : Changez ces identifiants après la première connexion !

## 📁 Structure du Projet

```
rehabconnect/
├── app/
│   ├── (public)/              # Pages publiques
│   │   ├── page.tsx           # Homepage
│   │   ├── services/          # Services
│   │   ├── galerie/           # Galerie
│   │   ├── temoignages/       # Témoignages
│   │   └── contact/           # Contact/Rendez-vous
│   ├── admin/                 # Pages admin sécurisées
│   │   ├── layout.tsx         # Layout admin
│   │   ├── dashboard/         # Dashboard
│   │   ├── configuration/     # Configuration cabinet
│   │   ├── services/          # CRUD Services
│   │   ├── galerie/           # CRUD Galerie
│   │   ├── temoignages/       # CRUD Témoignages
│   │   └── rendez-vous/       # Gestion RDV
│   ├── api/auth/[...nextauth]/ # NextAuth API
│   ├── login/                 # Page de connexion
│   ├── layout.tsx             # Layout racine
│   └── globals.css            # Styles globaux
├── components/
│   ├── ui/                    # Composants Shadcn UI
│   ├── shared/                # Composants partagés (Navigation, Footer)
│   ├── public/                # Composants pages publiques
│   └── admin/                 # Composants admin
├── lib/
│   ├── prisma.ts              # Client Prisma
│   ├── auth.ts                # Configuration NextAuth
│   ├── blob.ts                # Utilitaires Vercel Blob
│   ├── utils.ts               # Utilitaires (cn, etc.)
│   ├── validations/           # Schémas Zod
│   └── actions/               # Server Actions
├── prisma/
│   ├── schema.prisma          # Schéma de base de données
│   └── seed.ts                # Données initiales
├── middleware.ts             # Middleware de sécurité
├── .env.example              # Exemple variables d'environnement
├── package.json              # Dépendances
├── tsconfig.json             # Configuration TypeScript
├── tailwind.config.ts        # Configuration Tailwind
└── README.md                 # Ce fichier
```

## 🗄️ Modèles de Données

### User
Utilisateurs du système avec rôle ADMIN ou USER

### ClinicConfig
Configuration singleton du cabinet (nom, praticien, horaires, etc.)

### Service
Services proposés par le cabinet avec image et ordre d'affichage

### Testimony
Témoignages patients avec note et avatar optionnel

### Appointment
Demandes de rendez-vous avec statut (PENDING, CONFIRMED, CANCELLED, COMPLETED)

### Gallery
Images de la galerie avec légende et ordre d'affichage

## 🔧 Commandes Utiles

```bash
# Développement
npm run dev              # Lancer le serveur de développement
npm run build            # Compiler pour production
npm run start            # Lancer le serveur de production
npm run lint             # Linter ESLint

# Prisma
npx prisma studio        # Ouvrir Prisma Studio (GUI)
npx prisma generate      # Régénérer le client Prisma
npx prisma migrate dev   # Créer une nouvelle migration
npx prisma db seed       # Peupler la base de données
npx prisma db push       # Pousser le schéma sans migration
```

## 🎨 Pages Publiques

### `/` - Accueil
- Hero section dynamique
- Présentation du praticien
- Statistiques (années d'expérience)
- Aperçu services, galerie, témoignages
- CTA prise de rendez-vous

### `/services` - Services
- Liste dynamique des services publiés
- Cartes avec image, titre, description

### `/galerie` - Galerie
- Grille responsive d'images
- Légendes optionnelles

### `/temoignages` - Témoignages
- Liste des témoignages publiés
- Affichage rating étoiles

### `/contact` - Contact
- Formulaire de demande de rendez-vous
- Enregistrement en base via Server Action
- Validation Zod
- États visuels (succès/erreur)

## 🔒 Administration (`/admin/*`)

### `/admin/dashboard` - Dashboard
- Indicateurs (RDV en attente, total services, témoignages)
- Historique derniers rendez-vous

### `/admin/configuration` - Configuration
- Formulaire complet ClinicConfig
- Upload photo praticien (Vercel Blob)
- revalidatePath pour rafraîchissement cache

### `/admin/services` - Services
- CRUD complet
- Upload image par service
- Gestion ordre d'affichage
- Toggle publication

### `/admin/galerie` - Galerie
- CRUD complet
- Upload images
- Gestion ordre et légendes
- Toggle publication

### `/admin/temoignages` - Témoignages
- CRUD complet
- Gestion publication
- Avatar optionnel

### `/admin/rendez-vous` - Rendez-vous
- Liste avec filtres par statut
- Actions : CONFIRMED, CANCELLED, COMPLETED

## 🔐 Sécurité

- **Middleware** : Protection des routes `/admin/*` avec vérification session et rôle ADMIN
- **Server Actions** : Vérification rôle ADMIN côté serveur pour toutes les mutations
- **NextAuth.js v5** : Authentification sécurisée with Credentials strategy
- **Validation Zod** : Validation des données côté serveur avant écriture en base
- **Password Hashing** : bcryptjs pour le hashage des mots de passe

## 🚀 Déploiement sur Vercel

### 1. Préparer le projet

```bash
# Compiler le projet
npm run build
```

### 2. Configurer Vercel

1. Créez un nouveau projet sur [vercel.com](https://vercel.com)
2. Connectez votre repository GitHub
3. Configurez les variables d'environnement dans les settings Vercel :
   - `DATABASE_URL`
   - `AUTH_SECRET`
   - `BLOB_READ_WRITE_TOKEN`

### 3. Déployer

Vercel déploiera automatiquement à chaque push sur la branche principale.

### 4. Base de données en production

Pour la production, vous pouvez migrer vers PostgreSQL en utilisant un service cloud comme :
- **Supabase** (recommandé, gratuit)
- **Neon** (gratuit)
- **Railway**
- **Vercel Postgres**

Pour migrer, modifiez `DATABASE_URL` dans les variables d'environnement et mettez à jour `prisma/schema.prisma` pour utiliser PostgreSQL.

### 5. Stockage Blob en production

Vercel Blob est déjà configuré. Assurez-vous d'avoir ajouté le `BLOB_READ_WRITE_TOKEN` dans les variables d'environnement Vercel.

## 📝 Personnalisation

### Couleurs

Modifiez les couleurs dans `app/globals.css` dans les variables CSS `--primary`, `--secondary`, etc.

### Contenu initial

Modifiez `prisma/seed.ts` pour changer les données initiales (services, témoignages, configuration).

### Composants UI

Les composants Shadcn UI sont dans `components/ui/`. Vous pouvez les personnaliser selon vos besoins.

## 🐛 Dépannage

### Erreur "Cannot find module"
```bash
npm install
```

### Erreur de connexion Prisma
Vérifiez votre `DATABASE_URL` dans `.env`

### Erreur NextAuth
Vérifiez `AUTH_SECRET` dans `.env`

### Upload d'image échoue
Vérifiez que `BLOB_READ_WRITE_TOKEN` est correctement configuré

## 📄 Licence

Ce projet a été développé pour Moses Empire - RehabConnect.

## 👤 Auteur

Développé par Moses Empire pour RehabConnect.

---

**Note** : Cette application est conçue pour être facilement maintenable et extensible. N'hésitez pas à ajouter de nouvelles fonctionnalités selon vos besoins.
