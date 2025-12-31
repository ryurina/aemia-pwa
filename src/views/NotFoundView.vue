<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="container-custom">
      <div class="max-w-2xl mx-auto text-center">
        <!-- 404 Animation -->
        <div class="text-9xl font-bold text-primary-600 mb-8 animate-bounce">
          404
        </div>

        <!-- Message -->
        <h1 class="heading-2 mb-4">Page non trouvée</h1>
        <p class="text-xl text-muted-foreground mb-8">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>

        <!-- Search suggestions -->
        <div class="card max-w-md mx-auto mb-8">
          <h3 class="font-semibold mb-4">Pages populaires :</h3>
          <div class="space-y-2">
            <RouterLink to="/" class="block text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors">
              <span class="mr-2">🏠</span> Accueil
            </RouterLink>
            <RouterLink to="/a-propos" class="block text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors">
              <span class="mr-2">ℹ️</span> À propos
            </RouterLink>
            <RouterLink to="/activites" class="block text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors">
              <span class="mr-2">🎉</span> Activités
            </RouterLink>
            <RouterLink to="/blog" class="block text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors">
              <span class="mr-2">📝</span> Blog
            </RouterLink>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap gap-4 justify-center">
          <RouterLink to="/" class="btn-primary">
            <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Retour à l'accueil
          </RouterLink>
          <button @click="goBack" class="btn-outline">
            <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Page précédente
          </button>
        </div>
      </div>
    </div>
  </div>
</template>