# 📦 Guide d'Installation - AEMIA

> Guide détaillé pour installer et configurer le site web AEMIA localement et en production.

## Table des matières

1. [Prérequis](#prérequis)
2. [Installation locale](#installation-locale)
3. [Configuration Supabase](#configuration-supabase)
4. [Configuration du projet](#configuration-du-projet)
5. [Premier démarrage](#premier-démarrage)
6. [Résolution des problèmes](#résolution-des-problèmes)

---

## Prérequis

### Logiciels requis

| Logiciel | Version minimale | Installation |
|----------|------------------|--------------|
| Node.js | 18.0.0+ | [nodejs.org](https://nodejs.org/) |
| npm | 9.0.0+ | Inclus avec Node.js |
| Git | 2.0.0+ | [git-scm.com](https://git-scm.com/) |

### Comptes nécessaires

- **GitHub** : Pour cloner le repository
- **Supabase** : Pour la base de données (gratuit)
- **Vercel** : Pour le déploiement (gratuit)

### Vérification des prérequis

```bash
# Vérifier Node.js
node --version
# Résultat attendu : v18.x.x ou supérieur

# Vérifier npm
npm --version
# Résultat attendu : 9.x.x ou supérieur

# Vérifier Git
git --version
# Résultat attendu : git version 2.x.x
```

---

## Installation locale

### 1. Cloner le repository

```bash
# Via HTTPS
git clone https://github.com/ryurina/aemia-pwa.git

# Ou via SSH (si configuré)
git clone git@github.com:ryurina/aemia-pwa.git

# Accéder au dossier
cd aemia-pwa
```

### 2. Installer les dépendances

```bash
# Installation avec npm
npm install

# Si vous rencontrez des erreurs, essayez :
npm install --legacy-peer-deps
```

**Durée estimée** : 2-5 minutes selon votre connexion internet.

### 3. Vérifier l'installation

```bash
# Lister les dépendances installées
npm list --depth=0
```

Les packages principaux devraient inclure :
- `vue` (3.x)
- `vite` (5.x)
- `tailwindcss` (3.x)
- `@supabase/supabase-js` (2.x)
- `pinia` (2.x)
- `vue-router` (4.x)

---

## Configuration Supabase

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Cliquez sur **"Start your project"**
3. Connectez-vous avec GitHub
4. Cliquez sur **"New Project"**
5. Remplissez les informations :
   - **Name** : `aemia-website`
   - **Database Password** : Choisissez un mot de passe fort
   - **Region** : Choisissez la région la plus proche (Europe pour Madagascar)
   - **Pricing Plan** : Free (suffisant pour commencer)

### 2. Configurer la base de données

#### A. Créer les tables

1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Créez une nouvelle query
3. Copiez et exécutez le script suivant :

```sql
-- ============================================
-- SCHEMA INITIAL - TABLES PRINCIPALES
-- ============================================

-- Table des profils utilisateurs
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  matricule TEXT UNIQUE,
  phone TEXT,
  level TEXT,
  specialization TEXT,
  role TEXT DEFAULT 'member' CHECK (role IN ('admin', 'member', 'visitor')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des demandes d'inscription
CREATE TABLE membership_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  matricule TEXT NOT NULL,
  phone TEXT NOT NULL,
  level TEXT NOT NULL,
  specialization TEXT NOT NULL,
  motivation TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  processed_by UUID REFERENCES profiles(id),
  processed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des articles de blog
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  author_id UUID REFERENCES profiles(id) NOT NULL,
  published BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

-- Table des messages de contact
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  is_replied BOOLEAN DEFAULT false,
  replied_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des ressources
CREATE TABLE resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('pdf', 'video', 'link', 'code')),
  url TEXT NOT NULL,
  file_size TEXT,
  uploaded_by UUID REFERENCES profiles(id),
  downloads INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des activités
CREATE TABLE activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  image_url TEXT,
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES POUR PERFORMANCE
-- ============================================

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_membership_requests_status ON membership_requests(status);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_author ON blog_posts(author_id);
CREATE INDEX idx_contact_messages_read ON contact_messages(is_read);
CREATE INDEX idx_resources_category ON resources(category);
CREATE INDEX idx_activities_date ON activities(date);

-- ============================================
-- TRIGGERS POUR UPDATED_AT
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

#### B. Configurer les politiques de sécurité (RLS)

```sql
-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Activer RLS sur toutes les tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- Politiques pour profiles
CREATE POLICY "Profiles publics en lecture"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier leur profil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins peuvent tout modifier"
  ON profiles FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Politiques pour membership_requests
CREATE POLICY "Tout le monde peut créer une demande"
  ON membership_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins peuvent voir toutes les demandes"
  ON membership_requests FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins peuvent modifier les demandes"
  ON membership_requests FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Politiques pour blog_posts
CREATE POLICY "Articles publiés visibles par tous"
  ON blog_posts FOR SELECT
  USING (published = true OR auth.uid() = author_id);

CREATE POLICY "Admins peuvent créer des articles"
  ON blog_posts FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Auteurs et admins peuvent modifier"
  ON blog_posts FOR UPDATE
  USING (
    auth.uid() = author_id OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Politiques pour contact_messages
CREATE POLICY "Tout le monde peut envoyer un message"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins peuvent voir les messages"
  ON contact_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins peuvent modifier les messages"
  ON contact_messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Politiques pour resources
CREATE POLICY "Ressources visibles par tous"
  ON resources FOR SELECT
  USING (true);

CREATE POLICY "Admins peuvent gérer les ressources"
  ON resources FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Politiques pour activities
CREATE POLICY "Activités visibles par tous"
  ON activities FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins peuvent gérer les activités"
  ON activities FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### 3. Récupérer les clés API

1. Dans Supabase, allez dans **Settings** → **API**
2. Notez ces deux valeurs :
   - **Project URL** : `https://xxxxx.supabase.co`
   - **anon public** key : `eyJhbGc...` (longue chaîne)

---

## Configuration du projet

### 1. Créer le fichier .env

```bash
# À la racine du projet
cp .env.example .env
```

### 2. Remplir les variables d'environnement

Ouvrez `.env` et ajoutez vos clés :

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon_publique_ici

# Application Configuration (optionnel)
VITE_APP_NAME=AEMIA
VITE_APP_URL=http://localhost:5173
```

⚠️ **Important** : Ne commitez JAMAIS le fichier `.env` sur Git !

---

## Premier démarrage

### 1. Lancer le serveur de développement

```bash
npm run dev
```

Vous devriez voir :

```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 2. Ouvrir dans le navigateur

Accédez à : [http://localhost:5173](http://localhost:5173)

### 3. Créer le premier administrateur

#### Option A : Via l'interface

1. Cliquez sur **"Connexion"** dans le header
2. Cliquez sur **"S'inscrire"**
3. Remplissez le formulaire
4. Vérifiez votre email et confirmez

#### Option B : Via SQL (plus rapide)

1. Inscrivez-vous normalement
2. Dans Supabase SQL Editor, exécutez :

```sql
-- Remplacez par votre email
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'votre-email@example.com';
```

3. Rechargez la page et connectez-vous

### 4. Vérifier l'installation

✅ Checklist de vérification :

- [ ] La page d'accueil s'affiche correctement
- [ ] Le menu de navigation fonctionne
- [ ] Le bouton Dark/Light mode fonctionne
- [ ] Vous pouvez vous connecter
- [ ] Vous pouvez accéder à `/admin` (si admin)
- [ ] Les pages blog, activités, ressources s'affichent

---

## Résolution des problèmes

### Erreur : "Cannot find module"

```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Erreur : "Supabase client error"

Vérifiez que :
1. Le fichier `.env` existe et contient les bonnes clés
2. Les clés n'ont pas d'espaces avant/après
3. Le projet Supabase est actif

```bash
# Afficher les variables d'environnement
echo $VITE_SUPABASE_URL
```

### Erreur : "Port 5173 already in use"

```bash
# Tuer le processus sur le port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9

# Ou utiliser un autre port
npm run dev -- --port 3000
```

### Erreur : Database connection

1. Vérifiez que votre projet Supabase est actif
2. Vérifiez les tables dans Supabase Dashboard → Table Editor
3. Vérifiez RLS dans Supabase Dashboard → Authentication → Policies

### Problème : Pas d'accès admin

```sql
-- Vérifier le rôle
SELECT email, role FROM profiles WHERE email = 'votre-email@example.com';

-- Mettre à jour si nécessaire
UPDATE profiles SET role = 'admin' WHERE email = 'votre-email@example.com';
```

### Le site est lent

```bash
# Vider le cache Vite
rm -rf node_modules/.vite

# Rebuild
npm run dev
```

### Erreur lors du build

```bash
# Build avec verbose
npm run build -- --debug

# Vérifier la taille du bundle
npm run build
npm run preview
```

---

## Prochaines étapes

Une fois l'installation terminée :

1. 📚 Lisez le [Guide Administrateur](ADMIN_GUIDE.md)
2. 💻 Consultez le [Guide Développeur](DEVELOPMENT.md)
3. 🚀 Suivez le [Guide de Déploiement](DEPLOYMENT.md)

---

## Besoin d'aide ?

- 📧 Email technique : aemia.dmi@gmail.com
- 📱 WhatsApp : +261 34 51 825 39
- 📖 Documentation complète : `/docs`

---

**Installation réussie ! 🎉**

Vous êtes maintenant prêt à utiliser et personnaliser le site AEMIA.