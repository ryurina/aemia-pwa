<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

/* ─── Data fetch ─────────────────────────────────────── */
const allActivities = ref([])
const loading = ref(true)
const error = ref(null)

const mapActivity = (a) => ({
  ...a,
  coverImage:      a.cover_image,
  longDescription: a.long_description,
  photoCount:      a.photo_count,
})

const fetchData = async () => {
  loading.value = true
  error.value = null
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/activities?order=year.desc,id.desc`,
      {
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
        }
      }
    )
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    allActivities.value = data.map(mapActivity)
  } catch (e) {
    error.value = 'Impossible de charger les données.'
    console.error(e)
  } finally {
    loading.value = false
  }
}

fetchData()
// Re-fetch if route id changes (navigating between activities)
watch(() => route.params.id, fetchData)

/* ─── Derived data ───────────────────────────────────── */
const activity = computed(() =>
  allActivities.value.find(a => a.id === Number(route.params.id))
)

const related = computed(() =>
  allActivities.value.filter(a => a.id !== Number(route.params.id)).slice(0, 3)
)

/* ─── Lightbox ───────────────────────────────────────── */
const lbOpen  = ref(false)
const lbIndex = ref(0)

const openLb = (i) => {
  lbIndex.value = i
  lbOpen.value  = true
  document.body.style.overflow = 'hidden'
}
const closeLb = () => {
  lbOpen.value = false
  document.body.style.overflow = ''
}
const lbPrev = () => {
  lbIndex.value = (lbIndex.value - 1 + activity.value.photos.length) % activity.value.photos.length
}
const lbNext = () => {
  lbIndex.value = (lbIndex.value + 1) % activity.value.photos.length
}

// Keyboard navigation
const onKey = (e) => {
  if (!lbOpen.value) return
  if (e.key === 'ArrowLeft')  lbPrev()
  if (e.key === 'ArrowRight') lbNext()
  if (e.key === 'Escape')     closeLb()
}
window.addEventListener('keydown', onKey)
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})

/* ─── Gradient fallbacks ─────────────────────────────── */
const gradients = [
  'linear-gradient(135deg,#1e40af,#0a1628)',
  'linear-gradient(135deg,#3730a3,#0a1628)',
  'linear-gradient(135deg,#075985,#0a1628)',
]
</script>

<template>
  <div>

    <!-- Loading -->
    <div v-if="loading" class="det-loading">
      <div class="det-spinner"></div>
      <p>Chargement…</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="det-loading">
      <p>{{ error }}</p>
      <RouterLink to="/activites" class="back-btn">← Retour</RouterLink>
    </div>

    <!-- Not found -->
    <div v-else-if="!activity" class="det-loading">
      <div style="font-size:3.5rem;margin-bottom:1rem">🔍</div>
      <h2 style="font-size:1.4rem;font-weight:700;margin-bottom:1rem">Activité introuvable</h2>
      <RouterLink to="/activites" class="back-btn">← Retour aux activités</RouterLink>
    </div>

    <template v-else>

      <!-- ══ HERO ══════════════════════════════════════════ -->
      <section class="det-hero">
        <div class="det-hero-bg" :style="{ backgroundImage: `url(${activity.coverImage})` }"></div>
        <div class="det-hero-overlay"></div>
        <div class="det-hero-body container-custom">
          <!-- Breadcrumb -->
          <nav class="det-crumb">
            <RouterLink to="/activites">Activités</RouterLink>
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
            <span>{{ activity.title }}</span>
          </nav>

          <!-- Tags -->
          <div class="det-tags">
            <span v-for="tag in activity.tags" :key="tag" class="det-tag">{{ tag }}</span>
          </div>

          <h1 class="det-title">{{ activity.title }}</h1>

          <div class="det-meta">
            <span class="det-meta-item">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              {{ activity.date }}
            </span>
            <span class="det-sep">·</span>
            <span class="det-meta-item">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              {{ activity.location }}
            </span>
            <span class="det-sep">·</span>
            <span class="det-meta-item">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              {{ activity.participants }} participants
            </span>
            <span class="det-sep">·</span>
            <span class="det-meta-item">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/>
              </svg>
              {{ activity.photoCount }} photos
            </span>
          </div>
        </div>
      </section>

      <!-- ══ BODY ═══════════════════════════════════════════ -->
      <div class="det-body container-custom">

        <!-- Description -->
        <section class="det-section">
          <h2 class="det-section-title">À propos de l'événement</h2>
          <div class="det-desc">
            <p
              v-for="(para, i) in activity.longDescription.split('\n\n')"
              :key="i"
            >{{ para }}</p>
          </div>
        </section>

        <!-- Gallery -->
        <section class="det-section">
          <div class="det-gallery-head">
            <h2 class="det-section-title">Galerie photos</h2>
            <span class="det-gallery-count">{{ activity.photos.length }} photos</span>
          </div>

          <div class="det-gallery">
            <button
              v-for="(photo, i) in activity.photos"
              :key="i"
              :class="['gal-item', { featured: i === 0 }]"
              @click="openLb(i)"
              :aria-label="`Ouvrir photo ${i + 1}`"
            >
              <img :src="photo" :alt="`${activity.title} — photo ${i + 1}`" loading="lazy"/>
              <div class="gal-fallback">
                <svg width="30" height="30" fill="none" stroke="rgba(255,255,255,0.25)" viewBox="0 0 24 24" stroke-width="1.2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <div class="gal-hover">
                <svg width="22" height="22" fill="none" stroke="white" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                </svg>
              </div>
            </button>
          </div>
        </section>

      </div>

      <!-- ══ RELATED ════════════════════════════════════════ -->
      <section class="det-related">
        <div class="container-custom">
          <h2 class="det-section-title" style="margin-bottom:1.6rem">Autres événements</h2>
          <div class="rel-grid">
            <RouterLink
              v-for="(rel, i) in related"
              :key="rel.id"
              :to="`/activites/${rel.id}`"
              class="rel-card"
            >
              <div class="rel-thumb">
                <img :src="rel.coverImage" :alt="rel.title" loading="lazy"/>
                <div class="rel-fallback" :style="{ background: gradients[i % gradients.length] }"></div>
              </div>
              <div class="rel-info">
                <p class="rel-date">{{ rel.date }}</p>
                <h3 class="rel-title">{{ rel.title }}</h3>
              </div>
            </RouterLink>
          </div>
          <div style="text-align:center;margin-top:2.5rem">
            <RouterLink to="/activites" class="back-btn">← Tous les événements</RouterLink>
          </div>
        </div>
      </section>

      <!-- ══ LIGHTBOX ═══════════════════════════════════════ -->
      <Teleport to="body">
        <div v-if="lbOpen" class="lightbox" @click.self="closeLb" role="dialog" aria-modal="true">
          <button class="lb-close" @click="closeLb" aria-label="Fermer">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <button class="lb-arrow left" @click="lbPrev" aria-label="Photo précédente">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <div class="lb-img-wrap">
            <img
              :src="activity.photos[lbIndex]"
              :alt="`Photo ${lbIndex + 1}`"
              class="lb-img"
            />
          </div>

          <button class="lb-arrow right" @click="lbNext" aria-label="Photo suivante">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <p class="lb-counter">{{ lbIndex + 1 }} / {{ activity.photos.length }}</p>
        </div>
      </Teleport>

    </template>
  </div>
</template>

<style scoped>
/* ── Loading / states ──────────────────────────────── */
.det-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
  color: var(--muted-foreground);
  font-size: 0.95rem;
}
.det-spinner {
  width: 34px; height: 34px;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Hero ──────────────────────────────────────────── */
.det-hero {
  position: relative;
  min-height: 68vh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  background: #060e1c;
}
.det-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-color: #0d1e35;
}
.det-hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, rgba(4,10,22,0.97) 0%, rgba(4,10,22,0.5) 55%, rgba(4,10,22,0.15) 100%),
    linear-gradient(to right, rgba(4,10,22,0.45) 0%, transparent 65%);
}
.det-hero-body {
  position: relative;
  z-index: 2;
  padding-bottom: 4rem;
  padding-top: 2rem;
}

.det-crumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: rgba(147,197,253,0.55);
  margin-bottom: 1.1rem;
}
.det-crumb a { color: inherit; text-decoration: none; transition: color 0.18s; }
.det-crumb a:hover { color: rgba(186,219,255,0.9); }

.det-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 0.9rem; }
.det-tag {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186,219,255,0.75);
  border: 1px solid rgba(186,219,255,0.2);
  background: rgba(186,219,255,0.06);
  padding: 3px 10px;
  border-radius: 3px;
}

.det-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.7rem, 4.5vw, 3.1rem);
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
  max-width: 700px;
  margin-bottom: 1.1rem;
  text-shadow: 0 2px 20px rgba(0,0,0,0.4);
}

.det-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: rgba(186,219,255,0.6);
}
.det-meta-item { display: inline-flex; align-items: center; gap: 5px; }
.det-sep { opacity: 0.3; }

/* ── Body ──────────────────────────────────────────── */
.det-body {
  padding-top: 4rem;
  padding-bottom: 1rem;
  max-width: 860px;
}

.det-section { margin-bottom: 3.5rem; }

.det-section-title {
  font-family: 'Georgia', serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--foreground);
  margin-bottom: 1.1rem;
}

.det-desc p {
  font-size: 0.96rem;
  line-height: 1.88;
  color: var(--muted-foreground);
  margin-bottom: 1rem;
}

/* Gallery */
.det-gallery-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.det-gallery-count {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--muted-foreground);
  background: var(--muted);
  border: 1px solid var(--border);
  padding: 3px 12px;
  border-radius: 999px;
}

.det-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 175px;
  gap: 7px;
}
.gal-item {
  position: relative;
  overflow: hidden;
  border-radius: 7px;
  background: #0d1e35;
  cursor: pointer;
  border: none;
  padding: 0;
}
.gal-item.featured {
  grid-column: span 2;
  grid-row: span 2;
}
.gal-item img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}
.gal-item:hover img { transform: scale(1.07); }

.gal-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f1e35, #162540);
  z-index: 0;
}
.gal-item img + .gal-fallback { z-index: -1; }

.gal-hover {
  position: absolute;
  inset: 0;
  background: rgba(4,10,22,0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  z-index: 2;
  transition: opacity 0.22s ease;
}
.gal-item:hover .gal-hover { opacity: 1; }

/* ── Related ───────────────────────────────────────── */
.det-related {
  background: var(--muted);
  padding: 4rem 0 5rem;
}
.rel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.2rem;
}
.rel-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.rel-card:hover { transform: translateY(-4px); box-shadow: 0 14px 36px rgba(0,0,0,0.1); }

.rel-thumb {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}
.rel-thumb img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
  position: relative;
  z-index: 1;
  transition: transform 0.4s ease;
}
.rel-card:hover .rel-thumb img { transform: scale(1.05); }
.rel-fallback {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.rel-info { padding: 0.85rem 1rem 0.95rem; }
.rel-date {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--muted-foreground);
  margin-bottom: 0.28rem;
}
.rel-title {
  font-family: 'Georgia', serif;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--foreground);
  border: 1px solid var(--border);
  padding: 10px 22px;
  border-radius: 6px;
  text-decoration: none;
  background: var(--card);
  transition: background 0.18s ease, border-color 0.18s ease;
}
.back-btn:hover { background: var(--muted); border-color: var(--foreground); }

/* ── Lightbox ──────────────────────────────────────── */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(2,7,18,0.97);
  display: flex;
  align-items: center;
  justify-content: center;
}
.lb-img-wrap {
  max-width: 92vw;
  max-height: 88vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lb-img {
  max-width: 100%;
  max-height: 88vh;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 28px 90px rgba(0,0,0,0.8);
}
.lb-close {
  position: absolute;
  top: 1.2rem; right: 1.2rem;
  width: 40px; height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.07);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: background 0.18s;
  z-index: 10;
}
.lb-close:hover { background: rgba(255,255,255,0.16); }
.lb-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.06);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background 0.18s;
  z-index: 10;
}
.lb-arrow:hover { background: rgba(255,255,255,0.15); }
.lb-arrow.left  { left: 1.2rem; }
.lb-arrow.right { right: 1.2rem; }
.lb-counter {
  position: absolute;
  bottom: 1.2rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.35);
}
</style>
