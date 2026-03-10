<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const data = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('/resources-L3.json')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    data.value = await res.json()
  } catch (e) {
    error.value = 'Impossible de charger les ressources.'
    console.error(e)
  } finally {
    loading.value = false
  }
})

const colorMap = {
  blue: {
    hero: 'from-blue-50 to-white dark:from-blue-950 dark:to-background',
    badge: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800',
    activeBorder: 'border-blue-500 dark:border-blue-400',
    activeTab: 'bg-blue-600 text-white shadow-md',
    bar: 'bg-blue-500',
    icon: 'text-blue-500',
    hover: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    hoverIcon: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    cardBtn: 'bg-blue-600 hover:bg-blue-700 text-white',
    specBorder: 'border-2 border-blue-400 dark:border-blue-600 bg-blue-600 text-white',
    specBorderInactive:
      'border-2 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950',
  },
  green: {
    hero: 'from-green-50 to-white dark:from-green-950 dark:to-background',
    badge: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
    border: 'border-green-200 dark:border-green-800',
    activeBorder: 'border-green-500 dark:border-green-400',
    activeTab: 'bg-green-600 text-white shadow-md',
    bar: 'bg-green-500',
    icon: 'text-green-500',
    hover: 'group-hover:text-green-600 dark:group-hover:text-green-400',
    hoverIcon: 'group-hover:text-green-600 dark:group-hover:text-green-400',
    cardBtn: 'bg-green-600 hover:bg-green-700 text-white',
    specBorder: 'border-2 border-green-400 dark:border-green-600 bg-green-600 text-white',
    specBorderInactive:
      'border-2 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950',
  },
  purple: {
    hero: 'from-purple-50 to-white dark:from-purple-950 dark:to-background',
    badge: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
    border: 'border-purple-200 dark:border-purple-800',
    activeBorder: 'border-purple-500 dark:border-purple-400',
    activeTab: 'bg-purple-600 text-white shadow-md',
    bar: 'bg-purple-500',
    icon: 'text-purple-500',
    hover: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    hoverIcon: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    cardBtn: 'bg-purple-600 hover:bg-purple-700 text-white',
    specBorder: 'border-2 border-purple-400 dark:border-purple-600 bg-purple-600 text-white',
    specBorderInactive:
      'border-2 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950',
  },
}

const specialtyMeta = {
  MF: { color: 'blue', icon: '∑', shortName: 'Math. Fond.' },
  MA: { color: 'green', icon: '∫', shortName: 'Math. App.' },
  PAAC: { color: 'purple', icon: 'π', shortName: 'PAAC' },
}

const specialties = computed(
  () =>
    data.value?.specialties?.map((sp) => ({
      ...sp,
      id: sp.id.toLowerCase(),
      ...(specialtyMeta[sp.id] || { color: 'blue', icon: '∑', shortName: sp.id }),
    })) ?? [],
)

const activeSpecialty = ref(null)
const activeSemester = ref('S5')
const openSubject = ref(null)

const currentSpecialty = computed(() =>
  specialties.value.find((s) => s.id === activeSpecialty.value),
)

const currentSemester = computed(() => {
  if (!currentSpecialty.value) return null
  return currentSpecialty.value.semesters.find((s) => s.id === activeSemester.value)
})

const selectSpecialty = (id) => {
  activeSpecialty.value = id
  activeSemester.value = 'S5'
  openSubject.value = null
}

const selectSemester = (id) => {
  activeSemester.value = id
  openSubject.value = null
}

const toggleSubject = (id) => {
  openSubject.value = openSubject.value === id ? null : id
}

const typeColor = (type) => {
  if (type === 'Cours') return 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
  if (type === 'Examen')
    return 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
  return 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
}

