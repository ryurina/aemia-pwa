<script setup>
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

const contactInfo = [
  {
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    label: 'Email',
    value: 'aemia.dmi@gmail.com',
    link: 'mailto:aemia.dmi@gmail.com'
  },
  {
    icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    label: 'Téléphone',
    value: '+261 34 51 825 39',
    link: 'tel:+261345182539'
  },
  {
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    label: 'Adresse',
    value: 'Mention Mathématiques et Informatique, Université d\'Antananarivo',
    link: null
  }
]

const socialLinks = [
  {
    name: 'Facebook',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
    url: '#'
  },
  {
    name: 'Email',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    url: 'mailto:aemia.dmi@gmail.com'
  }
]

const handleSubmit = async () => {
  error.value = ''
  success.value = false
  
  // Validation
  if (!form.value.name || !form.value.email || !form.value.message) {
    error.value = 'Veuillez remplir tous les champs obligatoires'
    return
  }

  // Validation email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    error.value = 'Veuillez entrer une adresse email valide'
    return
  }

  loading.value = true

  try {
    // Récupérer l'IP et User Agent (optionnel)
    let ipAddress = null
    let userAgent = navigator.userAgent

    // Tenter de récupérer l'IP (optionnel)
    try {
      const ipResponse = await fetch('https://api.ipify.org?format=json')
      const ipData = await ipResponse.json()
      ipAddress = ipData.ip
    } catch (err) {
      console.log('Could not fetch IP:', err)
    }

    // Enregistrer le message dans Supabase
    const { data, error: supabaseError } = await supabase
      .from('contact_messages')
      .insert({
        name: form.value.name,
        email: form.value.email,
        subject: form.value.subject || 'Sans sujet',
        message: form.value.message,
        ip_address: ipAddress,
        user_agent: userAgent
      })
      .select()
      .single()

    if (supabaseError) throw supabaseError

    // Succès
    success.value = true
    form.value = {
      name: '',
      email: '',
      subject: '',
      message: ''
    }

    // Masquer le message de succès après 5 secondes
    setTimeout(() => {
      success.value = false
    }, 5000)

  } catch (err) {
    console.error('Error sending message:', err)
    error.value = 'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer ou nous contacter directement par email.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6">
            Contactez-nous
          </h1>
          <p class="text-xl text-muted-foreground">
            Une question, une suggestion ou envie de nous rejoindre ? N'hésitez pas à nous écrire !
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section -mt-8">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Contact Info -->
          <div class="lg:col-span-1 space-y-6">
            <div class="card">
              <h2 class="text-xl font-bold mb-6">Informations de contact</h2>
              
              <div class="space-y-6">
                <div v-for="info in contactInfo" :key="info.label">
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0 w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="info.icon" />
                      </svg>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-medium text-muted-foreground mb-1">{{ info.label }}</p>
                      <a 
                        v-if="info.link" 
                        :href="info.link"
                        class="text-foreground hover:text-primary-600 transition-colors break-words"
                      >
                        {{ info.value }}
                      </a>
                      <p v-else class="text-foreground break-words">{{ info.value }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div class="card">
              <h3 class="font-semibold mb-4">Suivez-nous</h3>
              <div class="flex space-x-3">
                <a
                  v-for="social in socialLinks"
                  :key="social.name"
                  :href="social.url"
                  :aria-label="social.name"
                  class="w-10 h-10 bg-muted hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="social.icon" />
                  </svg>
                </a>
              </div>
            </div>

            <!-- Hours -->
            <div class="card">
              <h3 class="font-semibold mb-4">Horaires</h3>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Lundi - Vendredi</span>
                  <span class="font-medium">8h - 17h</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Samedi</span>
                  <span class="font-medium">9h - 12h</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Dimanche</span>
                  <span class="font-medium">Fermé</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-2">
            <div class="card">
              <h2 class="text-xl font-bold mb-6">Envoyez-nous un message</h2>

              <!-- Success Message -->
              <Transition name="fade">
                <div v-if="success" class="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-green-600 dark:text-green-400">Message envoyé avec succès !</p>
                      <p class="text-sm text-green-600 dark:text-green-400 mt-1">Nous vous répondrons dans les plus brefs délais.</p>
                    </div>
                  </div>
                </div>
              </Transition>

              <!-- Error Message -->
              <Transition name="fade">
                <div v-if="error" class="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
                  </div>
                </div>
              </Transition>

              <form @submit.prevent="handleSubmit" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label for="name" class="block text-sm font-medium mb-2">
                      Nom complet <span class="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      v-model="form.name"
                      type="text"
                      class="input"
                      placeholder="Votre nom"
                      :disabled="loading"
                      required
                    />
                  </div>

                  <div>
                    <label for="email" class="block text-sm font-medium mb-2">
                      Email <span class="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      class="input"
                      placeholder="votre@email.com"
                      :disabled="loading"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label for="subject" class="block text-sm font-medium mb-2">
                    Sujet
                  </label>
                  <input
                    id="subject"
                    v-model="form.subject"
                    type="text"
                    class="input"
                    placeholder="Sujet de votre message"
                    :disabled="loading"
                  />
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium mb-2">
                    Message <span class="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    class="textarea"
                    rows="6"
                    placeholder="Votre message..."
                    :disabled="loading"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="btn-primary w-full md:w-auto flex items-center justify-center"
                  :disabled="loading"
                >
                  <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span v-if="!loading">Envoyer le message</span>
                  <span v-else>Envoi en cours...</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="section bg-muted">
      <div class="container-custom">
        <div class="card">
          <h2 class="text-xl font-bold mb-6">Nous trouver</h2>
          <div class="aspect-video bg-secondary-200 dark:bg-secondary-800 rounded-lg flex items-center justify-center">
            <div class="text-center text-muted-foreground">
              <svg class="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p class="text-sm">Carte à intégrer (Google Maps)</p>
              <p class="text-xs mt-2">Mention Mathématiques et Informatique<br />Université d'Antananarivo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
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