<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { supabase } from '@/lib/supabase'

const searchQuery = ref('')
const posts = ref([])
const loading = ref(false)

const categories = [
  { id: 'all',      name: 'Tous',           color: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300' },
  { id: 'math',     name: 'Mathématiques',  color: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' },
  { id: 'info',     name: 'Informatique',   color: 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' },
  { id: 'tutorial', name: 'Tutoriels',      color: 'bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300' },
  { id: 'news',     name: 'Actualités',     color: 'bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300' },
]

onMounted(async () => { await loadPosts() })

const loadPosts = async () => {
  try {
    loading.value = true
    const { data: postsData, error: postsError } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })

    if (postsError) throw postsError

    if (postsData?.length > 0) {
      const authorIds = [...new Set(postsData.map(p => p.author_id).filter(Boolean))]
      if (authorIds.length > 0) {
        const { data: authorsData } = await supabase
          .from('profiles')
          .select('id, full_name, email, avatar_url')
          .in('id', authorIds)
        posts.value = postsData.map(post => ({
          ...post,
          author: authorsData?.find(a => a.id === post.author_id) || null
        }))
      } else {
        posts.value = postsData.map(post => ({ ...post, author: null }))
      }
    } else {
      posts.value = []
    }
  } catch (error) {
    console.error('Error loading posts:', error)
    posts.value = []
  } finally {
    loading.value = false
  }
}

const filteredPosts = computed(() => {
  if (!searchQuery.value) return posts.value
  const q = searchQuery.value.toLowerCase()
  return posts.value.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.excerpt?.toLowerCase().includes(q) ||
    (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
  )
})

const featuredPost  = computed(() => filteredPosts.value[0] || null)
const secondaryPosts = computed(() => filteredPosts.value.slice(1, 3))
const remainingPosts = computed(() => filteredPosts.value.slice(3))

const getCategoryInfo = (id) => categories.find(c => c.id === id) || categories[0]

const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', {
  year: 'numeric', month: 'long', day: 'numeric'
})

const getInitials = (name, email) => {
  if (name) return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  return email?.slice(0, 2).toUpperCase() || '?'
}

const avatarGradients = [
  'linear-gradient(135deg,#1e40af,#0d1e35)',
  'linear-gradient(135deg,#065f46,#0d2416)',
  'linear-gradient(135deg,#4c1d95,#1a0835)',
  'linear-gradient(135deg,#92400e,#2d1506)',
  'linear-gradient(135deg,#9f1239,#2d0512)',
]
const avatarGradient = (index) => avatarGradients[index % avatarGradients.length]
</script>

