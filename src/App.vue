<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useThemeStore } from './stores/theme'
import { useAuthStore } from './stores/auth'
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
import PwaPrompt from './components/PwaPrompt.vue'

const themeStore = useThemeStore()
const authStore = useAuthStore()

onMounted(async () => {
  // Initialiser le thème au chargement de l'app
  themeStore.initTheme()
  
  // Initialiser l'authentification
  await authStore.initAuth()
})
</script>

<template>
  <div id="app" class="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col">
    <TheHeader />
    
    <main class="flex-grow">
      <RouterView />
    </main>
    
    <TheFooter />
    
    <!-- PWA Install Prompt -->
    <PwaPrompt />
  </div>
</template>