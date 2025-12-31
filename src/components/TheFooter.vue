<script setup>
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()

const footerLinks = {
  navigation: [
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/a-propos' },
    { name: 'Activités', path: '/activites' },
    { name: 'Blog', path: '/blog' },
  ],
  ressources: [
    { name: 'Ressources', path: '/ressources' },
    { name: 'Contact', path: '/contact' },
  ],
  legal: [
    { name: "Conditions d'utilisation", path: '/conditions' },
    { name: 'Politique de confidentialité', path: '/confidentialite' },
  ],
}

const socialLinks = [
  {
    name: 'Facebook',
    url: '#',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    name: 'Email',
    url: 'mailto:aemia.dmi@gmail.com',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
]
</script>

<template>
  <footer class="bg-muted border-t border-border">
    <div class="container-custom py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <div
              class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl"
            >
              A
            </div>
            <span class="text-xl font-bold text-foreground">AEMIA</span>
          </div>
          <p class="text-muted-foreground text-sm mb-4 max-w-md">
            Association des Étudiants en Mathématiques et Informatique d'Antananarivo. Fondée en
            2012, nous regroupons environ 700 étudiants.
          </p>
          <div class="space-y-2 text-sm text-muted-foreground">
            <div class="flex items-center space-x-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                ></path>
              </svg>
              <a href="mailto:aemia.dmi@gmail.com" class="hover:text-primary-600 transition-colors">
                aemia.dmi@gmail.com
              </a>
            </div>
            <div class="flex items-center space-x-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                ></path>
              </svg>
              <a href="tel:+261345182539" class="hover:text-primary-600 transition-colors">
                +261 34 51 825 39
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3 class="font-semibold text-foreground mb-4">Navigation</h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.navigation" :key="link.path">
              <RouterLink
                :to="link.path"
                class="text-sm text-muted-foreground hover:text-primary-600 transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold text-foreground mb-4">Ressources</h3>
          <ul class="space-y-2 mb-6">
            <li v-for="link in footerLinks.ressources" :key="link.path">
              <RouterLink
                :to="link.path"
                class="text-sm text-muted-foreground hover:text-primary-600 transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>

          <h3 class="font-semibold text-foreground mb-4">Légal</h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.legal" :key="link.path">
              <RouterLink
                :to="link.path"
                class="text-sm text-muted-foreground hover:text-primary-600 transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-8 border-t border-border">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p class="text-sm text-muted-foreground text-center md:text-left">
            © {{ currentYear }} AEMIA. Tous droits réservés.
          </p>

          <div class="flex items-center space-x-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              :aria-label="social.name"
              class="p-2 rounded-lg hover:bg-background transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="social.icon"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
