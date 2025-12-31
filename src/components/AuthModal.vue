<script setup>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const authStore = useAuthStore()

// État
const mode = ref('login')
const email = ref('')
const password = ref('')
const fullName = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

// Computed
const modalTitle = computed(() => {
  switch (mode.value) {
    case 'login': return 'Connexion'
    case 'signup': return 'Inscription'
    case 'reset': return 'Réinitialiser le mot de passe'
    default: return 'Authentification'
  }
})

const buttonText = computed(() => {
  if (loading.value) return 'Chargement...'
  switch (mode.value) {
    case 'login': return 'Se connecter'
    case 'signup': return "S'inscrire"
    case 'reset': return 'Envoyer le lien'
    default: return 'Valider'
  }
})

// Watcher pour bloquer le scroll quand la modale est ouverte
watch(() => props.show, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

// Méthodes
const closeModal = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  email.value = ''
  password.value = ''
  fullName.value = ''
  confirmPassword.value = ''
  error.value = ''
  success.value = ''
  loading.value = false
}

const switchMode = (newMode) => {
  mode.value = newMode
  error.value = ''
  success.value = ''
}

const handleSubmit = async () => {
  error.value = ''
  success.value = ''

  if (!email.value) {
    error.value = 'Veuillez entrer votre email'
    return
  }

  if (mode.value !== 'reset' && !password.value) {
    error.value = 'Veuillez entrer votre mot de passe'
    return
  }

  if (mode.value === 'signup') {
    if (!fullName.value) {
      error.value = 'Veuillez entrer votre nom complet'
      return
    }
    if (password.value !== confirmPassword.value) {
      error.value = 'Les mots de passe ne correspondent pas'
      return
    }
    if (password.value.length < 6) {
      error.value = 'Le mot de passe doit contenir au moins 6 caractères'
      return
    }
  }

  loading.value = true

  try {
    let result

    switch (mode.value) {
      case 'login':
        result = await authStore.signIn(email.value, password.value)
        if (!result.error) {
          success.value = 'Connexion réussie !'
          setTimeout(() => closeModal(), 1000)
        }
        break

      case 'signup':
        result = await authStore.signUp(email.value, password.value, {
          fullName: fullName.value
        })
        if (!result.error) {
          success.value = 'Inscription réussie ! Vérifiez votre email pour confirmer votre compte.'
          setTimeout(() => switchMode('login'), 3000)
        }
        break

      case 'reset':
        result = await authStore.resetPassword(email.value)
        if (!result.error) {
          success.value = 'Email envoyé ! Vérifiez votre boîte de réception.'
          setTimeout(() => switchMode('login'), 3000)
        }
        break
    }

    if (result.error) {
      error.value = result.error.message || 'Une erreur est survenue'
    }
  } catch (err) {
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleGoogleSignIn = async () => {
  loading.value = true
  error.value = ''

  const { error: googleError } = await authStore.signInWithGoogle()

  if (googleError) {
    error.value = googleError.message || 'Erreur lors de la connexion avec Google'
    loading.value = false
  }
}

const handleOverlayClick = (e) => {
  if (e.target === e.currentTarget) {
    closeModal()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div 
        v-if="show" 
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        @click="handleOverlayClick"
      >
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <!-- Modal -->
        <Transition name="modal-scale">
          <div 
            v-if="show"
            class="relative w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border max-h-[90vh] overflow-y-auto"
            @click.stop
          >
            <!-- Close button -->
            <button
              @click="closeModal"
              class="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors z-10"
              aria-label="Fermer"
              :disabled="loading"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div class="p-6 md:p-8">
              <!-- Header -->
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">
                  A
                </div>
                <h2 class="text-2xl font-bold text-foreground">{{ modalTitle }}</h2>
                <p class="text-sm text-muted-foreground mt-2">
                  <template v-if="mode === 'login'">
                    Connectez-vous pour accéder à votre compte
                  </template>
                  <template v-else-if="mode === 'signup'">
                    Créez votre compte AEMIA
                  </template>
                  <template v-else>
                    Entrez votre email pour réinitialiser
                  </template>
                </p>
              </div>

              <!-- Error message -->
              <Transition name="fade">
                <div v-if="error" class="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
                  </div>
                </div>
              </Transition>

              <!-- Success message -->
              <Transition name="fade">
                <div v-if="success" class="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="text-sm text-green-600 dark:text-green-400">{{ success }}</p>
                  </div>
                </div>
              </Transition>

              <!-- Form -->
              <form @submit.prevent="handleSubmit" class="space-y-4">
                <!-- Full Name (Signup only) -->
                <Transition name="fade">
                  <div v-if="mode === 'signup'">
                    <label for="fullName" class="block text-sm font-medium mb-2 text-foreground">
                      Nom complet <span class="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      v-model="fullName"
                      type="text"
                      class="input"
                      placeholder="Jean Dupont"
                      :disabled="loading"
                      autocomplete="name"
                    />
                  </div>
                </Transition>

                <!-- Email -->
                <div>
                  <label for="email" class="block text-sm font-medium mb-2 text-foreground">
                    Email <span class="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    v-model="email"
                    type="email"
                    class="input"
                    placeholder="votre@email.com"
                    :disabled="loading"
                    autocomplete="email"
                  />
                </div>

                <!-- Password -->
                <Transition name="fade">
                  <div v-if="mode !== 'reset'">
                    <label for="password" class="block text-sm font-medium mb-2 text-foreground">
                      Mot de passe <span class="text-red-500">*</span>
                    </label>
                    <input
                      id="password"
                      v-model="password"
                      type="password"
                      class="input"
                      placeholder="••••••••"
                      :disabled="loading"
                      autocomplete="current-password"
                    />
                    <p v-if="mode === 'signup'" class="text-xs text-muted-foreground mt-1">
                      Minimum 6 caractères
                    </p>
                  </div>
                </Transition>

                <!-- Confirm Password (Signup only) -->
                <Transition name="fade">
                  <div v-if="mode === 'signup'">
                    <label for="confirmPassword" class="block text-sm font-medium mb-2 text-foreground">
                      Confirmer le mot de passe <span class="text-red-500">*</span>
                    </label>
                    <input
                      id="confirmPassword"
                      v-model="confirmPassword"
                      type="password"
                      class="input"
                      placeholder="••••••••"
                      :disabled="loading"
                      autocomplete="new-password"
                    />
                  </div>
                </Transition>

                <!-- Submit button -->
                <button
                  type="submit"
                  class="btn-primary w-full flex items-center justify-center"
                  :disabled="loading"
                >
                  <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ buttonText }}</span>
                </button>
              </form>

              <!-- Divider -->
              <div v-if="mode === 'login'" class="relative my-6">
                <div class="absolute inset-0 flex items-center">
                  <div class="w-full border-t border-border"></div>
                </div>
                <div class="relative flex justify-center text-xs">
                  <span class="px-2 bg-card text-muted-foreground uppercase">Ou continuer avec</span>
                </div>
              </div>

              <!-- Google Sign In -->
              <button
                v-if="mode === 'login'"
                @click="handleGoogleSignIn"
                type="button"
                class="w-full flex items-center justify-center space-x-2 px-4 py-3 border-2 border-border rounded-lg hover:bg-muted transition-all font-medium"
                :disabled="loading"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#4285F4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Continuer avec Google</span>
              </button>

              <!-- Mode switcher -->
              <div class="mt-6 text-center text-sm space-y-2">
                <template v-if="mode === 'login'">
                  <p class="text-muted-foreground">
                    Pas encore de compte ?
                    <button @click="switchMode('signup')" class="link font-semibold" type="button" :disabled="loading">
                      S'inscrire
                    </button>
                  </p>
                  <button @click="switchMode('reset')" class="link text-xs" type="button" :disabled="loading">
                    Mot de passe oublié ?
                  </button>
                </template>

                <template v-else-if="mode === 'signup'">
                  <p class="text-muted-foreground">
                    Déjà un compte ?
                    <button @click="switchMode('login')" class="link font-semibold" type="button" :disabled="loading">
                      Se connecter
                    </button>
                  </p>
                </template>

                <template v-else-if="mode === 'reset'">
                  <button @click="switchMode('login')" class="link font-semibold" type="button" :disabled="loading">
                    ← Retour à la connexion
                  </button>
                </template>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Modal animations */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all 0.3s ease;
}

.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(-20px);
}

/* Fade transition for messages */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>