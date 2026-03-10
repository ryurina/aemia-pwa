<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const data = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('/resources-L1.json')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    data.value = await res.json()
    // Set first semester as default once data is loaded
    if (data.value?.semesters?.length) {
      activeSemester.value = data.value.semesters[0].id
    }
  } catch (e) {
    error.value = 'Impossible de charger les ressources.'
    console.error(e)
  } finally {
    loading.value = false
  }
})

const activeSemester = ref('S1')
const openSubject = ref(null)

const currentSemester = computed(() =>
  data.value?.semesters?.find((s) => s.id === activeSemester.value),
)

const selectSemester = (id) => {
  activeSemester.value = id
  openSubject.value = null
}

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
    <section
      class="section bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-background"
    >
      <div class="container-custom">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <RouterLink to="/resources" class="hover:text-primary-600 transition-colors"
            >Ressources</RouterLink
          >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span class="text-foreground font-medium">Licence 1</span>
        </div>

        <div class="max-w-4xl mx-auto text-center">
          <div
            class="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4"
          >
            L1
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
        <!-- Loading -->
        <div
          v-if="loading"
          class="flex items-center justify-center py-20 gap-3 text-muted-foreground"
        >
          <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span class="text-sm">Chargement des ressources…</span>
        </div>

        <!-- Error -->
        <div
          v-else-if="error"
          class="flex items-start gap-3 bg-red-50 dark:bg-red-950 border border-red-300 dark:border-red-700 rounded-xl p-4 mb-10"
        >
          <span class="text-xl flex-shrink-0">❌</span>
          <p class="text-sm text-red-800 dark:text-red-200">{{ error }}</p>
        </div>

        <template v-else-if="data">
          <!-- Warning -->
          <div
            class="flex items-start gap-3 bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 rounded-xl p-4 mb-10"
          >
            <span class="text-xl flex-shrink-0 mt-0.5">⚠️</span>
            <p class="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
              <strong>Avertissement :</strong> Ces documents servent uniquement de support
              complémentaire aux cours magistraux et TD, mais ne les remplacent pas.
            </p>
          </div>

          <!-- Semester Tabs -->
          <div class="flex gap-3 mb-10">
            <button
              v-for="sem in data.semesters"
              :key="sem.id"
              @click="selectSemester(sem.id)"
              :class="[
                'px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
                activeSemester === sem.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-card border border-border hover:bg-muted',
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
                    {{ subject.resources.length }} fichier{{
                      subject.resources.length > 1 ? 's' : ''
                    }}
                  </span>
                </div>
                <svg
                  :class="[
                    'w-5 h-5 text-muted-foreground transition-transform duration-200',
                    openSubject === subject.id ? 'rotate-180' : '',
                  ]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <!-- Resources list -->
              <div
                v-if="openSubject === subject.id"
                class="border-t border-border divide-y divide-border"
              >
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
                      <p
                        class="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                      >
                        {{ resource.title }}
                      </p>
                      <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-3 flex-shrink-0 ml-4">
                    <span
                      :class="['px-2 py-1 rounded text-xs font-medium', typeColor(resource.type)]"
                    >
                      {{ resource.type }}
                    </span>
                    <svg
                      class="w-4 h-4 text-muted-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <!-- Navigate to other levels -->
          <div class="mt-16 pt-10 border-t border-border">
            <h3
              class="text-sm font-semibold text-muted-foreground text-center mb-4 uppercase tracking-wider"
            >
              Autres niveaux
            </h3>
            <div class="flex flex-wrap justify-center gap-4">
              <RouterLink
                to="/ressources/L2"
                class="px-6 py-2.5 rounded-lg border-2 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950 font-semibold text-sm transition-all"
              >
                Licence 2
              </RouterLink>
              <RouterLink
                to="/ressources/L3"
                class="px-6 py-2.5 rounded-lg border-2 border-purple-300 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950 font-semibold text-sm transition-all"
              >
                Licence 3
              </RouterLink>
            </div>
          </div>
        </template>
        <!-- end v-else-if="data" -->
      </div>
    </section>
  </div>
</template>