<template>
  <div class="blog-page">

    <!-- ══ HERO ════════════════════════════════════════════ -->
    <section class="blog-hero">
      <div class="container-custom">
        <div class="blog-hero-inner">
          <div class="blog-hero-label">
            <span class="blog-hero-label-line"></span>
            Blog AEMIA
            <span class="blog-hero-label-line"></span>
          </div>
          <h1 class="blog-hero-title">Idées, tutoriels<br>& vie étudiante</h1>
          <p class="blog-hero-desc">
            Articles rédigés par les étudiants de la mention<br>Mathématiques &amp; Informatique d'Antananarivo.
          </p>

          <!-- Search -->
          <div class="blog-search-wrap">
            <svg class="blog-search-icon" width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              class="blog-search"
              placeholder="Rechercher un article, un tag…"
            />
            <button v-if="searchQuery" class="blog-search-clear" @click="searchQuery = ''" aria-label="Effacer">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ CONTENT ════════════════════════════════════════ -->
    <section class="blog-content">
      <div class="container-custom">

        <!-- Loading skeleton -->
        <div v-if="loading" class="skeleton-grid">
          <div class="skeleton skeleton-featured"></div>
          <div class="skeleton skeleton-card"></div>
          <div class="skeleton skeleton-card"></div>
        </div>

        <template v-else-if="filteredPosts.length > 0">

          <!-- ── Featured post ─────────────────────────── -->
          <RouterLink
            v-if="featuredPost"
            :to="`/blog/${featuredPost.slug}`"
            class="featured-card"
          >
            <!-- Cover -->
            <div class="featured-cover">
              <div
                class="featured-cover-bg"
                :style="{ background: avatarGradient(0) }"
              >
                <span class="featured-initials">
                  {{ getInitials(featuredPost.author?.full_name, featuredPost.author?.email) }}
                </span>
                <!-- Decorative math symbols -->
                <svg class="featured-deco" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <text x="20"  y="60"  font-size="32" fill="rgba(255,255,255,0.07)" font-family="Georgia,serif">∫ f(x)dx</text>
                  <text x="220" y="140" font-size="28" fill="rgba(255,255,255,0.05)" font-family="Georgia,serif">∑ aₙxⁿ</text>
                  <text x="30"  y="220" font-size="24" fill="rgba(255,255,255,0.06)" font-family="Georgia,serif">e^(iπ)+1=0</text>
                  <text x="240" y="270" font-size="20" fill="rgba(255,255,255,0.04)" font-family="Georgia,serif">∇²φ = ρ/ε₀</text>
                </svg>
              </div>
              <span
                v-if="featuredPost.category"
                :class="['featured-cat-badge', getCategoryInfo(featuredPost.category).color]"
              >
                {{ getCategoryInfo(featuredPost.category).name }}
              </span>
            </div>

            <!-- Info -->
            <div class="featured-info">
              <div class="featured-meta">
                <span class="featured-author">
                  {{ featuredPost.author?.full_name || featuredPost.author?.email || 'AEMIA' }}
                </span>
                <span class="meta-dot">·</span>
                <span>{{ formatDate(featuredPost.created_at) }}</span>
                <span class="meta-dot">·</span>
                <span class="featured-views">
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                  {{ featuredPost.views || 0 }}
                </span>
              </div>
              <h2 class="featured-title">{{ featuredPost.title }}</h2>
              <p v-if="featuredPost.excerpt" class="featured-excerpt">{{ featuredPost.excerpt }}</p>
              <div class="featured-read">
                Lire l'article
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </div>
            </div>
          </RouterLink>

          <!-- ── Secondary row (2 cards) ───────────────── -->
          <div v-if="secondaryPosts.length" class="secondary-row">
            <RouterLink
              v-for="(post, i) in secondaryPosts"
              :key="post.id"
              :to="`/blog/${post.slug}`"
              class="sec-card"
            >
              <div class="sec-cover" :style="{ background: avatarGradient(i + 1) }">
                <span class="sec-initials">
                  {{ getInitials(post.author?.full_name, post.author?.email) }}
                </span>
                <span
                  v-if="post.category"
                  :class="['sec-cat-badge', getCategoryInfo(post.category).color]"
                >
                  {{ getCategoryInfo(post.category).name }}
                </span>
              </div>
              <div class="sec-info">
                <div class="sec-meta">
                  <span>{{ post.author?.full_name || 'AEMIA' }}</span>
                  <span class="meta-dot">·</span>
                  <span>{{ formatDate(post.created_at) }}</span>
                </div>
                <h3 class="sec-title">{{ post.title }}</h3>
                <p v-if="post.excerpt" class="sec-excerpt">{{ post.excerpt }}</p>
                <div class="sec-footer">
                  <span class="sec-views">
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    {{ post.views || 0 }}
                  </span>
                  <span class="sec-read">Lire →</span>
                </div>
              </div>
            </RouterLink>
          </div>

          <!-- ── Divider ─────────────────────────────── -->
          <div v-if="remainingPosts.length" class="section-divider">
            <span>Plus d'articles</span>
          </div>

          <!-- ── Remaining posts grid ───────────────── -->
          <div v-if="remainingPosts.length" class="posts-grid">
            <RouterLink
              v-for="(post, i) in remainingPosts"
              :key="post.id"
              :to="`/blog/${post.slug}`"
              class="post-card"
            >
              <div class="post-cover" :style="{ background: avatarGradient(i + 3) }">
                <span class="post-initials">
                  {{ getInitials(post.author?.full_name, post.author?.email) }}
                </span>
                <span
                  v-if="post.category"
                  :class="['post-cat-badge', getCategoryInfo(post.category).color]"
                >
                  {{ getCategoryInfo(post.category).name }}
                </span>
              </div>
              <div class="post-info">
                <div class="post-meta">
                  <span>{{ post.author?.full_name || 'AEMIA' }}</span>
                  <span class="meta-dot">·</span>
                  <span>{{ formatDate(post.created_at) }}</span>
                </div>
                <h3 class="post-title">{{ post.title }}</h3>
                <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
                <div class="post-footer">
                  <span class="post-views">
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    {{ post.views || 0 }}
                  </span>
                </div>
              </div>
            </RouterLink>
          </div>

        </template>

        <!-- ── Empty state ────────────────────────────── -->
        <div v-else class="empty-state">
          <div class="empty-icon">✏️</div>
          <h3 class="empty-title">Aucun article trouvé</h3>
          <p class="empty-desc">
            {{ searchQuery ? 'Essayez un autre mot-clé.' : 'Aucun article publié pour le moment.' }}
          </p>
          <button v-if="searchQuery" @click="searchQuery = ''" class="empty-btn">
            Effacer la recherche
          </button>
        </div>

      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── Page ──────────────────────────────────────────── */
