<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')
const selectedCategory = ref('all')

const categories = [
  { id: 'all', name: 'Tout', icon: '📚' },
  { id: 'courses', name: 'Cours', icon: '📖' },
  { id: 'exercises', name: 'Exercices', icon: '✍️' },
  { id: 'projects', name: 'Projets', icon: '💡' },
  { id: 'tools', name: 'Outils', icon: '🛠️' },
  { id: 'videos', name: 'Vidéos', icon: '🎥' }
]

const resources = [
  {
    id: 1,
    title: 'Introduction à Python',
    category: 'courses',
    type: 'PDF',
    size: '2.5 MB',
    description: 'Guide complet pour débuter en Python avec des exemples pratiques.',
    downloads: 245,
    date: '2024-01-10',
    author: 'Prof. Rakoto',
    tags: ['Python', 'Programmation', 'Débutant']
  },
  {
    id: 2,
    title: 'Exercices d\'Algèbre Linéaire',
    category: 'exercises',
    type: 'PDF',
    size: '1.8 MB',
    description: 'Série d\'exercices corrigés sur les matrices et espaces vectoriels.',
    downloads: 189,
    date: '2024-01-08',
    author: 'Dr. Randria',
    tags: ['Mathématiques', 'Algèbre']
  },
  {
    id: 3,
    title: 'Projet: Site E-commerce',
    category: 'projects',
    type: 'ZIP',
    size: '15 MB',
    description: 'Code source d\'un projet de site e-commerce complet avec React.',
    downloads: 156,
    date: '2024-01-05',
    author: 'Équipe AEMIA',
    tags: ['React', 'Web', 'JavaScript']
  },
  {
    id: 4,
    title: 'VS Code Extensions Essentielles',
    category: 'tools',
    type: 'Link',
    size: '-',
    description: 'Liste des extensions VS Code recommandées pour le développement.',
    downloads: 312,
    date: '2024-01-03',
    author: 'Admin AEMIA',
    tags: ['Outils', 'IDE', 'Productivité']
  },
  {
    id: 5,
    title: 'Tutoriel Git & GitHub',
    category: 'videos',
    type: 'Video',
    size: '45 min',
    description: 'Vidéo complète sur l\'utilisation de Git et GitHub.',
    downloads: 421,
    date: '2023-12-28',
    author: 'AEMIA Tech',
    tags: ['Git', 'GitHub', 'Versionning']
  },
  {
    id: 6,
    title: 'Base de données SQL',
    category: 'courses',
    type: 'PDF',
    size: '3.2 MB',
    description: 'Cours complet sur SQL: requêtes, jointures, et optimisation.',
    downloads: 278,
    date: '2023-12-20',
    author: 'Prof. Andriantsoa',
    tags: ['SQL', 'Database', 'Backend']
  },
  {
    id: 7,
    title: 'Algorithmes de Tri',
    category: 'exercises',
    type: 'PDF',
    size: '800 KB',
    description: 'Exercices pratiques sur les algorithmes de tri avec complexité.',
    downloads: 198,
    date: '2023-12-15',
    author: 'Dr. Rasolofo',
    tags: ['Algorithmes', 'Complexité']
  },
  {
    id: 8,
    title: 'Machine Learning Basics',
    category: 'videos',
    type: 'Video',
    size: '1h 20min',
    description: 'Introduction au Machine Learning avec Python et Scikit-learn.',
    downloads: 534,
    date: '2023-12-10',
    author: 'AEMIA AI',
    tags: ['IA', 'Machine Learning', 'Python']
  }
]

const filteredResources = computed(() => {
  let filtered = resources

  // Filter by category
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(r => r.category === selectedCategory.value)
  }

  // Filter by search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(r => 
      r.title.toLowerCase().includes(query) ||
      r.description.toLowerCase().includes(query) ||
      r.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }

  return filtered
})

const getResourceIcon = (type) => {
  const icons = {
    'PDF': '📄',
    'ZIP': '📦',
    'Link': '🔗',
    'Video': '🎥'
  }
  return icons[type] || '📁'
}

