<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from './ThemeToggle.vue'
import AuthModal from './AuthModal.vue'

const authStore = useAuthStore()
const isMenuOpen = ref(false)
const showAuthModal = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const openAuthModal = () => {
  showAuthModal.value = true
}

const handleSignOut = async () => {
  await authStore.signOut()
  closeMenu()
}

const navLinks = [
  { name: 'Accueil', path: '/' },
  { name: 'À propos', path: '/a-propos' },
  { name: 'Activités', path: '/activites' },
  { name: 'Ressources', path: '/ressources' },
  // { name: 'Blog', path: '/blog' }, // TODO: décommenter quand le blog sera prêt
  { name: 'Contact', path: '/contact' }
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
    <nav class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink 
          to="/" 
          class="flex items-center space-x-3 group"
          @click="closeMenu"
        >
          <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-primary-700 transition-colors">
            A
          </div>
          <span class="text-xl font-bold text-foreground hidden sm:block">
            AEMIA
          </span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
            active-class="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
          >
            {{ link.name }}
          </RouterLink>
        </div>

        <!-- Right section -->
        <div class="flex items-center space-x-2">
          <!-- Theme Toggle -->
          <ThemeToggle />

          <!-- Auth buttons (Desktop) -->
          <!-- TODO: décommenter quand la connexion sera activée
          <div v-if="!authStore.isAuthenticated" class="hidden md:flex items-center space-x-2">
            <button @click="openAuthModal" class="btn-outline text-sm py-2 px-4">
              Connexion
            </button>
          </div>
          -->

          <!-- User menu (Desktop) -->
          <div v-if="authStore.isAuthenticated" class="hidden md:flex items-center space-x-3">
            <RouterLink
              v-if="authStore.isAdmin"
              to="/admin"
              class="px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors flex items-center space-x-1"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Admin</span>
            </RouterLink>
            <span class="text-sm text-muted-foreground">
              {{ authStore.user?.user_metadata?.full_name || authStore.user?.email }}
            </span>
            <button @click="handleSignOut" class="btn-secondary text-sm py-2 px-4">
              Déconnexion
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMenu"
            class="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              v-if="!isMenuOpen"
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition name="slide-fade">
        <div
          v-if="isMenuOpen"
          class="md:hidden py-4 border-t border-border"
        >
          <div class="flex flex-col space-y-2">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              @click="closeMenu"
              class="px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
              active-class="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
            >
              {{ link.name }}
            </RouterLink>

            <!-- Auth buttons (Mobile) -->
            <!-- TODO: décommenter quand la connexion sera activée
            <div v-if="!authStore.isAuthenticated" class="pt-4 border-t border-border">
              <button @click="openAuthModal(); closeMenu()" class="btn-primary w-full">
                Connexion
              </button>
            </div>
            -->

            <!-- User info (Mobile) -->
            <div v-if="authStore.isAuthenticated" class="pt-4 border-t border-border space-y-2">
              <RouterLink
                v-if="authStore.isAdmin"
                to="/admin"
                @click="closeMenu"
                class="flex items-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-lg font-medium"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Administration</span>
              </RouterLink>
              <div class="px-4 py-2 text-sm text-muted-foreground">
                {{ authStore.user?.user_metadata?.full_name || authStore.user?.email }}
              </div>
              <button @click="handleSignOut" class="btn-secondary w-full">
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </nav>

    <!-- Auth Modal -->
    <AuthModal :show="showAuthModal" @close="showAuthModal = false" />
  </header>
</template>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>