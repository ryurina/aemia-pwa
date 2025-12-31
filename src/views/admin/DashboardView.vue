<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAdminStore } from '@/stores/admin'

const adminStore = useAdminStore()

onMounted(async () => {
  await adminStore.fetchStats()
  await adminStore.fetchMembershipRequests('pending')
})

const quickLinks = [
  {
    title: 'Demandes d\'inscription',
    description: 'Gérer les demandes en attente',
    icon: '👥',
    route: '/admin/requests',
    color: 'bg-blue-100 dark:bg-blue-900'
  },
  {
    title: 'Utilisateurs',
    description: 'Gérer les membres',
    icon: '👤',
    route: '/admin/users',
    color: 'bg-green-100 dark:bg-green-900'
  },
  {
    title: 'Blog',
    description: 'Créer et gérer les articles',
    icon: '📝',
    route: '/admin/blog',
    color: 'bg-purple-100 dark:bg-purple-900'
  },
  {
    title: 'Activités',
    description: 'Gérer les événements',
    icon: '🎉',
    route: '/admin/activities',
    color: 'bg-orange-100 dark:bg-orange-900'
  },
  {
    title: 'Ressources',
    description: 'Gérer les fichiers',
    icon: '📚',
    route: '/admin/resources',
    color: 'bg-pink-100 dark:bg-pink-900'
  },
  {
    title: 'Paramètres',
    description: 'Configuration du site',
    icon: '⚙️',
    route: '/admin/settings',
    color: 'bg-gray-100 dark:bg-gray-800'
  },
  {
    title: 'Messages',
    description: 'Voir les messages de contact',
    icon: '📧',
    route: '/admin/messages',
    color: 'bg-teal-100 dark:bg-teal-900'
  },
]
</script>

<template>
  <div class="section">
    <div class="container-custom">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="heading-1 mb-2">Panneau d'Administration</h1>
        <p class="text-muted-foreground">Bienvenue dans l'espace de gestion AEMIA</p>
      </div>

      <!-- Stats Cards -->
      <div v-if="adminStore.stats" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        <div class="card hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-2">
            <span class="text-3xl">👥</span>
            <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs">
              Total
            </span>
          </div>
          <div class="text-3xl font-bold text-primary-600 mb-1">
            {{ adminStore.stats.totalUsers }}
          </div>
          <p class="text-sm text-muted-foreground">Utilisateurs</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-2">
            <span class="text-3xl">✅</span>
            <span class="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-xs">
              Actifs
            </span>
          </div>
          <div class="text-3xl font-bold text-green-600 mb-1">
            {{ adminStore.stats.activeMembers }}
          </div>
          <p class="text-sm text-muted-foreground">Membres actifs</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-2">
            <span class="text-3xl">⏳</span>
            <span class="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-full text-xs">
              En attente
            </span>
          </div>
          <div class="text-3xl font-bold text-orange-600 mb-1">
            {{ adminStore.stats.pendingRequests }}
          </div>
          <p class="text-sm text-muted-foreground">Demandes</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-2">
            <span class="text-3xl">📝</span>
            <span class="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-xs">
              Publiés
            </span>
          </div>
          <div class="text-3xl font-bold text-purple-600 mb-1">
            {{ adminStore.stats.publishedPosts }}
          </div>
          <p class="text-sm text-muted-foreground">Articles</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-2">
            <span class="text-3xl">🎉</span>
            <span class="px-2 py-1 bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300 rounded-full text-xs">
              À venir
            </span>
          </div>
          <div class="text-3xl font-bold text-pink-600 mb-1">
            {{ adminStore.stats.upcomingActivities }}
          </div>
          <p class="text-sm text-muted-foreground">Activités</p>
        </div>
      </div>

      <!-- Loading state -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        <div v-for="i in 5" :key="i" class="card animate-pulse">
          <div class="h-20 bg-muted rounded"></div>
        </div>
      </div>

      <!-- Pending Requests Alert -->
      <div v-if="adminStore.pendingRequests.length > 0" class="card bg-orange-50 dark:bg-orange-900/20 border-2 border-orange-200 dark:border-orange-800 mb-8">
        <div class="flex items-start space-x-3">
          <svg class="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div class="flex-1">
            <h3 class="font-semibold text-orange-900 dark:text-orange-100 mb-1">
              {{ adminStore.pendingRequests.length }} demande(s) en attente
            </h3>
            <p class="text-sm text-orange-700 dark:text-orange-300 mb-3">
              Des étudiants attendent la validation de leur inscription
            </p>
            <RouterLink to="/admin/requests" class="btn-primary text-sm">
              Voir les demandes
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h2 class="text-2xl font-bold mb-6">Accès rapide</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RouterLink
            v-for="link in quickLinks"
            :key="link.route"
            :to="link.route"
            class="card hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div class="flex items-start space-x-4">
              <div :class="['w-12 h-12 rounded-lg flex items-center justify-center text-2xl', link.color]">
                {{ link.icon }}
              </div>
              <div class="flex-1">
                <h3 class="font-semibold mb-1">{{ link.title }}</h3>
                <p class="text-sm text-muted-foreground">{{ link.description }}</p>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>