const c = computed(() => (currentSpecialty.value ? colorMap[currentSpecialty.value.color] : null))
</script>
<template>
  <div>
    <!-- Hero -->
    <section
      :class="[
        'section bg-gradient-to-br transition-all duration-500',
        currentSpecialty
          ? colorMap[currentSpecialty.color].hero
          : 'from-purple-50 to-white dark:from-purple-950 dark:to-background',
      ]"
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
          <span class="text-foreground font-medium">Licence 3</span>
          <template v-if="currentSpecialty">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span class="text-foreground font-medium">{{ currentSpecialty.shortName }}</span>
          </template>
        </div>

        <div class="max-w-4xl mx-auto text-center">
          <div
            class="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4"
          >
            L3
          </div>
          <h1 class="heading-1 mb-4">Licence 3</h1>
          <p class="text-lg text-muted-foreground">
            Choisissez votre spécialité pour accéder aux ressources correspondantes.
          </p>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section class="section -mt-8">
      <div class="container-custom max-w-5xl mx-auto">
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
          class="flex items-start gap-3 bg-red-50 dark:bg-red-950 border border-red-300 dark:border-red-700 rounded-xl p-4"
        >
          <span class="text-xl flex-shrink-0">❌</span>
          <p class="text-sm text-red-800 dark:text-red-200">{{ error }}</p>
        </div>

        <template v-else-if="data">
          <!-- Specialty selection -->
          <div class="mb-10">
            <h2
              class="text-lg font-semibold text-center mb-6 text-muted-foreground uppercase tracking-wider text-sm"
            >
              Choisissez votre spécialité
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                v-for="spec in specialties"
                :key="spec.id"
                @click="selectSpecialty(spec.id)"
                :class="[
                  'relative rounded-xl p-5 text-left transition-all duration-200 group overflow-hidden',
                  activeSpecialty === spec.id
                    ? `${colorMap[spec.color].cardBtn} shadow-lg scale-[1.02]`
                    : `bg-card border-2 ${colorMap[spec.color].border} hover:shadow-md hover:-translate-y-0.5`,
                ]"
              >
                <!-- Accent bar top -->
                <div
                  :class="[
                    'absolute top-0 left-0 right-0 h-1 transition-all',
                    activeSpecialty === spec.id ? 'bg-white/30' : colorMap[spec.color].bar,
                  ]"
                ></div>

                <div class="flex items-start gap-3 mt-1">
                  <span
                    :class="[
                      'text-2xl font-bold font-mono flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg',
                      activeSpecialty === spec.id
                        ? 'bg-white/20 text-white'
                        : `${colorMap[spec.color].badge}`,
                    ]"
                  >
                    {{ spec.icon }}
                  </span>
                  <div>
                    <p
                      :class="[
                        'font-bold text-sm leading-tight',
                        activeSpecialty === spec.id ? 'text-white' : '',
                      ]"
                    >
                      {{ spec.shortName }}
                    </p>
                    <p
                      :class="[
                        'text-xs mt-1 leading-snug',
                        activeSpecialty === spec.id ? 'text-white/80' : 'text-muted-foreground',
                      ]"
                    >
                      {{ spec.name }}
                    </p>
                  </div>
                </div>

                <!-- Check icon if active -->
                <div v-if="activeSpecialty === spec.id" class="absolute top-3 right-3">
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2.5"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          <!-- Content: shown once a specialty is selected -->
          <transition name="fade">
            <div v-if="currentSpecialty && c">
              <!-- Semester Tabs -->
              <div class="flex gap-3 mb-8">
                <button
                  v-for="sem in currentSpecialty.semesters"
                  :key="sem.id"
                  @click="selectSemester(sem.id)"
                  :class="[
                    'px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
                    activeSemester === sem.id
                      ? c.activeTab
                      : 'bg-card border border-border hover:bg-muted',
                  ]"
                >
                  {{ sem.name }}
                </button>
              </div>

              <!-- Subjects accordion -->
              <div class="space-y-3" v-if="currentSemester">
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
                      <span :class="['text-lg', c.icon]">📖</span>
                      <span class="font-semibold text-sm">{{ subject.name }}</span>
                      <span class="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {{ subject.resources.length }} fichier{{
                          subject.resources.length > 1 ? 's' : ''
                        }}
                      </span>
                    </div>
                    <svg
                      :class="[
                        'w-5 h-5 text-muted-foreground transition-transform duration-200 flex-shrink-0',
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
                          <p :class="['font-medium text-sm transition-colors', c.hover]">
                            {{ resource.title }}
                          </p>
                          <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                        </div>
                      </div>
                      <div class="flex items-center gap-3 flex-shrink-0 ml-4">
                        <span
                          :class="[
                            'px-2 py-1 rounded text-xs font-medium',
                            typeColor(resource.type),
                          ]"
                        >
                          {{ resource.type }}
                        </span>
                        <svg
                          :class="['w-4 h-4 text-muted-foreground transition-colors', c.hoverIcon]"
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
            </div>
          </transition>

          <!-- Placeholder if nothing selected -->
          <div v-if="!activeSpecialty" class="text-center py-16 text-muted-foreground">
            <div class="text-5xl mb-4">^</div>
            <p class="text-lg font-medium">
              Sélectionnez une spécialité ci-dessus pour voir les ressources.
            </p>
          </div> </template
        ><!-- end v-else-if="data" -->

        <!-- Navigate to other levels -->
        <div class="mt-16 pt-10 border-t border-border">
          <h3
            class="text-sm font-semibold text-muted-foreground text-center mb-4 uppercase tracking-wider"
          >
            Autres niveaux
          </h3>
          <div class="flex flex-wrap justify-center gap-4">
            <RouterLink
              to="/ressources/L1"
              class="px-6 py-2.5 rounded-lg border-2 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 font-semibold text-sm transition-all"
            >
              Licence 1
            </RouterLink>
            <RouterLink
              to="/ressources/L2"
              class="px-6 py-2.5 rounded-lg border-2 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950 font-semibold text-sm transition-all"
            >
              Licence 2
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