.blog-page { background: var(--background); }

/* ══ HERO ════════════════════════════════════════════ */
.blog-hero {
  padding: 5rem 0 4rem;
  border-bottom: 1px solid var(--border);
}

.blog-hero-inner {
  max-width: 640px;
}

.blog-hero-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-foreground);
  margin-bottom: 1.5rem;
}
.blog-hero-label-line {
  flex: 1;
  max-width: 40px;
  height: 1px;
  background: var(--border);
}

.blog-hero-title {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: var(--foreground);
  margin-bottom: 1rem;
}

.blog-hero-desc {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--muted-foreground);
  margin-bottom: 2.25rem;
}

/* Search */
.blog-search-wrap {
  position: relative;
  max-width: 480px;
}
.blog-search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted-foreground);
  pointer-events: none;
}
.blog-search {
  width: 100%;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 11px 40px 11px 42px;
  font-size: 0.9rem;
  color: var(--foreground);
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}
.blog-search:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(var(--primary-rgb, 59,130,246), 0.12);
}
.blog-search::placeholder { color: var(--muted-foreground); }
.blog-search-clear {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 22px; height: 22px;
  border-radius: 50%;
  border: none;
  background: var(--muted);
  color: var(--muted-foreground);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease;
}
.blog-search-clear:hover { background: var(--border); }

/* ══ CONTENT ══════════════════════════════════════════ */
.blog-content { padding: 3.5rem 0 6rem; }

/* Skeleton */
.skeleton-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.skeleton {
  background: var(--muted);
  border-radius: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}
.skeleton-featured { grid-column: span 2; height: 340px; }
.skeleton-card { height: 260px; }
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
}

/* ── Featured card ─────────────────────────────────── */
.featured-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  margin-bottom: 1.5rem;
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
  min-height: 340px;
}
.featured-card:hover {
  box-shadow: 0 20px 56px rgba(0,0,0,0.1);
  border-color: rgba(99,152,219,0.3);
}

.featured-cover {
  position: relative;
  overflow: hidden;
}
.featured-cover-bg {
  width: 100%; height: 100%;
  min-height: 340px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: transform 0.5s ease;
}
.featured-card:hover .featured-cover-bg { transform: scale(1.03); }

.featured-initials {
  font-family: 'Georgia', serif;
  font-size: 4rem;
  font-weight: 700;
  color: rgba(255,255,255,0.2);
  position: relative;
  z-index: 1;
  user-select: none;
}
.featured-deco {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}

.featured-cat-badge {
  position: absolute;
  top: 14px; left: 14px;
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 4px;
  z-index: 2;
}

.featured-info {
  padding: 2.5rem 2.25rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--card);
}

