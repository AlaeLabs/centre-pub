# Centre Pub — Agence de Publication & Impression

Application web complete pour une agence de publication et impression au Maroc. Plateforme de demandes de services avec authentification, roles (Client/Admin), et gestion complete du cycle de vie des commandes.

## Stack technique

- **Frontend:** React 18 + Vite, Tailwind CSS, Lucide React, React Router v6
- **Backend/DB:** Supabase (Auth + Postgres + RLS + Storage)
- **Graphiques:** Recharts
- **Notifications:** React Hot Toast
- **Hebergement cible:** Vercel / Netlify (free tier)

## Setup rapide

### 1. Creer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com) et creez un nouveau projet
2. Notez l'**URL du projet** et la **cle anon** (Settings > API)

### 2. Configurer la base de donnees

Dans le SQL Editor de Supabase, copiez-collez le contenu de `supabase/schema.sql` et executez-le. Cela cree:
- La table `profiles` avec trigger automatique a l'inscription
- Les tables `services`, `requests`, `portfolio`
- Toutes les politiques RLS pour la securite par role
- Les donnees de test (services + portfolio)

### 3. Creer le compte admin

1. Allez dans **Authentication > Users** dans Supabase
2. Cliquez "Add user" et creez un compte avec:
   - Email: `admin@centrepub.ma`
   - Mot de passe: `admin123`
3. Puis executez ce SQL pour definir le role admin:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'admin@centrepub.ma';
```

### 4. Configurer l'environnement

Copiez `.env.example` en `.env` et remplissez vos cles:
```
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anon
VITE_WHATSAPP_NUMBER=212600000000
```

### 5. Installer et lancer

```bash
npm install
npm run dev
```

L'app tourne sur `http://localhost:5173`.

## Structure du projet

```
centre-pub/
├── src/
│   ├── components/
│   │   ├── layout/     (Navbar, Footer, Sidebar, DashboardLayout)
│   │   └── ui/         (LoadingSpinner, StatusBadge, Skeleton, WhatsAppButton)
│   ├── pages/
│   │   ├── auth/       (LoginPage, SignupPage, ForgotPasswordPage)
│   │   ├── client/     (Dashboard, NewRequest, History, Detail, Profile)
│   │   ├── admin/      (Dashboard, Requests, RequestDetail, Services, Portfolio)
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ServicesPage.jsx
│   ├── context/        (AuthContext)
│   ├── hooks/
│   ├── lib/            (supabaseClient.js)
│   ├── App.jsx
│   └── main.jsx
├── supabase/
│   └── schema.sql      (Schema + RLS + Seed data)
├── .env.example
└── README.md
```

## Fonctionnalites

### Authentification
- Inscription avec verification OTP (email ou telephone marocain +212)
- Connexion par email+MDP ou telephone+MDP
- Reinitialisation du mot de passe par email
- Roles Client/Admin geres par RLS (pas juste le frontend)

### Espace Client
- Tableau de bord avec statistiques
- Flux de demande en 4 etapes: Service -> Details -> Date -> Confirmation
- Historique des demandes avec filtres et recherche
- Annulation des demandes en attente
- Gestion du profil

### Espace Admin
- Dashboard avec graphiques (Recharts)
- Gestion de toutes les demandes avec changement de statut
- Notes internes par demande
- CRUD complet pour les services
- CRUD pour le portfolio avec upload d'images (Supabase Storage)

### Pages publiques
- Landing page avec services en vedette
- Page services avec filtres par categorie
- Page about avec portfolio filtre + lightbox
- Bouton WhatsApp flottant

## Securite

- Toutes les tables ont des politiques RLS activees
- Les clients ne voient que leurs propres demandes
- Les admins ont acces complet via RLS
- Les cles API ne sont jamais hardcodees (utilisation de .env)
- Le role est verifie coté serveur (Supabase RLS), pas juste masqué dans le UI

## Deployer

### Vercel
```bash
npm run build
# Deploiez le dossier dist/ sur Vercel
```

### Netlify
```bash
npm run build
# Deploiez le dossier dist/ sur Netlify
```

N'oubliez pas de configurer les variables d'environnement sur la plateforme d'hebergement.

## Licence

Projet educatif — College software engineering project.
