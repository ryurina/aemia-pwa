<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const data = {
  level: 'L2',
  semesters: [
    {
      id: 'S3',
      name: 'Semestre 3',
      subjects: [
        {
          id: 's3-algebre-lineaire-2',
          name: 'Algèbre Linéaire II',
          resources: [
            { id: 1, title: 'Cours Algèbre Linéaire II', type: 'Cours', url: '/resources/L2/S3/algebre-lineaire-2/cours.pdf', description: 'Approfondissement de l\'algèbre linéaire.' },
            { id: 2, title: 'TD Algèbre Linéaire II', type: 'TD', url: '/resources/L2/S3/algebre-lineaire-2/td.pdf', description: 'Travaux dirigés d\'algèbre linéaire II.' }
          ]
        },
        {
          id: 's3-topologie',
          name: 'Topologie d\'un espace métrique — Cas de Rⁿ',
          resources: [
            { id: 3, title: 'Cours Topologie', type: 'Cours', url: '/resources/L2/S3/topologie/cours.pdf', description: 'Topologie d\'un espace métrique, cas de Rⁿ.' },
            { id: 4, title: 'TD Topologie', type: 'TD', url: '/resources/L2/S3/topologie/td.pdf', description: 'Travaux dirigés de topologie.' }
          ]
        },
        {
          id: 's3-geometrie-applications',
          name: 'Géométrie dans Rⁿ et Applications Différentiables',
          resources: [
            { id: 5, title: 'Cours Géométrie dans Rⁿ', type: 'Cours', url: '/resources/L2/S3/geometrie-applications/cours.pdf', description: 'Géométrie dans Rⁿ et applications différentiables.' },
            { id: 6, title: 'TD Géométrie dans Rⁿ', type: 'TD', url: '/resources/L2/S3/geometrie-applications/td.pdf', description: 'Travaux dirigés de géométrie dans Rⁿ.' }
          ]
        },
        {
          id: 's3-proba-variables-aleatoires',
          name: 'Probabilité et Variables Aléatoires',
          resources: [
            { id: 7, title: 'Cours Probabilité et Variables Aléatoires', type: 'Cours', url: '/resources/L2/S3/proba-variables-aleatoires/cours.pdf', description: 'Probabilités et variables aléatoires.' },
            { id: 8, title: 'TD Probabilité et Variables Aléatoires', type: 'TD', url: '/resources/L2/S3/proba-variables-aleatoires/td.pdf', description: 'Exercices de probabilités et variables aléatoires.' }
          ]
        },
        {
          id: 's3-calcul-numerique-algo',
          name: 'Introduction au Calcul Numérique et Algo',
          resources: [
            { id: 9, title: 'Cours Calcul Numérique et Algo', type: 'Cours', url: '/resources/L2/S3/calcul-numerique-algo/cours.pdf', description: 'Introduction au calcul numérique et algorithmique.' },
            { id: 10, title: 'TD Calcul Numérique et Algo', type: 'TD', url: '/resources/L2/S3/calcul-numerique-algo/td.pdf', description: 'Travaux dirigés de calcul numérique.' }
          ]
        },
        {
          id: 's3-electricite',
          name: 'Électricité',
          resources: [
            { id: 11, title: 'Cours Électricité', type: 'Cours', url: '/resources/L2/S3/electricite/cours.pdf', description: 'Cours d\'électricité du semestre 3.' },
            { id: 12, title: 'TD Électricité', type: 'TD', url: '/resources/L2/S3/electricite/td.pdf', description: 'Travaux dirigés d\'électricité.' }
          ]
        },
        {
          id: 's3-mecanique-generale',
          name: 'Mécanique Générale',
          resources: [
            { id: 13, title: 'Cours Mécanique Générale', type: 'Cours', url: '/resources/L2/S3/mecanique-generale/cours.pdf', description: 'Mécanique générale du semestre 3.' },
            { id: 14, title: 'TD Mécanique Générale', type: 'TD', url: '/resources/L2/S3/mecanique-generale/td.pdf', description: 'Travaux dirigés de mécanique générale.' }
          ]
        },
        {
          id: 's3-optique',
          name: 'Optique',
          resources: [
            { id: 15, title: 'Cours Optique', type: 'Cours', url: '/resources/L2/S3/optique/cours.pdf', description: 'Cours d\'optique du semestre 3.' },
            { id: 16, title: 'TD Optique', type: 'TD', url: '/resources/L2/S3/optique/td.pdf', description: 'Travaux dirigés d\'optique.' }
          ]
        }
      ]
    },
    {
      id: 'S4',
      name: 'Semestre 4',
      subjects: [
        {
          id: 's4-systeme-eq-diff',
          name: 'Système d\'Équations Différentielles',
          resources: [
            { id: 17, title: 'Cours Système d\'Éq. Diff.', type: 'Cours', url: '/resources/L2/S4/systeme-eq-diff/cours.pdf', description: 'Systèmes d\'équations différentielles.' },
            { id: 18, title: 'TD Système d\'Éq. Diff.', type: 'TD', url: '/resources/L2/S4/systeme-eq-diff/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-espace-euclidien-hermitien',
          name: 'Espace Euclidien et Hermitien',
          resources: [
            { id: 19, title: 'Cours Espace Euclidien et Hermitien', type: 'Cours', url: '/resources/L2/S4/espace-euclidien-hermitien/cours.pdf', description: 'Espaces euclidiens et hermitiens.' },
            { id: 20, title: 'TD Espace Euclidien et Hermitien', type: 'TD', url: '/resources/L2/S4/espace-euclidien-hermitien/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-series-integrales',
          name: 'Séries et Intégrales',
          resources: [
            { id: 21, title: 'Cours Séries et Intégrales', type: 'Cours', url: '/resources/L2/S4/series-integrales/cours.pdf', description: 'Séries numériques et intégrales.' },
            { id: 22, title: 'TD Séries et Intégrales', type: 'TD', url: '/resources/L2/S4/series-integrales/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-geometrie-surfaces',
          name: 'Géométrie des Surfaces',
          resources: [
            { id: 23, title: 'Cours Géométrie des Surfaces', type: 'Cours', url: '/resources/L2/S4/geometrie-surfaces/cours.pdf', description: 'Géométrie différentielle des surfaces.' },
            { id: 24, title: 'TD Géométrie des Surfaces', type: 'TD', url: '/resources/L2/S4/geometrie-surfaces/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-loi-proba-tests',
          name: 'Loi des Probabilités et Tests',
          resources: [
            { id: 25, title: 'Cours Loi des Probabilités et Tests', type: 'Cours', url: '/resources/L2/S4/loi-proba-tests/cours.pdf', description: 'Lois de probabilités et tests statistiques.' },
            { id: 26, title: 'TD Loi des Probabilités et Tests', type: 'TD', url: '/resources/L2/S4/loi-proba-tests/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-calcul-numerique-algo',
          name: 'Calcul Numérique et Algorithmique',
          resources: [
            { id: 27, title: 'Cours Calcul Numérique et Algorithmique', type: 'Cours', url: '/resources/L2/S4/calcul-numerique-algo/cours.pdf', description: 'Approfondissement du calcul numérique et algorithmique.' },
            { id: 28, title: 'TD Calcul Numérique et Algorithmique', type: 'TD', url: '/resources/L2/S4/calcul-numerique-algo/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-thermodynamique',
          name: 'Thermodynamique Physique Statistique',
          resources: [
            { id: 29, title: 'Cours Thermodynamique Physique Statistique', type: 'Cours', url: '/resources/L2/S4/thermodynamique/cours.pdf', description: 'Thermodynamique et physique statistique.' },
            { id: 30, title: 'TD Thermodynamique Physique Statistique', type: 'TD', url: '/resources/L2/S4/thermodynamique/td.pdf', description: 'Travaux dirigés.' }
          ]
        },
        {
          id: 's4-mecanique-generale',
          name: 'Mécanique Générale',
          resources: [
            { id: 31, title: 'Cours Mécanique Générale', type: 'Cours', url: '/resources/L2/S4/mecanique-generale/cours.pdf', description: 'Mécanique générale du semestre 4.' },
            { id: 32, title: 'TD Mécanique Générale', type: 'TD', url: '/resources/L2/S4/mecanique-generale/td.pdf', description: 'Travaux dirigés.' }
          ]
        }
      ]
    }
  ]
}

const activeSemester = ref('S3')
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
    <section class="section bg-gradient-to-br from-green-50 to-white dark:from-green-950 dark:to-background">
      <div class="container-custom">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <RouterLink to="/resources" class="hover:text-primary-600 transition-colors">Ressources</RouterLink>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
          <span class="text-foreground font-medium">Licence 2</span>
        </div>

        <div class="max-w-4xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            📘 L2
          </div>
          <h1 class="heading-1 mb-4">Licence 2</h1>
          <p class="text-lg text-muted-foreground">
            Approfondissement en algèbre, topologie, physique et calcul numérique.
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
                ? 'bg-green-600 text-white shadow-md'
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
                <span class="text-green-500 text-lg">📖</span>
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
                    <p class="font-medium text-sm group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                      {{ resource.title }}
                    </p>
                    <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 flex-shrink-0 ml-4">
                  <span :class="['px-2 py-1 rounded text-xs font-medium', typeColor(resource.type)]">
                    {{ resource.type }}
                  </span>
                  <svg class="w-4 h-4 text-muted-foreground group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            <RouterLink to="/resources/L1"
              class="px-6 py-2.5 rounded-lg border-2 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 font-semibold text-sm transition-all">
              🎓 Licence 1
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