const getCategoryColor = (category) => {
  const colors = {
    'courses': 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    'exercises': 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
    'projects': 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
    'tools': 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300',
    'videos': 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
  }
  return colors[category] || 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300'
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6">
            Ressources Pédagogiques
          </h1>
          <p class="text-xl text-muted-foreground">
            Accédez à une bibliothèque de cours, exercices, projets et outils pour réussir vos études.
          </p>
        </div>
      </div>
    </section>

    <!-- Search & Filter -->
    <section class="section -mt-8">
      <div class="container-custom">
        <!-- Search Bar -->
        <div class="max-w-2xl mx-auto mb-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              class="input pl-12"
              placeholder="Rechercher une ressource..."
            />
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <!-- Category Filter -->
        <div class="flex flex-wrap gap-2 justify-center mb-12">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-all',
              selectedCategory === category.id
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-card hover:bg-muted border border-border'
            ]"
          >
            <span class="mr-2">{{ category.icon }}</span>
            {{ category.name }}
          </button>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">{{ resources.length }}</div>
            <p class="text-sm text-muted-foreground">Ressources</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">2.5k+</div>
            <p class="text-sm text-muted-foreground">Téléchargements</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">15+</div>
            <p class="text-sm text-muted-foreground">Contributeurs</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">100%</div>
            <p class="text-sm text-muted-foreground">Gratuit</p>
          </div>
        </div>

        <!-- Resources Grid -->
        <div v-if="filteredResources.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="resource in filteredResources"
            :key="resource.id"
            class="card hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
          >
            <!-- Header with icon and type -->
            <div class="flex items-start justify-between mb-4">
              <div class="text-4xl">{{ getResourceIcon(resource.type) }}</div>
              <span :class="['px-3 py-1 rounded-full text-xs font-medium', getCategoryColor(resource.category)]">
                {{ categories.find(c => c.id === resource.category)?.name }}
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-lg font-bold mb-2">{{ resource.title }}</h3>

            <!-- Description -->
            <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
              {{ resource.description }}
            </p>

            <!-- Meta Info -->
            <div class="space-y-2 mb-4 text-sm text-muted-foreground">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>{{ resource.author }}</span>
                </div>
                <span class="font-medium">{{ resource.type }} • {{ resource.size }}</span>
              </div>

              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>{{ resource.downloads }} téléchargements</span>
                </div>
              </div>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1 mb-4">
              <span
                v-for="tag in resource.tags"
                :key="tag"
                class="px-2 py-1 bg-muted text-xs rounded"
              >
                #{{ tag }}
              </span>
            </div>

            <!-- Download Button -->
            <button class="btn-primary w-full">
              <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Télécharger
            </button>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-xl font-semibold mb-2">Aucune ressource trouvée</h3>
          <p class="text-muted-foreground mb-6">
            Essayez de modifier vos critères de recherche
          </p>
          <button @click="searchQuery = ''; selectedCategory = 'all'" class="btn-primary">
            Réinitialiser les filtres
          </button>
        </div>
      </div>
    </section>

    <!-- Contribute Section -->
    <section class="section bg-muted">
      <div class="container-custom">
        <div class="card max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 class="heading-3 mb-4">Contribuez à la bibliothèque</h2>
              <p class="text-muted-foreground mb-6">
                Vous avez des cours, exercices ou projets à partager avec la communauté ? 
                Aidez vos camarades en contribuant à notre bibliothèque de ressources.
              </p>
              <ul class="space-y-2 text-sm mb-6">
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Partagez vos connaissances</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Aidez la communauté</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Gagnez en visibilité</span>
                </li>
              </ul>
              <RouterLink to="/contact" class="btn-primary">
                Proposer une ressource
              </RouterLink>
            </div>
            <div class="text-center">
              <div class="text-8xl mb-4">📚</div>
              <p class="text-sm text-muted-foreground">
                Tous formats acceptés : PDF, vidéos, code source, liens, etc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>