<script setup>
import { ref, computed } from 'vue'

const selectedCategory = ref('all')

const categories = [
  { id: 'all', name: 'Toutes', icon: '📋' },
  { id: 'event', name: 'Événements', icon: '🎉' },
  { id: 'workshop', name: 'Ateliers', icon: '🛠️' },
  { id: 'competition', name: 'Compétitions', icon: '🏆' },
  { id: 'social', name: 'Activités sociales', icon: '🤝' }
]

const activities = [
  {
    id: 1,
    title: 'Hackathon AEMIA 2024',
    category: 'competition',
    date: '15 Janvier 2024',
    location: 'Campus Universitaire',
    description: 'Un hackathon de 48h pour développer des solutions innovantes aux problèmes locaux.',
    image: '🏆',
    participants: 120,
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'Atelier Intelligence Artificielle',
    category: 'workshop',
    date: '20 Janvier 2024',
    location: 'Salle B203',
    description: 'Introduction pratique au Machine Learning et Deep Learning avec Python.',
    image: '🤖',
    participants: 45,
    status: 'upcoming'
  },
  {
    id: 3,
    title: 'Tournoi de Football Inter-Promo',
    category: 'social',
    date: '25 Janvier 2024',
    location: 'Terrain Universitaire',
    description: 'Compétition sportive amicale entre les différentes promotions.',
    image: '⚽',
    participants: 80,
    status: 'upcoming'
  },
  {
    id: 4,
    title: 'Conférence: Cybersécurité',
    category: 'event',
    date: '10 Décembre 2023',
    location: 'Amphithéâtre A',
    description: 'Conférence sur les enjeux de la cybersécurité à Madagascar.',
    image: '🔒',
    participants: 200,
    status: 'past'
  },
  {
    id: 5,
    title: 'Coding Bootcamp',
    category: 'workshop',
    date: '5 Décembre 2023',
    location: 'Laboratoire Info',
    description: 'Bootcamp intensif de programmation web (HTML, CSS, JavaScript).',
    image: '💻',
    participants: 60,
    status: 'past'
  },
  {
    id: 6,
    title: 'Soirée de Gala AEMIA',
    category: 'social',
    date: '15 Novembre 2023',
    location: 'Hôtel Colbert',
    description: 'Soirée festive annuelle de l\'association avec remise de prix.',
    image: '🎊',
    participants: 150,
    status: 'past'
  }
]

const filteredActivities = computed(() => {
  if (selectedCategory.value === 'all') {
    return activities
  }
  return activities.filter(activity => activity.category === selectedCategory.value)
})

const upcomingActivities = computed(() => 
  filteredActivities.value.filter(a => a.status === 'upcoming')
)

const pastActivities = computed(() => 
  filteredActivities.value.filter(a => a.status === 'past')
)

const getCategoryName = (categoryId) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : categoryId
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6">
            Nos Activités
          </h1>
          <p class="text-xl text-muted-foreground">
            Découvrez les événements, ateliers et activités organisés par l'AEMIA pour enrichir votre expérience universitaire.
          </p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="section -mt-16">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">50+</div>
            <p class="text-sm text-muted-foreground">Événements/an</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">500+</div>
            <p class="text-sm text-muted-foreground">Participants</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">20+</div>
            <p class="text-sm text-muted-foreground">Ateliers</p>
          </div>
          <div class="card text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">10+</div>
            <p class="text-sm text-muted-foreground">Compétitions</p>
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

        <!-- Upcoming Activities -->
        <div v-if="upcomingActivities.length > 0" class="mb-16">
          <h2 class="heading-2 mb-8">
            <span class="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              À venir
            </span>
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="activity in upcomingActivities"
              :key="activity.id"
              class="card hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
            >
              <!-- Image/Icon -->
              <div class="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900 dark:to-primary-950 rounded-lg flex items-center justify-center mb-4">
                <span class="text-6xl">{{ activity.image }}</span>
              </div>

              <!-- Category Badge -->
              <span class="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full mb-3">
                {{ getCategoryName(activity.category) }}
              </span>

              <!-- Title -->
              <h3 class="text-xl font-bold mb-2">{{ activity.title }}</h3>

              <!-- Description -->
              <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
                {{ activity.description }}
              </p>

              <!-- Meta Info -->
              <div class="space-y-2 text-sm">
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ activity.date }}
                </div>
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {{ activity.location }}
                </div>
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {{ activity.participants }} participants
                </div>
              </div>

              <!-- CTA -->
              <button class="btn-primary w-full mt-4">
                S'inscrire
              </button>
            </div>
          </div>
        </div>

        <!-- Past Activities -->
        <div v-if="pastActivities.length > 0">
          <h2 class="heading-2 mb-8">Événements passés</h2>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="activity in pastActivities"
              :key="activity.id"
              class="card hover:shadow-lg transition-all opacity-90 hover:opacity-100"
            >
              <!-- Image/Icon -->
              <div class="w-full h-48 bg-gradient-to-br from-secondary-100 to-secondary-50 dark:from-secondary-900 dark:to-secondary-950 rounded-lg flex items-center justify-center mb-4">
                <span class="text-6xl grayscale">{{ activity.image }}</span>
              </div>

              <!-- Category Badge -->
              <span class="inline-block px-3 py-1 bg-secondary-100 dark:bg-secondary-900 text-secondary-700 dark:text-secondary-300 text-xs font-medium rounded-full mb-3">
                {{ getCategoryName(activity.category) }}
              </span>

              <!-- Title -->
              <h3 class="text-xl font-bold mb-2">{{ activity.title }}</h3>

              <!-- Description -->
              <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
                {{ activity.description }}
              </p>

              <!-- Meta Info -->
              <div class="space-y-2 text-sm">
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ activity.date }}
                </div>
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {{ activity.participants }} participants
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredActivities.length === 0" class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-xl font-semibold mb-2">Aucune activité trouvée</h3>
          <p class="text-muted-foreground mb-6">
            Essayez de changer de catégorie pour voir plus d'activités
          </p>
          <button @click="selectedCategory = 'all'" class="btn-primary">
            Voir toutes les activités
          </button>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section bg-muted">
      <div class="container-custom">
        <div class="card max-w-4xl mx-auto text-center">
          <h2 class="heading-2 mb-4">Proposez une activité</h2>
          <p class="text-muted-foreground mb-6">
            Vous avez une idée d'événement ou d'atelier ? Partagez-la avec nous !
          </p>
          <RouterLink to="/contact" class="btn-primary">
            Nous contacter
          </RouterLink>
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