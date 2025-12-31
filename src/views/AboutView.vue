<script setup>
const objectives = [
  {
    icon: '🤝',
    title: 'Inclusion',
    description: 'Regrouper les étudiants de la Mention Mathématiques et Informatique au sein d\'une organisation inclusive, sans discrimination.'
  },
  {
    icon: '💪',
    title: 'Bien-être Physique',
    description: 'Promouvoir la santé et le bien-être physique de nos membres à travers des activités sportives et de détente.'
  },
  {
    icon: '🧠',
    title: 'Bien-être Moral',
    description: 'Créer un environnement de soutien et d\'entraide pour le développement personnel de chacun.'
  },
  {
    icon: '📚',
    title: 'Bien-être Intellectuel',
    description: 'Favoriser l\'excellence académique et l\'apprentissage continu à travers des ressources et ateliers.'
  },
  {
    icon: '👥',
    title: 'Bien-être Social',
    description: 'Développer un réseau solide et des relations durables entre les étudiants de la mention.'
  },
  {
    icon: '💰',
    title: 'Bien-être Économique',
    description: 'Soutenir les membres dans leurs projets professionnels et faciliter l\'accès aux opportunités.'
  },
  {
    icon: '🎓',
    title: 'Bien-être Académique',
    description: 'Accompagner la réussite académique par le partage de connaissances et l\'entraide.'
  },
  {
    icon: '🎯',
    title: 'Activités Variées',
    description: 'Organiser des événements diversifiés favorisant l\'esprit de groupe et la cohésion.'
  },
  {
    icon: '📢',
    title: 'Représentation',
    description: 'Être la voix des étudiants auprès des instances universitaires et défendre leurs intérêts.'
  }
]

const team = [
  {
    role: 'Président',
    name: 'À définir',
    description: 'Direction générale de l\'association'
  },
  {
    role: 'Vice-Président',
    name: 'À définir',
    description: 'Assistance à la direction'
  },
  {
    role: 'Secrétaire Général',
    name: 'À définir',
    description: 'Gestion administrative'
  },
  {
    role: 'Trésorier',
    name: 'À définir',
    description: 'Gestion financière'
  }
]

const stats = [
  { value: '700+', label: 'Étudiants membres' },
  { value: '2012', label: 'Année de fondation' },
  { value: '50+', label: 'Événements organisés' },
  { value: '100%', label: 'Engagement' }
]
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6 animate-fade-in">
            À propos d'<span class="text-primary-600">AEMIA</span>
          </h1>
          <p class="text-xl text-muted-foreground leading-relaxed animate-slide-up">
            L'Association des Étudiants en Mathématiques et Informatique d'Antananarivo est une organisation étudiante dynamique, 
            fondée en 2012, qui regroupe environ 700 étudiants passionnés par les sciences exactes et l'informatique.
          </p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section -mt-16">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="stat in stats" :key="stat.label" class="card text-center hover:shadow-lg transition-shadow">
            <div class="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
              {{ stat.value }}
            </div>
            <p class="text-sm text-muted-foreground">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- History Section -->
    <section class="section bg-muted">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <h2 class="heading-2 text-center mb-12">Notre Histoire</h2>
          
          <div class="space-y-8">
            <div class="card">
              <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    2012
                  </div>
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Fondation</h3>
                  <p class="text-muted-foreground">
                    Création de l'AEMIA par un groupe d'étudiants visionnaires de la Mention Mathématiques et Informatique 
                    de l'Université d'Antananarivo, avec pour objectif de créer une communauté soudée et solidaire.
                  </p>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    📍
                  </div>
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Notre Siège</h3>
                  <p class="text-muted-foreground">
                    Situé au sein de la Mention Mathématiques et Informatique de l'Université d'Antananarivo, 
                    notre siège est un lieu de rencontre et d'échange pour tous les membres.
                  </p>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white text-xl">
                    🎯
                  </div>
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Notre Mission</h3>
                  <p class="text-muted-foreground">
                    Accompagner chaque étudiant dans son parcours académique et personnel, en créant des opportunités 
                    d'apprentissage, de networking et de développement des compétences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Objectives Section -->
    <section class="section">
      <div class="container-custom">
        <h2 class="heading-2 text-center mb-4">Nos Objectifs</h2>
        <p class="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          L'AEMIA s'engage à assurer le bien-être complet de ses membres à travers plusieurs dimensions
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="objective in objectives" 
            :key="objective.title"
            class="card hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div class="text-4xl mb-4">{{ objective.icon }}</div>
            <h3 class="font-semibold text-lg mb-2">{{ objective.title }}</h3>
            <p class="text-sm text-muted-foreground">{{ objective.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section bg-muted">
      <div class="container-custom">
        <h2 class="heading-2 text-center mb-4">Notre Équipe</h2>
        <p class="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Une équipe dévouée au service des étudiants
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div 
            v-for="member in team" 
            :key="member.role"
            class="card text-center"
          >
            <div class="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              {{ member.role.charAt(0) }}
            </div>
            <h3 class="font-semibold text-lg mb-1">{{ member.role }}</h3>
            <p class="text-primary-600 font-medium mb-2">{{ member.name }}</p>
            <p class="text-sm text-muted-foreground">{{ member.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section">
      <div class="container-custom">
        <div class="card bg-gradient-to-br from-primary-600 to-primary-700 text-white text-center max-w-4xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Rejoignez-nous !
          </h2>
          <p class="text-lg mb-8 opacity-90">
            Faites partie d'une communauté dynamique de 700+ étudiants passionnés
          </p>
          <div class="flex flex-wrap gap-4 justify-center">
            <RouterLink to="/contact" class="bg-white text-primary-600 hover:bg-gray-100 font-medium px-8 py-3 rounded-lg transition-colors shadow-lg">
              Nous contacter
            </RouterLink>
            <RouterLink to="/activites" class="border-2 border-white hover:bg-white/10 font-medium px-8 py-3 rounded-lg transition-colors">
              Voir nos activités
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>