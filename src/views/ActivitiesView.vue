<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

/* ─── Data ───────────────────────────────────────────── */
const activities = ref([])
const loading = ref(true)
const error = ref(null)

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

onMounted(async () => {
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
    // Map snake_case from Supabase to camelCase used in template
    activities.value = data.map(a => ({
      ...a,
      coverImage:      a.cover_image,
      longDescription: a.long_description,
      photoCount:      a.photo_count,
    }))
  } catch (e) {
    error.value = 'Impossible de charger les activités.'
    console.error(e)
  } finally {
    loading.value = false
  }
})

/* ─── Carousel ───────────────────────────────────────── */
const slides = computed(() => activities.value.filter(a => a.featured))

const currentSlide = ref(0)
let timer = null

const goTo = (i) => {
  currentSlide.value = (i + slides.value.length) % slides.value.length
}
const next = () => goTo(currentSlide.value + 1)
const prev = () => goTo(currentSlide.value - 1)

const startAuto = () => {
  stopAuto()
  if (slides.value.length > 1) timer = setInterval(next, 5000)
}
const stopAuto = () => { clearInterval(timer); timer = null }

// Start autoplay once slides are populated from fetch
watch(slides, (val) => {
  if (val.length > 1) startAuto()
}, { immediate: true })

onUnmounted(stopAuto)

/* ─── Gradient fallbacks per card index ──────────────── */
const gradients = [
  'linear-gradient(135deg,#1e40af,#0a1628)',
  'linear-gradient(135deg,#3730a3,#0a1628)',
  'linear-gradient(135deg,#075985,#0a1628)',
  'linear-gradient(135deg,#1e3a5f,#0a1628)',
  'linear-gradient(135deg,#155e75,#0a1628)',
  'linear-gradient(135deg,#1d4ed8,#1e1b4b)',
  'linear-gradient(135deg,#4338ca,#0a1628)',
  'linear-gradient(135deg,#0369a1,#0a1628)',
]

/* ─── Year filter ─────────────────────────────────────── */
const selectedYear = ref('all')
const years = ['all', 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013]

const filteredActivities = computed(() => {
  if (selectedYear.value === 'all') return activities.value
  return activities.value.filter(a => a.year === selectedYear.value)
})
</script>

