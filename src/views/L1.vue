<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

// Import the JSON data — place resources-L1.json in your public folder
// and fetch it, or import directly if using Vite static imports.
// Here we define the data inline matching resources-L1.json structure.
const data = {
  level: 'L1',
  semesters: [
    {
      id: 'S1',
      name: 'Semestre 1',
      subjects: [
        {
          id: 's1-algebre-lineaire',
          name: 'Algèbre Linéaire',
          resources: [
            { id: 1, title: 'Cours Algèbre Linéaire', type: 'Cours', url: '/resources/L1/S1/algebre-lineaire/cours.pdf', description: 'Cours complet d\'algèbre linéaire S1.' },
            { id: 2, title: 'TD Algèbre Linéaire', type: 'TD', url: '/resources/L1/S1/algebre-lineaire/td.pdf', description: 'Travaux dirigés d\'algèbre linéaire.' }
          ]
        },
        {
          id: 's1-analyse-base',
          name: 'Analyse de Base',
          resources: [
            { id: 3, title: 'Cours Analyse de Base', type: 'Cours', url: '/resources/L1/S1/analyse-base/cours.pdf', description: 'Introduction à l\'analyse mathématique.' },
            { id: 4, title: 'TD Analyse de Base', type: 'TD', url: '/resources/L1/S1/analyse-base/td.pdf', description: 'Exercices et travaux dirigés d\'analyse.' }
          ]
        },
        {
          id: 's1-geometrie',
          name: 'Géométrie',
          resources: [
            { id: 5, title: 'Cours Géométrie', type: 'Cours', url: '/resources/L1/S1/geometrie/cours.pdf', description: 'Géométrie du semestre 1.' },
            { id: 6, title: 'TD Géométrie', type: 'TD', url: '/resources/L1/S1/geometrie/td.pdf', description: 'Travaux dirigés de géométrie.' }
          ]
        },
        {
          id: 's1-proba-stat',
          name: 'Probabilité et Statistique',
          resources: [
            { id: 7, title: 'Cours Probabilité et Statistique', type: 'Cours', url: '/resources/L1/S1/proba-stat/cours.pdf', description: 'Introduction aux probabilités et statistiques.' },
            { id: 8, title: 'TD Probabilité et Statistique', type: 'TD', url: '/resources/L1/S1/proba-stat/td.pdf', description: 'Exercices de probabilités et statistiques.' }
          ]
        },
        {
          id: 's1-physique',
          name: 'Physique',
          resources: [
            { id: 9, title: 'Cours Physique', type: 'Cours', url: '/resources/L1/S1/physique/cours.pdf', description: 'Cours de physique du semestre 1.' },
            { id: 10, title: 'TD Physique', type: 'TD', url: '/resources/L1/S1/physique/td.pdf', description: 'Travaux dirigés de physique.' }
          ]
        },
        {
          id: 's1-francais',
          name: 'Français',
          resources: [
            { id: 11, title: 'Cours Français', type: 'Cours', url: '/resources/L1/S1/francais/cours.pdf', description: 'Cours de français du semestre 1.' }
          ]
        },
        {
          id: 's1-ntic',
          name: 'NTIC',
          resources: [
            { id: 12, title: 'Cours NTIC', type: 'Cours', url: '/resources/L1/S1/ntic/cours.pdf', description: 'Nouvelles technologies de l\'information et de la communication.' }
          ]
        }
      ]
    },
    {
      id: 'S2',
      name: 'Semestre 2',
      subjects: [
        {
          id: 's2-geo-eq-diff',
          name: 'Géométrie et Équations Différentielles',
          resources: [
            { id: 13, title: 'Cours Géométrie et Éq. Diff.', type: 'Cours', url: '/resources/L1/S2/geo-eq-diff/cours.pdf', description: 'Géométrie et introduction aux équations différentielles.' },
            { id: 14, title: 'TD Géométrie et Éq. Diff.', type: 'TD', url: '/resources/L1/S2/geo-eq-diff/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's2-physique',
          name: 'Physique',
          resources: [
            { id: 15, title: 'Cours Physique', type: 'Cours', url: '/resources/L1/S2/physique/cours.pdf', description: 'Cours de physique du semestre 2.' },
            { id: 16, title: 'TD Physique', type: 'TD', url: '/resources/L1/S2/physique/td.pdf', description: 'Travaux dirigés de physique.' }
          ]
        },
        {
          id: 's2-fonctions-numeriques',
          name: 'Fonctions Numériques',
          resources: [
            { id: 17, title: 'Cours Fonctions Numériques', type: 'Cours', url: '/resources/L1/S2/fonctions-numeriques/cours.pdf', description: 'Étude des fonctions numériques.' },
            { id: 18, title: 'TD Fonctions Numériques', type: 'TD', url: '/resources/L1/S2/fonctions-numeriques/td.pdf', description: 'Exercices sur les fonctions numériques.' }
          ]
        },
        {
          id: 's2-proba-stat',
          name: 'Probabilité et Statistique',
          resources: [
            { id: 19, title: 'Cours Probabilité et Statistique', type: 'Cours', url: '/resources/L1/S2/proba-stat/cours.pdf', description: 'Approfondissement des probabilités et statistiques.' },
            { id: 20, title: 'TD Probabilité et Statistique', type: 'TD', url: '/resources/L1/S2/proba-stat/td.pdf', description: 'Exercices de probabilités et statistiques.' }
          ]
        },
        {
          id: 's2-informatique',
          name: 'Informatique',
          resources: [
            { id: 21, title: 'Cours Informatique', type: 'Cours', url: '/resources/L1/S2/informatique/cours.pdf', description: 'Introduction à l\'informatique.' },
            { id: 22, title: 'TD Informatique', type: 'TD', url: '/resources/L1/S2/informatique/td.pdf', description: 'Travaux dirigés d\'informatique.' }
          ]
        },
        {
          id: 's2-mecanique-generale',
          name: 'Mécanique Générale',
          resources: [
            { id: 23, title: 'Cours Mécanique Générale', type: 'Cours', url: '/resources/L1/S2/mecanique-generale/cours.pdf', description: 'Cours de mécanique générale.' },
            { id: 24, title: 'TD Mécanique Générale', type: 'TD', url: '/resources/L1/S2/mecanique-generale/td.pdf', description: 'Travaux dirigés de mécanique générale.' }
          ]
        },
        {
          id: 's2-algebre',
          name: 'Algèbre',
          resources: [
            { id: 25, title: 'Cours Algèbre', type: 'Cours', url: '/resources/L1/S2/algebre/cours.pdf', description: 'Cours d\'algèbre du semestre 2.' },
            { id: 26, title: 'TD Algèbre', type: 'TD', url: '/resources/L1/S2/algebre/td.pdf', description: 'Travaux dirigés d\'algèbre.' }
          ]
        }
      ]
    }
  ]
}

const activeSemester = ref('S1')
const openSubject = ref(null)

const currentSemester = computed(() =>
  data.semesters.find(s => s.id === activeSemester.value)
)

const toggleSubject = (id) => {
  openSubject.value = openSubject.value === id ? null : id
}

const typeColor = (type) => {
  return type === 'Cours'
    ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
    : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="section bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-background">
      <div class="container-custom">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <RouterLink to="/resources" class="hover:text-primary-600 transition-colors">Ressources</RouterLink>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
          <span class="text-foreground font-medium">Licence 1</span>
        </div>

        <div class="max-w-4xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            🎓 L1
          </div>
          <h1 class="heading-1 mb-4">Licence 1</h1>
          <p class="text-lg text-muted-foreground">
            Fondamentaux scientifiques : mathématiques, physique, informatique et langues.
          </p>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="section -mt-8">
      <div class="container-custom max-w-4xl mx-auto">

        <!-- Warning -->
        <div class="flex items-start gap-3 bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 rounded-xl p-4 mb-10">
          <span class="text-xl flex-shrink-0 mt-0.5">⚠️</span>
          <p class="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Avertissement :</strong> Ces documents servent uniquement de support complémentaire aux cours magistraux et TD, mais ne les remplacent pas.
          </p>
        </div>

        <!-- Semester Tabs -->
        <div class="flex gap-3 mb-10">
          <button
            v-for="sem in data.semesters"
            :key="sem.id"
            @click="activeSemester = sem.id; openSubject = null"
            :class="[
              'px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
              activeSemester === sem.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-card border border-border hover:bg-muted'
            ]"
          >
            {{ sem.name }}
          </button>
        </div>

        <!-- Subjects accordion -->
        <div class="space-y-3">
          <div
            v-for="subject in currentSemester.subjects"
            :key="subject.id"
            class="border border-border rounded-xl overflow-hidden"
          >
            <!-- Subject header -->
            <button
              @click="toggleSubject(subject.id)"
              class="w-full flex items-center justify-between px-5 py-4 bg-card hover:bg-muted transition-colors text-left"
            >
              <div class="flex items-center gap-3">
                <span class="text-blue-500 text-lg">📖</span>
                <span class="font-semibold">{{ subject.name }}</span>
                <span class="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {{ subject.resources.length }} fichier{{ subject.resources.length > 1 ? 's' : '' }}
                </span>
              </div>
              <svg
                :class="['w-5 h-5 text-muted-foreground transition-transform duration-200', openSubject === subject.id ? 'rotate-180' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Resources list -->
            <div v-if="openSubject === subject.id" class="border-t border-border divide-y divide-border">
              <a
                v-for="resource in subject.resources"
                :key="resource.id"
                :href="resource.url"
                target="_blank"
                class="flex items-center justify-between px-5 py-3 hover:bg-muted transition-colors group"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">📄</span>
                  <div>
                    <p class="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {{ resource.title }}
                    </p>
                    <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 flex-shrink-0 ml-4">
                  <span :class="['px-2 py-1 rounded text-xs font-medium', typeColor(resource.type)]">
                    {{ resource.type }}
                  </span>
                  <svg class="w-4 h-4 text-muted-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>

        <!-- Navigate to other levels -->
        <div class="mt-16 pt-10 border-t border-border">
          <h3 class="text-sm font-semibold text-muted-foreground text-center mb-4 uppercase tracking-wider">Autres niveaux</h3>
          <div class="flex flex-wrap justify-center gap-4">
            <RouterLink to="/resources/L2"
              class="px-6 py-2.5 rounded-lg border-2 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950 font-semibold text-sm transition-all">
              📘 Licence 2
            </RouterLink>
            <RouterLink to="/resources/L3"
              class="px-6 py-2.5 rounded-lg border-2 border-purple-300 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950 font-semibold text-sm transition-all">
              🚀 Licence 3
            </RouterLink>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>
