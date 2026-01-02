# 🤝 Guide de Contribution - AEMIA

> Comment contribuer au développement du site web AEMIA

Merci de votre intérêt pour contribuer au projet AEMIA ! Ce guide vous aidera à participer efficacement au développement.

## Table des matières

1. [Code de conduite](#code-de-conduite)
2. [Comment contribuer](#comment-contribuer)
3. [Configuration de l'environnement](#configuration-de-lenvironnement)
4. [Workflow Git](#workflow-git)
5. [Standards de code](#standards-de-code)
6. [Convention de commits](#convention-de-commits)
7. [Tests et validation](#tests-et-validation)
8. [Pull Requests](#pull-requests)
9. [Structure du projet](#structure-du-projet)
10. [Ressources utiles](#ressources-utiles)

---

## Code de conduite

### Nos valeurs

En contribuant à ce projet, vous acceptez de :

✅ **Respecter** tous les contributeurs, quelle que soit leur expérience
✅ **Collaborer** de manière constructive et bienveillante
✅ **Communiquer** clairement et professionnellement
✅ **Apprendre** et partager vos connaissances
✅ **Documenter** votre code et vos modifications

❌ **Refuser** :
- Le harcèlement ou discrimination sous toute forme
- Les commentaires insultants ou dégradants
- Les attaques personnelles ou politiques
- Le partage d'informations privées sans permission
- Tout comportement inapproprié en milieu professionnel

### Signalement

Si vous êtes témoin ou victime d'un comportement inapproprié :
- 📧 Contactez : aemia.dmi@gmail.com
- Tous les signalements seront traités confidentiellement

---

## Comment contribuer

### Types de contributions

Nous acceptons plusieurs types de contributions :

#### 🐛 Signaler un bug

1. Vérifiez que le bug n'est pas déjà signalé dans les [Issues](https://github.com/ryurina/aemia-pwa/issues)
2. Créez une nouvelle issue avec le template "Bug Report"
3. Décrivez clairement le problème avec des captures d'écran si possible

#### ✨ Proposer une fonctionnalité

1. Vérifiez la roadmap et les issues existantes
2. Créez une issue avec le template "Feature Request"
3. Expliquez le besoin et la solution proposée

#### 📝 Améliorer la documentation

1. Les fautes de frappe peuvent être corrigées directement
2. Pour des modifications majeures, créez une issue d'abord
3. Suivez le même workflow que pour le code

#### 🎨 Améliorer le design

1. Partagez vos maquettes/prototypes dans une issue
2. Discutez avec l'équipe avant d'implémenter
3. Respectez la charte graphique existante

#### 🔧 Contribuer du code

1. Trouvez une issue à traiter (ou créez-en une)
2. Commentez l'issue pour indiquer que vous travaillez dessus
3. Suivez le workflow Git décrit ci-dessous

---

## Configuration de l'environnement

### Prérequis

Avant de commencer, assurez-vous d'avoir :

```bash
# Node.js 18+
node --version

# npm 9+
npm --version

# Git
git --version
```

### Fork et clone

#### 1. Forkez le repository

1. Allez sur https://github.com/ryurina/aemia-pwa
2. Cliquez sur le bouton **"Fork"** en haut à droite
3. Le fork est créé dans votre compte GitHub

#### 2. Clonez votre fork

```bash
# Clonez VOTRE fork (pas l'original)
git clone https://github.com/VOTRE-USERNAME/aemia-pwa.git
cd aemia-pwa

# Ajoutez le repository original comme "upstream"
git remote add upstream https://github.com/ryurina/aemia-pwa.git

# Vérifiez les remotes
git remote -v
# Résultat attendu :
# origin    https://github.com/VOTRE-USERNAME/aemia-pwa.git (fetch)
# origin    https://github.com/VOTRE-USERNAME/aemia-pwa.git (push)
# upstream  https://github.com/ryurina/aemia-pwa.git (fetch)
# upstream  https://github.com/ryurina/aemia-pwa.git (push)
```

#### 3. Installez les dépendances

```bash
npm install
```

#### 4. Configurez l'environnement

```bash
# Copiez le fichier d'exemple
cp .env.example .env

# Éditez avec vos propres clés Supabase
nano .env
```

#### 5. Lancez le serveur de développement

```bash
npm run dev
```

Visitez http://localhost:5173

---

## Workflow Git

### Workflow général

```
1. Synchroniser avec upstream
2. Créer une branche de feature
3. Développer et committer
4. Pousser vers votre fork
5. Créer une Pull Request
6. Révision et merge
```

### En détail

#### 1. Synchroniser avec upstream

**Avant chaque nouvelle feature**, mettez à jour votre fork :

```bash
# Récupérer les dernières modifications
git fetch upstream

# Se placer sur main
git checkout main

# Fusionner les modifications d'upstream
git merge upstream/main

# Pousser vers votre fork
git push origin main
```

#### 2. Créer une branche de feature

```bash
# Créer et se placer sur une nouvelle branche
git checkout -b feature/nom-de-la-feature

# Exemples de noms de branches :
# feature/add-user-profile
# fix/login-bug
# docs/update-readme
# style/improve-button-design
```

**Convention de nommage des branches** :

| Préfixe | Usage | Exemple |
|---------|-------|---------|
| `feature/` | Nouvelle fonctionnalité | `feature/blog-comments` |
| `fix/` | Correction de bug | `fix/login-error` |
| `docs/` | Documentation | `docs/api-guide` |
| `style/` | Style/UI | `style/dark-mode` |
| `refactor/` | Refactoring | `refactor/auth-store` |
| `test/` | Tests | `test/user-validation` |
| `chore/` | Maintenance | `chore/update-deps` |

#### 3. Développer et committer

```bash
# Vérifier les fichiers modifiés
git status

# Ajouter les fichiers modifiés
git add src/components/NewComponent.vue
# Ou tout ajouter
git add .

# Committer avec un message descriptif
git commit -m "feat: add user profile component"

# Faites des commits atomiques (une modification logique = un commit)
```

#### 4. Pousser vers votre fork

```bash
# Première fois
git push -u origin feature/nom-de-la-feature

# Fois suivantes
git push
```

#### 5. Créer une Pull Request

1. Allez sur votre fork sur GitHub
2. Vous verrez un bouton **"Compare & pull request"**
3. Remplissez le template de PR (voir section Pull Requests)
4. Cliquez sur **"Create pull request"**

---

## Standards de code

### Vue.js / JavaScript

#### Style général

```javascript
// ✅ BON : Composition API, imports organisés
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const isLoading = ref(false)

const userName = computed(() => authStore.user?.full_name)

onMounted(async () => {
  await loadData()
})
</script>

// ❌ MAUVAIS : Options API, imports désorganisés
<script>
export default {
  data() {
    return {
      isLoading: false
    }
  }
}
</script>
```

#### Nommage

```javascript
// ✅ BON : PascalCase pour composants
import UserProfile from '@/components/UserProfile.vue'

// ✅ BON : camelCase pour variables et fonctions
const userName = ref('')
const fetchUserData = async () => {}

// ✅ BON : SCREAMING_SNAKE_CASE pour constantes
const MAX_UPLOAD_SIZE = 5_000_000

// ❌ MAUVAIS : Nommage incohérent
const user_name = ref('')
const FetchUserData = async () => {}
```

#### Composants Vue

```vue
<!-- ✅ BON : Structure claire et organisée -->
<script setup>
// 1. Imports
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 2. Props
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})

// 3. Emits
const emit = defineEmits(['update', 'delete'])

// 4. State
const isEditing = ref(false)

// 5. Computed
const formattedTitle = computed(() => props.title.toUpperCase())

// 6. Methods
const handleSave = () => {
  emit('update', newValue)
}

// 7. Lifecycle
onMounted(() => {
  console.log('Component mounted')
})
</script>

<template>
  <div class="component-wrapper">
    <!-- Template concis et lisible -->
  </div>
</template>

<style scoped>
/* Styles scopés au composant */
</style>
```

### CSS / Tailwind

#### Utilisation de Tailwind

```vue
<!-- ✅ BON : Classes Tailwind organisées logiquement -->
<button
  class="
    px-4 py-2
    bg-blue-600 hover:bg-blue-700
    text-white font-medium
    rounded-lg shadow-md
    transition-colors duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
  "
>
  Enregistrer
</button>

<!-- ❌ MAUVAIS : Classes désorganisées -->
<button class="text-white px-4 disabled:opacity-50 bg-blue-600 py-2 rounded-lg hover:bg-blue-700">
  Enregistrer
</button>

<!-- ✅ BON : Extraire en composant si répété -->
<!-- Créer ButtonPrimary.vue plutôt que répéter les classes -->
```

#### Classes personnalisées

```css
/* ✅ BON : Classes réutilisables dans @layer */
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors;
  }
  
  .card {
    @apply bg-white dark:bg-gray-800 rounded-lg shadow-md p-6;
  }
}

/* ❌ MAUVAIS : CSS personnalisé qui réinvente Tailwind */
.my-button {
  padding: 8px 16px;
  background-color: #2563eb;
  color: white;
  border-radius: 8px;
}
```

### Supabase / Base de données

#### Queries

```javascript
// ✅ BON : Gestion d'erreurs, sélection spécifique
const { data, error } = await supabase
  .from('profiles')
  .select('id, full_name, email')
  .eq('role', 'admin')
  .order('created_at', { ascending: false })

if (error) {
  console.error('Error fetching profiles:', error)
  throw error
}

return data

// ❌ MAUVAIS : Pas de gestion d'erreurs, select(*)
const { data } = await supabase
  .from('profiles')
  .select('*')
```

#### Sécurité

```javascript
// ✅ BON : Validation côté client ET serveur
const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

if (!validateEmail(email)) {
  throw new Error('Email invalide')
}

// RLS (Row Level Security) activé dans Supabase
// Les politiques SQL assurent la sécurité côté serveur

// ❌ MAUVAIS : Confiance aveugle dans les données utilisateur
await supabase.from('profiles').insert({ email })
```

---

## Convention de commits

### Format

Nous utilisons [Conventional Commits](https://www.conventionalcommits.org/) :

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types de commits

| Type | Description | Exemple |
|------|-------------|---------|
| `feat` | Nouvelle fonctionnalité | `feat: add user dashboard` |
| `fix` | Correction de bug | `fix: resolve login timeout` |
| `docs` | Documentation | `docs: update installation guide` |
| `style` | Formatage, style | `style: format code with prettier` |
| `refactor` | Refactoring | `refactor: simplify auth logic` |
| `test` | Tests | `test: add user validation tests` |
| `chore` | Maintenance | `chore: update dependencies` |
| `perf` | Performance | `perf: optimize image loading` |

### Exemples détaillés

#### Commit simple

```bash
git commit -m "feat: add dark mode toggle button"
```

#### Commit avec scope

```bash
git commit -m "fix(auth): resolve token expiration issue"
```

#### Commit avec description détaillée

```bash
git commit -m "feat(blog): add markdown editor with live preview

- Integrate marked library for markdown parsing
- Add real-time preview panel
- Support LaTeX formulas with KaTeX
- Add toolbar with formatting shortcuts

Closes #42"
```

#### Breaking change

```bash
git commit -m "feat(api)!: change authentication method

BREAKING CHANGE: The authentication now uses JWT tokens instead of sessions.
Update your .env file with VITE_JWT_SECRET.

Migration guide: docs/MIGRATION_V2.md"
```

### Bonnes pratiques

✅ **À FAIRE** :
- Commits atomiques (une modification logique)
- Messages en anglais ou français (cohérent dans le projet)
- Présent de l'indicatif : "add" pas "added"
- Message clair et descriptif
- Référencer les issues : "Closes #42"

❌ **À ÉVITER** :
- Messages vagues : "fix bug" ou "update"
- Commits géants avec plein de modifications
- Fautes de frappe
- Messages non descriptifs

---

## Tests et validation

### Avant de pousser

```bash
# 1. Vérifier la syntaxe
npm run lint

# 2. Builder le projet
npm run build

# 3. Tester le build
npm run preview
```

### Checklist de validation

Avant de créer une Pull Request :

#### Fonctionnel
- [ ] Le code fonctionne localement
- [ ] Pas d'erreurs dans la console
- [ ] Pas de warnings importants
- [ ] Les fonctionnalités existantes ne sont pas cassées

#### Code
- [ ] Le code suit les standards du projet
- [ ] Les imports sont organisés
- [ ] Pas de console.log() oubliés
- [ ] Les variables ont des noms descriptifs
- [ ] Les fonctions sont commentées si complexes

#### UI/UX
- [ ] Responsive (mobile, tablette, desktop)
- [ ] Mode dark fonctionne correctement
- [ ] Accessibilité (ARIA labels si nécessaire)
- [ ] Feedback visuel pour les actions utilisateur

#### Sécurité
- [ ] Pas de données sensibles en dur
- [ ] Validation des entrées utilisateur
- [ ] Protection contre XSS
- [ ] Pas de failles évidentes

#### Documentation
- [ ] Code commenté si nécessaire
- [ ] README mis à jour si besoin
- [ ] Changelog mis à jour (si applicable)

---

## Pull Requests

### Template de PR

Quand vous créez une PR, remplissez ce template :

```markdown
## Description

[Décrivez clairement ce que fait cette PR]

## Type de changement

- [ ] Bug fix (correction non-breaking)
- [ ] New feature (fonctionnalité non-breaking)
- [ ] Breaking change (modification qui casse l'existant)
- [ ] Documentation

## Comment tester ?

1. Aller sur la page `/admin/users`
2. Cliquer sur "Ajouter un utilisateur"
3. Remplir le formulaire
4. Vérifier que l'utilisateur apparaît dans la liste

## Screenshots

[Si modification UI, ajoutez des captures d'écran]

### Avant
![Avant](url-image-avant.png)

### Après
![Après](url-image-apres.png)

## Checklist

- [ ] Mon code suit les standards du projet
- [ ] J'ai commenté les parties complexes
- [ ] J'ai mis à jour la documentation
- [ ] Mes commits suivent la convention
- [ ] J'ai testé localement
- [ ] Le build passe sans erreurs
- [ ] Responsive testé
- [ ] Mode dark testé

## Issues liées

Closes #42
Related to #38
```

### Processus de revue

#### Pour les contributeurs

1. **Créez la PR** avec le template rempli
2. **Attendez la revue** (généralement sous 48h)
3. **Répondez aux commentaires** de manière constructive
4. **Faites les modifications** demandées
5. **Poussez les changements** (ils s'ajoutent automatiquement à la PR)
6. **Attendez l'approbation** finale

#### Pour les reviewers

1. **Testez le code** localement
2. **Vérifiez la qualité** du code
3. **Laissez des commentaires** constructifs :
   ```
   ✅ "Bon travail ! Juste une suggestion : vous pourriez extraire cette logique dans une fonction séparée pour plus de clarté."
   
   ❌ "Ce code est nul."
   ```
4. **Approuvez ou demandez des changements**
5. **Mergez** une fois tout est OK

### Merge

Une fois approuvée, la PR sera mergée par un mainteneur :

1. **Squash and merge** (recommandé) : Tous les commits en un seul
2. **Merge commit** : Garde l'historique complet
3. **Rebase and merge** : Applique les commits sur main

---

## Structure du projet

### Organisation des fichiers

```
src/
├── assets/           # Ressources statiques
│   ├── main.css     # Styles globaux
│   └── logo.svg     # Images
│
├── components/       # Composants réutilisables
│   ├── TheHeader.vue       # Header principal
│   ├── TheFooter.vue       # Footer
│   ├── AuthModal.vue       # Modal d'authentification
│   └── ui/                 # Composants UI de base
│       ├── Button.vue
│       ├── Input.vue
│       └── Card.vue
│
├── views/            # Pages/vues
│   ├── HomeView.vue
│   ├── BlogView.vue
│   └── admin/              # Pages admin
│       ├── DashboardView.vue
│       └── UsersView.vue
│
├── stores/           # Stores Pinia
│   ├── auth.js      # Authentification
│   ├── theme.js     # Thème dark/light
│   └── admin.js     # Fonctions admin
│
├── router/           # Configuration routing
│   └── index.js
│
├── lib/              # Utilitaires
│   ├── supabase.js  # Client Supabase
│   └── utils.js     # Fonctions helper
│
├── App.vue           # Composant racine
└── main.js           # Point d'entrée
```

### Ajouter un nouveau composant

#### 1. Créer le fichier

```bash
# Composant réutilisable
touch src/components/UserCard.vue

# Composant de page
touch src/views/ProfileView.vue
```

#### 2. Structure du composant

```vue
<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

// State
const isExpanded = ref(false)

// Methods
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <div class="user-card">
    <!-- Template ici -->
  </div>
</template>

<style scoped>
/* Styles scopés */
</style>
```

#### 3. Importer et utiliser

```vue
<script setup>
import UserCard from '@/components/UserCard.vue'
</script>

<template>
  <UserCard :user="currentUser" />
</template>
```

### Ajouter une nouvelle page

#### 1. Créer la vue

```bash
touch src/views/EventsView.vue
```

#### 2. Ajouter la route

```javascript
// src/router/index.js
{
  path: '/evenements',
  name: 'events',
  component: () => import('../views/EventsView.vue'),
  meta: { requiresAuth: false }
}
```

#### 3. Ajouter au menu

```vue
<!-- src/components/TheHeader.vue -->
<RouterLink to="/evenements">Événements</RouterLink>
```

---

## Ressources utiles

### Documentation officielle

- 📘 [Vue.js 3](https://vuejs.org/)
- 🎨 [Tailwind CSS](https://tailwindcss.com/)
- 🗄️ [Supabase](https://supabase.com/docs)
- ⚡ [Vite](https://vitejs.dev/)
- 🍍 [Pinia](https://pinia.vuejs.org/)

### Outils de développement

- [Vue DevTools](https://devtools.vuejs.org/) - Debugging Vue
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - Autocomplétion Tailwind
- [ESLint](https://eslint.org/) - Linting JavaScript
- [Prettier](https://prettier.io/) - Formatage de code

### Guides et tutoriels

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Vue.js Style Guide](https://vuejs.org/style-guide/)
- [Markdown Guide](https://www.markdownguide.org/)
- [Git Flow](https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow)

---

## Questions fréquentes

### Comment commencer ?

1. Lisez la documentation complète (`/docs`)
2. Installez le projet localement
3. Cherchez des issues "good first issue"
4. Demandez de l'aide si nécessaire

### Combien de temps avant la revue ?

Généralement 24-48h en semaine. Soyez patients le weekend.

### Ma PR a été refusée, pourquoi ?

Les raisons courantes :
- Ne suit pas les standards de code
- Casse des fonctionnalités existantes
- Manque de tests ou documentation
- Scope trop large (divisez en plusieurs PRs)

### Je suis bloqué, que faire ?

1. Relisez la documentation
2. Cherchez dans les issues existantes
3. Demandez dans les commentaires de l'issue
4. Contactez l'équipe : aemia.dmi@gmail.com

### Puis-je contribuer si je suis débutant ?

**Absolument !** Cherchez les issues taggées :
- `good first issue` - Parfait pour débuter
- `help wanted` - Besoin d'aide
- `documentation` - Améliorer les docs

---

## Remerciements

Merci à tous les contributeurs qui font vivre ce projet ! 🎉

Votre nom sera ajouté dans la section "Contributors" une fois votre première PR mergée.

---

## Licence

En contribuant à ce projet, vous acceptez que vos contributions soient sous la même licence que le projet (voir [LICENSE](../LICENSE)).

---

**Prêt à contribuer ? Trouvez votre première issue et lancez-vous ! 🚀**

*Questions ? Contactez-nous : aemia.dmi@gmail.com*