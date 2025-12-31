# 🎓 AEMIA - Site Web Officiel

> Association des Étudiants en Mathématiques et Informatique d'Antananarivo

[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel)](https://vercel.com/)

Site web moderne et complet pour la gestion de l'AEMIA, incluant un panneau d'administration, un blog avec support LaTeX, et une gestion complète des membres.

---

## 📖 Table des Matières

- [🌟 Fonctionnalités](#-fonctionnalités)
- [🛠️ Technologies](#️-technologies)
- [🚀 Installation](#-installation)
- [📁 Structure du Projet](#-structure-du-projet)
- [🔐 Configuration](#-configuration)
- [👨‍💻 Développement](#-développement)
- [🎯 Utilisation](#-utilisation)
- [📊 Panneau Admin](#-panneau-admin)
- [🔄 Déploiement](#-déploiement)
- [🤝 Contribution](#-contribution)
- [📞 Support](#-support)
- [📜 Licence](#-licence)

---

## 🌟 Fonctionnalités

### Pages Publiques
- ✅ **Accueil** - Présentation avec statistiques et missions
- ✅ **À propos** - Histoire, objectifs et équipe
- ✅ **Activités** - Liste des événements et activités
- ✅ **Blog** - Articles avec support Markdown et LaTeX
- ✅ **Ressources** - Bibliothèque de documents pédagogiques
- ✅ **Contact** - Formulaire de contact fonctionnel

### Fonctionnalités Techniques
- 🌓 **Mode Dark/Light** - Thème persistant
- 📱 **PWA** - Installable et mode offline
- 🔐 **Authentification** - Inscription/Connexion avec rôles
- 🔍 **Recherche** - Filtres sur blog et ressources
- ⚡ **Performance** - Optimisé pour le web
- 📐 **LaTeX** - Support des formules mathématiques

### Panneau Administration
- 📊 **Dashboard** - Vue d'ensemble avec statistiques
- 👥 **Gestion Utilisateurs** - CRUD complet des membres
- 📝 **Gestion Blog** - Éditeur Markdown avec preview
- 📧 **Messages** - Consultation des messages de contact
- 🎫 **Demandes d'inscription** - Validation des nouveaux membres

---

## 🛠️ Technologies

### Frontend
- **Framework** : Vue 3 (Composition API)
- **Build Tool** : Vite
- **Styling** : Tailwind CSS v3
- **State Management** : Pinia
- **Routing** : Vue Router
- **PWA** : Vite PWA Plugin

### Backend
- **BaaS** : Supabase
- **Database** : PostgreSQL
- **Auth** : Supabase Auth
- **Storage** : Supabase Storage (pour futures images)

### Autres
- **Markdown** : marked
- **LaTeX** : KaTeX
- **Hosting** : Vercel
- **Version Control** : GitHub

---

## 🚀 Installation

### Prérequis
- Node.js 18+ et npm
- Git
- Compte GitHub
- Compte Supabase (gratuit)
- Compte Vercel (gratuit)

### Étapes d'installation

```bash
# 1. Cloner le repository
git clone https://github.com/ryurina/aemia-pwa.git
cd aemia-pwa

# 2. Installer les dépendances
npm install

# 3. Copier le fichier d'environnement
cp .env.example .env

# 4. Configurer les variables d'environnement (voir section Configuration)
nano .env

# 5. Lancer le serveur de développement
npm run dev

# 6. Ouvrir dans le navigateur
# http://localhost:5173
```

---

## 📁 Structure du Projet

```
aemia-pwa/
├── public/                      # Fichiers statiques
│   ├── pwa-192x192.png         # Icônes PWA
│   ├── pwa-512x512.png
│   └── favicon.ico
│
├── src/
│   ├── assets/                  # Ressources (CSS, images)
│   │   └── main.css            # Styles globaux
│   │
│   ├── components/              # Composants réutilisables
│   │   ├── TheHeader.vue       # Header avec navigation
│   │   ├── TheFooter.vue       # Footer
│   │   ├── ThemeToggle.vue     # Bouton Dark/Light
│   │   ├── AuthModal.vue       # Modal de connexion
│   │   └── PwaPrompt.vue       # Prompt d'installation PWA
│   │
│   ├── lib/                     # Utilitaires
│   │   └── supabase.js         # Client Supabase
│   │
│   ├── router/                  # Configuration du routing
│   │   └── index.js
│   │
│   ├── stores/                  # Stores Pinia
│   │   ├── auth.js             # Authentification
│   │   ├── theme.js            # Gestion du thème
│   │   └── admin.js            # Fonctions admin
│   │
│   ├── views/                   # Pages
│   │   ├── HomeView.vue
│   │   ├── AboutView.vue
│   │   ├── ActivitiesView.vue
│   │   ├── ResourcesView.vue
│   │   ├── BlogView.vue
│   │   ├── BlogPostView.vue
│   │   ├── ContactView.vue
│   │   ├── TermsView.vue
│   │   ├── PrivacyView.vue
│   │   ├── NotFoundView.vue
│   │   │
│   │   └── admin/               # Pages admin
│   │       ├── DashboardView.vue
│   │       ├── MembershipRequestsView.vue
│   │       ├── UsersView.vue
│   │       ├── BlogView.vue
│   │       ├── BlogEditorView.vue
│   │       └── MessagesView.vue
│   │
│   ├── App.vue                  # Composant racine
│   └── main.js                  # Point d'entrée
│
├── .env                         # Variables d'environnement (à créer)
├── .env.example                 # Exemple de configuration
├── .gitignore
├── package.json
├── vite.config.js              # Configuration Vite + PWA
├── tailwind.config.js          # Configuration Tailwind
├── README.md                    # Ce fichier
└── docs/                        # Documentation détaillée
    ├── INSTALLATION.md
    ├── ADMIN_GUIDE.md
    ├── DEVELOPMENT.md
    └── DEPLOYMENT.md
```

---

## 🔐 Configuration

### 1. Variables d'environnement

Créez un fichier `.env` à la racine :

```env
# Supabase
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-clé-anon-publique
```

### 2. Configuration Supabase

1. Créez un projet sur [supabase.com](https://supabase.com)
2. Exécutez les scripts SQL dans `docs/database/`:
   - `01-initial-schema.sql` (structure de base)
   - `02-admin-schema.sql` (tables admin)
   - `03-policies.sql` (sécurité RLS)
3. Récupérez vos clés dans Settings → API

### 3. Créer un administrateur

```sql
-- Dans Supabase SQL Editor
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'votre-email@example.com';
```

---

## 👨‍💻 Développement

### Commandes disponibles

```bash
# Développement
npm run dev              # Lance le serveur de dev (port 5173)

# Build
npm run build            # Build de production dans /dist

# Preview
npm run preview          # Preview du build local

# Linting
npm run lint            # Vérifie le code

# Format
npm run format          # Formate le code avec Prettier
```

### Workflow de développement

1. **Créer une branche** pour votre feature
   ```bash
   git checkout -b feature/nom-de-la-feature
   ```

2. **Développer** votre feature

3. **Tester** localement
   ```bash
   npm run build
   npm run preview
   ```

4. **Commit et push**
   ```bash
   git add .
   git commit -m "feat: description de la feature"
   git push origin feature/nom-de-la-feature
   ```

5. **Créer une Pull Request** sur GitHub

6. **Merge** après validation

---

## 🎯 Utilisation

### Pour les visiteurs

1. **Consulter le blog** : `/blog`
2. **Voir les activités** : `/activites`
3. **Accéder aux ressources** : `/ressources`
4. **Contacter** : `/contact`

### Pour les membres

1. **S'inscrire** : Cliquer sur "Connexion" → "S'inscrire"
2. **Attendre la validation** par un admin
3. **Se connecter** une fois approuvé

### Pour les admins

Voir le [Guide Administrateur](docs/ADMIN_GUIDE.md) complet.

---

## 📊 Panneau Admin

### Accès
- URL : `/admin`
- Authentification requise avec rôle `admin`

### Fonctionnalités

#### Dashboard (`/admin`)
- Statistiques en temps réel
- Alertes pour demandes en attente
- Accès rapide à toutes les sections

#### Demandes d'inscription (`/admin/requests`)
- Liste des demandes par statut
- Approuver/Rejeter avec raison
- Recherche et filtres

#### Gestion des utilisateurs (`/admin/users`)
- Liste complète des membres
- Modifier rôles et informations
- Activer/Désactiver des comptes
- Recherche par nom, email, matricule

#### Gestion du blog (`/admin/blog`)
- Créer/Modifier des articles
- Éditeur Markdown avec preview
- Support LaTeX intégré
- Gestion des catégories et tags
- Publier/Dépublier

#### Messages (`/admin/messages`)
- Consulter les messages de contact
- Marquer comme lu/répondu
- Répondre directement par email

---

## 🔄 Déploiement

### Déploiement automatique (Recommandé)

Le site est automatiquement déployé sur Vercel à chaque push sur `main`.

```bash
# 1. Pousser vers GitHub
git push origin main

# 2. Vercel détecte et déploie automatiquement
# 3. Vérifier sur votre URL Vercel
```

### Déploiement manuel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

### Variables d'environnement sur Vercel

Dans Vercel Dashboard → Settings → Environment Variables :
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## 🤝 Contribution

### Pour les nouvelles générations

1. **Lisez la documentation** complète dans `/docs`
2. **Comprenez l'architecture** avant de modifier
3. **Testez localement** avant de déployer
4. **Documentez** vos modifications
5. **Respectez la convention** de commits

### Convention de commits

```
feat: Nouvelle fonctionnalité
fix: Correction de bug
docs: Documentation
style: Formatage
refactor: Refactoring
test: Tests
chore: Maintenance
```

### Ajouter une nouvelle page

1. Créer `src/views/NomView.vue`
2. Ajouter la route dans `src/router/index.js`
3. Ajouter le lien dans le menu si nécessaire
4. Tester

---

## 📞 Support

### Contacts AEMIA
- 📧 Email : aemia.dmi@gmail.com
- 📞 Téléphone : +261 34 51 825 39
- 🏛️ Adresse : Mention Mathématiques et Informatique, Université d'Antananarivo

### Documentation technique
- [Guide d'installation](docs/INSTALLATION.md)
- [Guide administrateur](docs/ADMIN_GUIDE.md)
- [Guide développeur](docs/DEVELOPMENT.md)
- [Guide de déploiement](docs/DEPLOYMENT.md)

### Ressources externes
- [Vue.js Documentation](https://vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase Docs](https://supabase.com/docs)
- [Vite Guide](https://vitejs.dev/)

---

## 📜 Licence

Ce projet est la propriété de l'Association des Étudiants en Mathématiques et Informatique d'Antananarivo (AEMIA).

### Droits d'utilisation
- ✅ Utilisation interne par l'AEMIA
- ✅ Modifications et améliorations par les membres
- ✅ Transfert aux générations futures
- ❌ Usage commercial interdit
- ❌ Redistribution publique interdite

---

## 🏆 Remerciements

### Développement Initial (2024-2025)
- Équipe technique AEMIA 2024-2025
- Tous les contributeurs

### Technologies Open Source
Merci aux créateurs de Vue.js, Tailwind CSS, Supabase, et toutes les bibliothèques utilisées.

---

## 📊 Statistiques

- **Langages** : Vue.js (JavaScript), CSS
- **Lignes de code** : ~15,000+
- **Composants** : 20+
- **Pages** : 15+
- **Tables DB** : 10+

---

## 🔮 Roadmap Future

### Court terme
- [ ] Upload d'images dans les articles
- [ ] Système de notifications
- [ ] Calendrier d'événements

### Moyen terme
- [ ] Application mobile (React Native ou Flutter)
- [ ] API publique
- [ ] Système de paiement des cotisations

### Long terme
- [ ] Intelligence artificielle pour recommandations
- [ ] Plateforme d'apprentissage en ligne
- [ ] Réseau social interne

---

**Fait avec ❤️ par l'AEMIA pour les générations futures**

*Dernière mise à jour : Décembre 2024*