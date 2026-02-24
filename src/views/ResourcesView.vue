<script setup>
import { RouterLink } from 'vue-router'

const levels = [
  {
    id: 'L1',
    name: 'Licence 1',
    route: '/ressources/L1',
    description: 'Fondamentaux scientifiques : mathématiques, physique, informatique et langues.',
    icon: '🎓',
    color: 'blue',
  },
  {
    id: 'L2',
    name: 'Licence 2',
    route: '/ressources/L2',
    description: 'Approfondissement en algèbre, topologie, physique et calcul numérique.',
    icon: '📘',
    color: 'green',
  },
  {
    id: 'L3',
    name: 'Licence 3',
    route: '/ressources/L3',
    description: 'Spécialisations avancées, projets et préparation au monde professionnel.',
    icon: '🚀',
    color: 'purple',
  },
]

const colorMap = {
  blue: {
    border: 'border-blue-200 dark:border-blue-800',
    badge: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    bar: 'bg-blue-500',
  },
  green: {
    border: 'border-green-200 dark:border-green-800',
    badge: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
    btn: 'bg-green-600 hover:bg-green-700 text-white',
    bar: 'bg-green-500',
  },
  purple: {
    border: 'border-purple-200 dark:border-purple-800',
    badge: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    bar: 'bg-purple-500',
  },
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background"
    >
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6">Ressources Pédagogiques</h1>
          <p class="text-xl text-muted-foreground">
            Accédez à une bibliothèque de cours et TD organisés par niveau et par matière.
          </p>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section class="section -mt-8">
      <div class="container-custom max-w-4xl mx-auto">
        <!-- Warning Banner -->
        <div
          class="flex items-start gap-3 bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 rounded-xl p-4 mb-12"
        >
          <span class="text-xl flex-shrink-0 mt-0.5">⚠️</span>
          <p class="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Avertissement :</strong> Ces documents servent uniquement de support
            complémentaire aux cours magistraux et TD, mais ne les remplacent pas.
          </p>
        </div>

        <!-- Level Selection Title -->
        <div class="text-center mb-10">
          <h2 class="heading-2 mb-3">Choisissez votre niveau</h2>
          <p class="text-muted-foreground">
            Sélectionnez votre année de Licence pour accéder aux ressources adaptées.
          </p>
        </div>

        <!-- Level Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RouterLink v-for="level in levels" :key="level.id" :to="level.route" class="block group">
            <div
              :class="[
                'card border-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden h-full flex flex-col',
                colorMap[level.color].border,
              ]"
            >
              <!-- Top accent bar -->
              <div :class="['h-1.5 w-full -mt-6 -mx-6 mb-6', colorMap[level.color].bar]"></div>

              <!-- Badge -->
              <div class="mb-4">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider',
                    colorMap[level.color].badge,
                  ]"
                >
                  {{ level.id }}
                </span>
              </div>

              <!-- Icon + Title -->
              <div class="flex items-center gap-3 mb-3">
                <span class="text-3xl">{{ level.icon }}</span>
                <h3 class="text-xl font-bold">{{ level.name }}</h3>
              </div>

              <!-- Description -->
              <p class="text-sm text-muted-foreground mb-6 flex-grow">{{ level.description }}</p>

              <!-- CTA -->
              <div
                :class="[
                  'w-full py-2.5 rounded-lg font-semibold text-sm text-center transition-colors flex items-center justify-center gap-2',
                  colorMap[level.color].btn,
                ]"
              >
                Voir les ressources
                <svg
                  class="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Contribute Section -->
    <section class="section bg-muted mt-8">
      <div class="container-custom">
        <div class="card max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 class="heading-3 mb-4">Contribuez à la bibliothèque</h2>
              <p class="text-muted-foreground mb-6">
                Vous avez des cours ou TD à partager avec la communauté ? Aidez vos camarades en
                contribuant à notre bibliothèque de ressources.
              </p>
              <ul class="space-y-2 text-sm mb-6">
                <li class="flex items-start">
                  <svg
                    class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Partagez vos notes de cours</span>
                </li>
                <li class="flex items-start">
                  <svg
                    class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Aidez la communauté AEMIA</span>
                </li>
                <li class="flex items-start">
                  <svg
                    class="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Gagnez en visibilité</span>
                </li>
              </ul>
              <RouterLink to="/contact" class="btn-primary"> Proposer une ressource </RouterLink>
            </div>
            <div class="text-center">
              <div class="text-8xl mb-4">📚</div>
              <p class="text-sm text-muted-foreground">Format accepté : PDF uniquement.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
