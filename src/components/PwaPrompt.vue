<script setup>
import { ref, onMounted } from 'vue'
import { useRegisterSW } from 'virtual:pwa-register/vue'

const showInstallPrompt = ref(false)
const showUpdatePrompt = ref(false)
let deferredPrompt = null

// PWA Update
const {
  needRefresh,
  updateServiceWorker
} = useRegisterSW({
  onRegisteredSW(swUrl, r) {
    console.log('Service Worker registered:', swUrl)
  },
  onRegisterError(error) {
    console.error('Service Worker registration error:', error)
  }
})

// Installation prompt
onMounted(() => {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
    
    // Ne pas montrer la prompt si déjà installé
    if (!window.matchMedia('(display-mode: standalone)').matches) {
      // Attendre 5 secondes avant de montrer la prompt
      setTimeout(() => {
        showInstallPrompt.value = true
      }, 5000)
    }
  })

  // Détecter si l'app est installée
  window.addEventListener('appinstalled', () => {
    console.log('PWA was installed')
    showInstallPrompt.value = false
    deferredPrompt = null
  })

  // Check for updates
  if (needRefresh.value) {
    showUpdatePrompt.value = true
  }
})

const installPwa = async () => {
  if (!deferredPrompt) {
    return
  }

  deferredPrompt.prompt()
  const { outcome } = await deferredPrompt.userChoice

  if (outcome === 'accepted') {
    console.log('User accepted the install prompt')
  }

  deferredPrompt = null
  showInstallPrompt.value = false
}

const dismissInstall = () => {
  showInstallPrompt.value = false
  // Stocker dans localStorage pour ne pas redemander pendant 7 jours
  localStorage.setItem('pwa-install-dismissed', Date.now().toString())
}

const updateApp = async () => {
  await updateServiceWorker()
  showUpdatePrompt.value = false
}

const dismissUpdate = () => {
  showUpdatePrompt.value = false
}
</script>

<template>
  <!-- Install Prompt -->
  <Transition name="slide-up">
    <div
      v-if="showInstallPrompt"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50"
    >
      <div class="card shadow-2xl border-2 border-primary-200 dark:border-primary-800">
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white text-2xl">
            A
          </div>
          <div class="flex-1">
            <h3 class="font-bold mb-1">Installer AEMIA</h3>
            <p class="text-sm text-muted-foreground mb-4">
              Installez l'application pour un accès rapide et hors ligne
            </p>
            <div class="flex space-x-2">
              <button @click="installPwa" class="btn-primary text-sm py-2 px-4">
                Installer
              </button>
              <button @click="dismissInstall" class="btn-secondary text-sm py-2 px-4">
                Plus tard
              </button>
            </div>
          </div>
          <button
            @click="dismissInstall"
            class="flex-shrink-0 p-1 rounded hover:bg-muted transition-colors"
            aria-label="Fermer"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Update Prompt -->
  <Transition name="slide-up">
    <div
      v-if="showUpdatePrompt"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50"
    >
      <div class="card shadow-2xl border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="font-bold mb-1 text-green-900 dark:text-green-100">Mise à jour disponible</h3>
            <p class="text-sm text-green-700 dark:text-green-300 mb-4">
              Une nouvelle version de l'application est disponible
            </p>
            <div class="flex space-x-2">
              <button @click="updateApp" class="bg-green-600 hover:bg-green-700 text-white font-medium text-sm py-2 px-4 rounded-lg transition-colors">
                Mettre à jour
              </button>
              <button @click="dismissUpdate" class="bg-white dark:bg-green-950 text-green-600 dark:text-green-400 font-medium text-sm py-2 px-4 rounded-lg transition-colors">
                Plus tard
              </button>
            </div>
          </div>
          <button
            @click="dismissUpdate"
            class="flex-shrink-0 p-1 rounded hover:bg-green-100 dark:hover:bg-green-800 transition-colors"
            aria-label="Fermer"
          >
            <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>