<template>
  <div class="acts-page">

    <!-- ═══ LOADING ══════════════════════════════════════ -->
    <div v-if="loading" class="acts-loading">
      <div class="acts-spinner"></div>
      <p>Chargement des activités…</p>
    </div>

    <!-- ═══ ERROR ════════════════════════════════════════ -->
    <div v-else-if="error" class="acts-error">
      <p>{{ error }}</p>
    </div>

    <template v-else>

      <!-- ═══ HERO CAROUSEL ════════════════════════════════ -->
      <section
        v-if="slides.length"
        class="carousel"
        @mouseenter="stopAuto"
        @mouseleave="startAuto"
        aria-label="Événements en vedette"
      >
        <!-- Slides -->
        <div class="carousel-track" :aria-live="'polite'">
          <div
            v-for="(slide, i) in slides"
            :key="slide.id"
            :class="['c-slide', { active: i === currentSlide }]"
            :aria-hidden="i !== currentSlide"
          >
            <div class="c-bg" :style="{ backgroundImage: `url(${slide.coverImage})` }"></div>
            <div class="c-overlay"></div>

            <div class="c-caption container-custom">
              <p class="c-eyebrow">Événement AEMIA</p>
              <h2 class="c-title">{{ slide.title }}</h2>
              <p class="c-sub">
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                {{ slide.location }} &nbsp;·&nbsp;
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                {{ slide.date }}
              </p>
              <RouterLink :to="`/activites/${slide.id}`" class="c-btn">
                Voir l'album
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="c-progress-wrap">
          <div
            v-for="(_, i) in slides"
            :key="i"
            class="c-progress-track"
            @click="goTo(i)"
          >
            <div :class="['c-progress-bar', { active: i === currentSlide }]"></div>
          </div>
        </div>

        <!-- Arrows -->
        <button class="c-arrow left" @click="prev" aria-label="Slide précédente">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <button class="c-arrow right" @click="next" aria-label="Slide suivante">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        <!-- Counter -->
        <span class="c-counter">{{ currentSlide + 1 }} / {{ slides.length }}</span>
      </section>

      <!-- ═══ ARCHIVE ═══════════════════════════════════════ -->
      <section class="archive">
        <div class="container-custom">

          <div class="archive-head">
            <div>
              <h2 class="archive-title">Archives des événements</h2>
              <p class="archive-sub">Revivez tous les moments forts de l'AEMIA</p>
            </div>
            <span class="archive-badge">{{ filteredActivities.length }} événements</span>
          </div>

          <!-- Year filter -->
          <div class="flex flex-wrap gap-2 mb-8">
            <button
              v-for="year in years"
              :key="year"
              @click="selectedYear = year"
              :class="[
                'px-3 py-1.5 rounded-lg text-sm font-semibold transition-all border',
                selectedYear === year
                  ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                  : 'bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted'
              ]"
            >
              {{ year === 'all' ? 'Toutes' : year }}
            </button>
          </div>

          <div class="cards-grid">
            <RouterLink
              v-for="(act, i) in filteredActivities"
              :key="act.id"
              :to="`/activites/${act.id}`"
              class="a-card"
            >
              <!-- Thumbnail -->
              <div class="a-thumb">
                <img
                  :src="act.coverImage"
                  :alt="act.title"
                  class="a-img"
                  loading="lazy"
                  @error="(e) => e.target.style.display = 'none'"
                />
                <div class="a-fallback" :style="{ background: gradients[i % gradients.length] }">
                  <svg width="36" height="36" fill="none" stroke="rgba(255,255,255,0.3)" viewBox="0 0 24 24" stroke-width="1.2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <span class="a-photo-badge">
                  <svg width="11" height="11" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/>
                  </svg>
                  {{ act.photoCount }}
                </span>
                <div class="a-hover-layer">
                  <span class="a-hover-text">Voir l'événement →</span>
                </div>
              </div>

              <!-- Info -->
              <div class="a-info">
                <div class="a-meta-row">
                  <span class="a-meta">
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    {{ act.date }}
                  </span>
                  <span class="a-meta">
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    {{ act.participants }}
                  </span>
                </div>
                <h3 class="a-title">{{ act.title }}</h3>
                <p class="a-desc">{{ act.description }}</p>
                <div class="a-location">
                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  {{ act.location }}
                </div>
              </div>
            </RouterLink>
          </div>

        </div>
      </section>

      <!-- ═══ CTA ═══════════════════════════════════════════ -->
      <section class="cta-section">
        <div class="container-custom">
          <div class="cta-inner">
            <div class="cta-icon">💡</div>
            <h2 class="cta-title">Proposez une activité</h2>
            <p class="cta-desc">Vous avez une idée d'événement ou d'atelier ? Partagez-la avec nous !</p>
            <RouterLink to="/contact" class="cta-btn">Nous contacter</RouterLink>
          </div>
        </div>
      </section>

    </template>
  </div>
</template>

<style scoped>
.acts-page { background: var(--background); }

/* ── Loading / Error ───────────────────────────────── */
.acts-loading, .acts-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
  color: var(--muted-foreground);
  font-size: 0.95rem;
}
.acts-spinner {
  width: 36px; height: 36px;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ══ CAROUSEL ════════════════════════════════════════ */
.carousel {
  position: relative;
  width: 100%;
  height: 88vh;
  min-height: 500px;
  max-height: 780px;
  overflow: hidden;
  background: #060e1c;
  user-select: none;
}

.carousel-track { position: absolute; inset: 0; }

/* Slide */
.c-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}
.c-slide.active {
  opacity: 1;
  pointer-events: auto;
}

/* Background image with subtle Ken Burns */
.c-bg {
  position: absolute;
  inset: -4%;
  background-size: cover;
  background-position: center;
  background-color: #0d1e35;
  transform: scale(1.05);
  transition: transform 9s ease;
}
.c-slide.active .c-bg { transform: scale(1); }

/* Overlay */
.c-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top,  rgba(4,10,22,0.95) 0%, rgba(4,10,22,0.4) 55%, rgba(4,10,22,0.15) 100%),
    linear-gradient(to right, rgba(4,10,22,0.55) 0%, transparent 65%);
}

