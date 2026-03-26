<script setup>
import { ref, reactive } from 'vue'

/* ── Config ── Replace with your Supabase project values ── */
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'aemia2024'

/* ── Auth ─────────────────────────────────────────────── */
const authed = ref(false)
const pwInput = ref('')
const pwError = ref(false)

const login = () => {
  if (pwInput.value === ADMIN_PASSWORD) {
    authed.value = true
    pwError.value = false
  } else {
    pwError.value = true
    pwInput.value = ''
  }
}

/* ── Form state ───────────────────────────────────────── */
const submitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref(null)

const emptyForm = () => ({
  title: '',
  date: '',
  year: new Date().getFullYear(),
  location: '',
  description: '',
  long_description: '',
  cover_image: '',
  photos: '',       // comma-separated, split on submit
  participants: '',
  photo_count: '',
  tags: '',         // comma-separated, split on submit
  featured: false,
})

const form = reactive(emptyForm())

const resetForm = () => {
  Object.assign(form, emptyForm())
  submitSuccess.value = false
  submitError.value = null
}

/* ── Submit ───────────────────────────────────────────── */
const submit = async () => {
  submitting.value = true
  submitError.value = null
  submitSuccess.value = false

  const payload = {
    title:            form.title.trim(),
    date:             form.date.trim(),
    year:             Number(form.year),
    location:         form.location.trim(),
    description:      form.description.trim(),
    long_description: form.long_description.trim() || form.description.trim(),
    cover_image:      form.cover_image.trim(),
    photos:           form.photos.split(',').map(s => s.trim()).filter(Boolean),
    participants:     Number(form.participants) || 0,
    photo_count:      Number(form.photo_count) || 0,
    tags:             form.tags.split(',').map(s => s.trim()).filter(Boolean),
    featured:         form.featured,
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/activities`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.message || `HTTP ${res.status}`)
    }

    submitSuccess.value = true
    Object.assign(form, emptyForm())
  } catch (e) {
    submitError.value = e.message
  } finally {
    submitting.value = false
  }
}

const years = Array.from({ length: 2026 - 2013 + 1 }, (_, i) => 2026 - i)
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4">

    <!-- ── LOGIN ── -->
    <div v-if="!authed" class="max-w-sm mx-auto">
      <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-800">
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-14 h-14 bg-primary-100 dark:bg-primary-900 rounded-xl mb-4">
            <svg class="w-7 h-7 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </div>
          <h1 class="text-xl font-bold text-gray-900 dark:text-white">Admin AEMIA</h1>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Accès réservé aux administrateurs</p>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Mot de passe</label>
            <input
              v-model="pwInput"
              type="password"
              placeholder="••••••••"
              @keydown.enter="login"
              :class="[
                'w-full px-4 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition',
                pwError ? 'border-red-400 dark:border-red-600' : 'border-gray-300 dark:border-gray-700'
              ]"
            />
            <p v-if="pwError" class="text-xs text-red-500 mt-1.5">Mot de passe incorrect.</p>
          </div>
          <button
            @click="login"
            class="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm py-2.5 rounded-lg transition"
          >
            Se connecter
          </button>
        </div>
      </div>
    </div>

    <!-- ── FORM ── -->
    <div v-else class="max-w-2xl mx-auto">

      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Nouvelle activité</h1>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Ajouter un événement AEMIA</p>
        </div>
        <button @click="authed = false" class="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition">
          Déconnexion
        </button>
      </div>

      <!-- Success -->
      <div v-if="submitSuccess" class="flex items-center gap-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6">
        <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
        </svg>
        <div class="flex-1">
          <p class="text-sm font-medium text-green-800 dark:text-green-200">Activité ajoutée avec succès !</p>
        </div>
        <button @click="submitSuccess = false" class="text-green-500 hover:text-green-700 text-lg leading-none">&times;</button>
      </div>

      <!-- Error -->
      <div v-if="submitError" class="flex items-center gap-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
        <svg class="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
        <p class="text-sm text-red-700 dark:text-red-300">{{ submitError }}</p>
      </div>

      <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 space-y-6">

        <!-- Title -->
        <div>
          <label class="form-label">Titre <span class="text-red-500">*</span></label>
          <input v-model="form.title" type="text" class="form-input" placeholder="Ex: Journée Internationale des Mathématiques" />
        </div>

        <!-- Date + Year -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">Date <span class="text-red-500">*</span></label>
            <input v-model="form.date" type="text" class="form-input" placeholder="Ex: 14 Mars 2025" />
          </div>
          <div>
            <label class="form-label">Année <span class="text-red-500">*</span></label>
            <select v-model="form.year" class="form-input">
              <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
            </select>
          </div>
        </div>

        <!-- Location -->
        <div>
          <label class="form-label">Lieu <span class="text-red-500">*</span></label>
          <input v-model="form.location" type="text" class="form-input" placeholder="Ex: Université d'Antananarivo" />
        </div>

        <!-- Description -->
        <div>
          <label class="form-label">Description <span class="text-red-500">*</span></label>
          <textarea v-model="form.description" rows="4" class="form-input resize-none" placeholder="Description courte de l'activité…"></textarea>
        </div>

        <!-- Long description -->
        <div>
          <label class="form-label">Description longue <span class="text-gray-400 text-xs font-normal">(optionnel — utilise la description si vide)</span></label>
          <textarea v-model="form.long_description" rows="4" class="form-input resize-none" placeholder="Description détaillée…"></textarea>
        </div>

        <!-- Cover image -->
        <div>
          <label class="form-label">Image de couverture</label>
          <input v-model="form.cover_image" type="text" class="form-input" placeholder="Ex: /activities/nom_image.webp" />
          <p class="text-xs text-gray-400 dark:text-gray-500 mt-1">Chemin relatif dans le dossier public/activities/</p>
        </div>

        <!-- Photos -->
        <div>
          <label class="form-label">Photos <span class="text-gray-400 text-xs font-normal">(séparées par des virgules)</span></label>
          <textarea v-model="form.photos" rows="2" class="form-input resize-none" placeholder="/activities/photo1.webp, /activities/photo2.webp"></textarea>
        </div>

        <!-- Participants + PhotoCount -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">Participants</label>
            <input v-model="form.participants" type="number" min="0" class="form-input" placeholder="0" />
          </div>
          <div>
            <label class="form-label">Nombre de photos</label>
            <input v-model="form.photo_count" type="number" min="0" class="form-input" placeholder="0" />
          </div>
        </div>

        <!-- Tags -->
        <div>
          <label class="form-label">Tags <span class="text-gray-400 text-xs font-normal">(séparés par des virgules)</span></label>
          <input v-model="form.tags" type="text" class="form-input" placeholder="Ex: Événements, Social, Cohésion" />
        </div>

        <!-- Featured -->
        <div class="flex items-center gap-3">
          <button
            @click="form.featured = !form.featured"
            :class="[
              'relative w-11 h-6 rounded-full transition-colors duration-200',
              form.featured ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-700'
            ]"
          >
            <span :class="[
              'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200',
              form.featured ? 'translate-x-5' : 'translate-x-0'
            ]"></span>
          </button>
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer" @click="form.featured = !form.featured">
            Mettre en vedette (carousel)
          </label>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-3 pt-2">
          <button
            @click="submit"
            :disabled="submitting || !form.title || !form.date || !form.location"
            class="flex-1 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2"
          >
            <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
            <span>{{ submitting ? 'Envoi en cours…' : 'Ajouter l\'activité' }}</span>
          </button>
          <button
            @click="resetForm"
            class="px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            Réinitialiser
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.form-label {
  @apply block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5;
}
.form-input {
  @apply w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition;
}
</style>