.featured-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.75rem;
  color: var(--muted-foreground);
  margin-bottom: 0.9rem;
}
.featured-author { font-weight: 600; }
.featured-views  { display: inline-flex; align-items: center; gap: 4px; }
.meta-dot { opacity: 0.4; }

.featured-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.25rem, 2.2vw, 1.75rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--foreground);
  margin-bottom: 0.85rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.featured-excerpt {
  font-size: 0.88rem;
  line-height: 1.72;
  color: var(--muted-foreground);
  margin-bottom: 1.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.featured-read {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: var(--foreground);
  border-bottom: 1px solid var(--foreground);
  padding-bottom: 1px;
  transition: gap 0.18s ease;
  width: fit-content;
}
.featured-card:hover .featured-read { gap: 11px; }

/* ── Secondary row ─────────────────────────────────── */
.secondary-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.sec-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  background: var(--card);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}
.sec-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.09);
  border-color: rgba(99,152,219,0.28);
}

.sec-cover {
  position: relative;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.45s ease;
}
.sec-card:hover .sec-cover { transform: scale(1.04); }
.sec-initials {
  font-family: 'Georgia', serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: rgba(255,255,255,0.18);
  user-select: none;
}
.sec-cat-badge {
  position: absolute;
  top: 10px; left: 10px;
  font-size: 0.63rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 3px;
}

.sec-info { padding: 1.1rem 1.2rem 1.2rem; display: flex; flex-direction: column; flex: 1; }
.sec-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.7rem;
  color: var(--muted-foreground);
  margin-bottom: 0.45rem;
}
.sec-title {
  font-family: 'Georgia', serif;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--foreground);
  margin-bottom: 0.4rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sec-excerpt {
  font-size: 0.78rem;
  line-height: 1.6;
  color: var(--muted-foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
  margin-bottom: 0.75rem;
}
.sec-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sec-views {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  color: var(--muted-foreground);
}
.sec-read {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: 0.03em;
}

/* ── Divider ───────────────────────────────────────── */
.section-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 2.5rem 0 2rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.section-divider::before,
.section-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

/* ── Posts grid ────────────────────────────────────── */
.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
}

.post-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  background: var(--card);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}
.post-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
}

.post-cover {
  position: relative;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.4s ease;
}
.post-card:hover .post-cover { transform: scale(1.05); }
.post-initials {
  font-family: 'Georgia', serif;
  font-size: 2rem;
  font-weight: 700;
  color: rgba(255,255,255,0.16);
  user-select: none;
}
.post-cat-badge {
  position: absolute;
  top: 8px; left: 8px;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 3px;
}

.post-info { padding: 0.9rem 1rem 1rem; display: flex; flex-direction: column; flex: 1; }
.post-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.68rem;
  color: var(--muted-foreground);
  margin-bottom: 0.4rem;
}
.post-title {
  font-family: 'Georgia', serif;
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--foreground);
  margin-bottom: 0.35rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.post-excerpt {
  font-size: 0.75rem;
  line-height: 1.6;
  color: var(--muted-foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
  margin-bottom: 0.6rem;
}
.post-footer { margin-top: auto; }
.post-views {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.68rem;
  color: var(--muted-foreground);
}

/* ── Empty state ───────────────────────────────────── */
.empty-state {
  text-align: center;
  padding: 6rem 0;
}
.empty-icon  { font-size: 3rem; margin-bottom: 1rem; }
.empty-title {
  font-family: 'Georgia', serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--foreground);
  margin-bottom: 0.5rem;
}
.empty-desc {
  font-size: 0.93rem;
  color: var(--muted-foreground);
  margin-bottom: 1.5rem;
}
.empty-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary);
  color: var(--primary-foreground);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 10px 24px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: opacity 0.18s ease;
}
.empty-btn:hover { opacity: 0.85; }

/* ── Responsive ────────────────────────────────────── */
@media (max-width: 768px) {
  .featured-card {
    grid-template-columns: 1fr;
  }
  .featured-cover-bg { min-height: 200px; }
  .secondary-row {
    grid-template-columns: 1fr;
  }
}
</style>