/* Caption */
.c-caption {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding-bottom: 5.5rem;
  padding-top: 2rem;
  transform: translateY(10px);
  opacity: 0;
  transition: transform 0.8s 0.3s ease, opacity 0.8s 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.c-slide.active .c-caption {
  transform: translateY(0);
  opacity: 1;
}

.c-eyebrow {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(147,197,253,0.75);
  margin-bottom: 0.65rem;
}
.c-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.75rem, 4.5vw, 3.4rem);
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
  max-width: 680px;
  margin-bottom: 0.65rem;
  text-shadow: 0 2px 24px rgba(0,0,0,0.5);
}
.c-sub {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.88rem;
  color: rgba(186,219,255,0.65);
  margin-bottom: 1.6rem;
}
.c-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.92);
  color: #060e1c;
  font-weight: 700;
  font-size: 0.84rem;
  letter-spacing: 0.02em;
  padding: 11px 24px;
  border-radius: 5px;
  text-decoration: none;
  transition: background 0.18s ease, transform 0.18s ease;
}
.c-btn:hover { background: #fff; transform: translateY(-1px); }
.c-btn svg { transition: transform 0.18s ease; }
.c-btn:hover svg { transform: translateX(3px); }

/* Progress bars */
.c-progress-wrap {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 10;
}
.c-progress-track {
  width: 48px;
  height: 3px;
  background: rgba(255,255,255,0.2);
  border-radius: 2px;
  overflow: hidden;
  cursor: pointer;
}
.c-progress-bar {
  height: 100%;
  width: 0%;
  background: #fff;
  border-radius: 2px;
  transition: width 0.3s ease;
}
.c-progress-bar.active {
  width: 100%;
  transition: width 5s linear;
}

/* Arrows */
.c-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.07);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background 0.2s ease, border-color 0.2s ease;
}
.c-arrow:hover { background: rgba(255,255,255,0.16); border-color: rgba(255,255,255,0.4); }
.c-arrow.left  { left: 1.5rem; }
.c-arrow.right { right: 1.5rem; }

/* Counter */
.c-counter {
  position: absolute;
  bottom: 2.1rem;
  right: 1.75rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.35);
  z-index: 10;
}

/* ══ ARCHIVE ══════════════════════════════════════════ */
.archive { padding: 5rem 0 6rem; }

.archive-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 2.75rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.archive-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 700;
  color: var(--foreground);
  margin-bottom: 0.25rem;
}
.archive-sub  { font-size: 0.9rem; color: var(--muted-foreground); }
.archive-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--muted-foreground);
  background: var(--muted);
  border: 1px solid var(--border);
  padding: 5px 14px;
  border-radius: 999px;
  white-space: nowrap;
}

/* Cards grid */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.6rem;
}

/* Card */
.a-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.a-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 48px rgba(0,0,0,0.12);
  border-color: rgba(96,165,250,0.3);
}

/* Thumb */
.a-thumb {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
  background: #0d1e35;
}
.a-img {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  z-index: 1;
  transition: transform 0.5s ease;
}
.a-card:hover .a-img { transform: scale(1.06); }

.a-fallback {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.a-photo-badge {
  position: absolute;
  top: 9px; right: 9px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(0,0,0,0.55);
  color: rgba(255,255,255,0.85);
  font-size: 0.67rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  backdrop-filter: blur(6px);
}

.a-hover-layer {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: rgba(6,14,30,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.a-card:hover .a-hover-layer { opacity: 1; }
.a-hover-text {
  font-size: 0.83rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.04em;
  border: 1px solid rgba(255,255,255,0.35);
  padding: 8px 18px;
  border-radius: 5px;
  background: rgba(255,255,255,0.07);
}

/* Info */
.a-info { padding: 1rem 1.15rem 1.2rem; }
.a-meta-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}
.a-meta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--muted-foreground);
}
.a-title {
  font-family: 'Georgia', serif;
  font-size: 1rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1.3;
  margin-bottom: 0.4rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.a-desc {
  font-size: 0.8rem;
  color: var(--muted-foreground);
  line-height: 1.6;
  margin-bottom: 0.65rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.a-location {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  color: var(--muted-foreground);
}

/* ══ CTA ═════════════════════════════════════════════ */
.cta-section { padding: 4rem 0 5rem; background: var(--muted); }
.cta-inner { max-width: 520px; margin: 0 auto; text-align: center; }
.cta-icon { font-size: 2.4rem; margin-bottom: 0.9rem; }
.cta-title {
  font-family: 'Georgia', serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--foreground);
  margin-bottom: 0.6rem;
}
.cta-desc {
  font-size: 0.93rem;
  color: var(--muted-foreground);
  margin-bottom: 1.5rem;
  line-height: 1.7;
}
.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--primary);
  color: var(--primary-foreground);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 12px 28px;
  border-radius: 6px;
  text-decoration: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.cta-btn:hover { opacity: 0.85; transform: translateY(-1px); }
</style>
