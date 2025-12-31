<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { supabase } from '@/lib/supabase'
import { marked } from 'marked'
import katex from 'katex'

const route = useRoute()
const loading = ref(true)
const post = ref(null)
const contentHtml = ref('')
const relatedPosts = ref([])

// Configuration de marked pour supporter LaTeX
const renderer = new marked.Renderer()

renderer.code = function(code, language) {
  if (language === 'math' || language === 'latex') {
    try {
      return `<div class="math-block">${katex.renderToString(code, { displayMode: true, throwOnError: false })}</div>`
    } catch (e) {
      return `<pre class="error">Erreur LaTeX: ${e.message}</pre>`
    }
  }
  return `<pre><code class="language-${language}">${code}</code></pre>`
}

marked.setOptions({
  renderer: renderer,
  breaks: true,
  gfm: true
})

// Fonction pour convertir inline math
const processInlineMath = (text) => {
  return text.replace(/\$(.+?)\$/g, (match, formula) => {
    try {
      return katex.renderToString(formula, { throwOnError: false })
    } catch (e) {
      return match
    }
  })
}

// Charger l'article
const loadPost = async () => {
  loading.value = true
  
  try {
    const slug = route.params.slug
    
    // Charger l'article depuis Supabase
    const { data, error } = await supabase
      .from('blog_posts')
      .select(`
        *,
        author:profiles!author_id(id, full_name, email, bio, avatar_url)
      `)
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (error) {
      console.error('Error loading post:', error)
      post.value = null
      return
    }

    if (data) {
      post.value = data
      
      // Incrémenter les vues
      await supabase
        .from('blog_posts')
        .update({ views: (data.views || 0) + 1 })
        .eq('id', data.id)
      
      // Convertir le markdown en HTML
      let html = marked(post.value.content)
      
      // Traiter les formules inline
      html = processInlineMath(html)
      
      contentHtml.value = html

      // Charger les articles similaires
      await loadRelatedPosts(data.category, data.id)
    }
  } catch (error) {
    console.error('Error loading post:', error)
    post.value = null
  } finally {
    loading.value = false
  }
}

// Charger les articles similaires
const loadRelatedPosts = async (category, currentPostId) => {
  if (!category) return
  
  try {
    const { data } = await supabase
      .from('blog_posts')
      .select('id, slug, title, category')
      .eq('category', category)
      .eq('published', true)
      .neq('id', currentPostId)
      .limit(2)

    relatedPosts.value = data || []
  } catch (error) {
    console.error('Error loading related posts:', error)
  }
}

const shareArticle = (platform) => {
  const url = window.location.href
  const text = post.value.title
  
  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  }
  
  if (shareUrls[platform]) {
    window.open(shareUrls[platform], '_blank', 'width=600,height=400')
  }
}

const getCategoryName = (categoryId) => {
  const categories = {
    'math': 'Mathématiques',
    'info': 'Informatique',
    'tutorial': 'Tutoriels',
    'news': 'Actualités'
  }
  return categories[categoryId] || categoryId
}

onMounted(() => {
  loadPost()
})
</script>

<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="section">
      <div class="container-custom max-w-4xl">
        <div class="animate-pulse">
          <div class="h-12 bg-muted rounded mb-4"></div>
          <div class="h-4 bg-muted rounded w-3/4 mb-8"></div>
          <div class="space-y-3">
            <div class="h-4 bg-muted rounded"></div>
            <div class="h-4 bg-muted rounded"></div>
            <div class="h-4 bg-muted rounded w-5/6"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Article Content -->
    <article v-else-if="post" class="section">
      <div class="container-custom max-w-4xl">
        <!-- Breadcrumb -->
        <nav class="mb-8 text-sm">
          <ol class="flex items-center space-x-2 text-muted-foreground">
            <li><RouterLink to="/" class="hover:text-primary-600">Accueil</RouterLink></li>
            <li>/</li>
            <li><RouterLink to="/blog" class="hover:text-primary-600">Blog</RouterLink></li>
            <li>/</li>
            <li class="text-foreground">{{ post.title }}</li>
          </ol>
        </nav>

        <!-- Header -->
        <header class="mb-12">
          <div class="flex items-center gap-2 mb-4">
            <span v-if="post.category" class="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
              {{ getCategoryName(post.category) }}
            </span>
          </div>

          <h1 class="heading-1 mb-6">{{ post.title }}</h1>

          <div class="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {{ post.author?.full_name?.charAt(0) || '?' }}
              </div>
              <div>
                <div class="font-semibold">{{ post.author?.full_name || 'Auteur' }}</div>
                <div class="text-sm text-muted-foreground">{{ post.author?.bio || post.author?.email }}</div>
              </div>
            </div>

            <div class="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>{{ new Date(post.created_at).toLocaleDateString('fr-FR') }}</span>
              <span>•</span>
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {{ post.views || 0 }}
              </span>
            </div>
          </div>
        </header>

        <!-- Content -->
        <div class="prose prose-lg dark:prose-invert max-w-none mb-12" v-html="contentHtml"></div>

        <!-- Tags -->
        <div v-if="post.tags && post.tags.length > 0" class="flex flex-wrap gap-2 mb-8">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="px-3 py-1 bg-muted rounded-full text-sm"
          >
            #{{ tag }}
          </span>
        </div>

        <!-- Share -->
        <div class="card mb-12">
          <div class="flex items-center justify-between">
            <span class="font-semibold">Partager cet article</span>
            <div class="flex space-x-2">
              <button
                @click="shareArticle('twitter')"
                class="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Partager sur Twitter"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </button>
              <button
                @click="shareArticle('facebook')"
                class="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Partager sur Facebook"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </button>
              <button
                @click="shareArticle('linkedin')"
                class="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Partager sur LinkedIn"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Related Posts -->
        <div v-if="relatedPosts.length > 0">
          <h2 class="text-2xl font-bold mb-6">Articles similaires</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RouterLink
              v-for="related in relatedPosts"
              :key="related.id"
              :to="`/blog/${related.slug}`"
              class="card hover:shadow-lg transition-all"
            >
              <span v-if="related.category" class="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium mb-3 inline-block">
                {{ getCategoryName(related.category) }}
              </span>
              <h3 class="font-semibold hover:text-primary-600 transition-colors">
                {{ related.title }}
              </h3>
            </RouterLink>
          </div>
        </div>
      </div>
    </article>

    <!-- Error State -->
    <div v-else class="section">
      <div class="container-custom max-w-4xl text-center">
        <div class="text-6xl mb-4">😕</div>
        <h2 class="heading-2 mb-4">Article non trouvé</h2>
        <p class="text-muted-foreground mb-6">
          Cet article n'existe pas ou a été supprimé.
        </p>
        <RouterLink to="/blog" class="btn-primary">
          Retour au blog
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style>
/* Styles pour le contenu Markdown */
.prose {
  color: rgb(15 23 42);
}

.dark .prose {
  color: rgb(248 250 252);
}

.prose h1, .prose h2, .prose h3, .prose h4 {
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: rgb(15 23 42);
}

.dark .prose h1,
.dark .prose h2,
.dark .prose h3,
.dark .prose h4 {
  color: rgb(248 250 252);
}

.prose h1 { font-size: 1.875rem; }
.prose h2 { font-size: 1.5rem; }
.prose h3 { font-size: 1.25rem; }

.prose p {
  margin-bottom: 1rem;
  line-height: 1.75;
}

.prose ul, .prose ol {
  margin-top: 1rem;
  margin-bottom: 1rem;
  margin-left: 1.5rem;
}

.prose li {
  margin-bottom: 0.5rem;
}

.prose strong {
  font-weight: 600;
  color: rgb(15 23 42);
}

.dark .prose strong {
  color: rgb(248 250 252);
}

.prose code {
  background-color: rgb(241 245 249);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

.dark .prose code {
  background-color: rgb(30 41 59);
}

.prose pre {
  background-color: rgb(241 245 249);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1rem 0;
}

.dark .prose pre {
  background-color: rgb(30 41 59);
}

.prose blockquote {
  border-left: 4px solid rgb(37 99 235);
  padding-left: 1rem;
  font-style: italic;
  margin: 1rem 0;
}

.prose a {
  color: rgb(37 99 235);
  text-decoration: none;
}

.prose a:hover {
  text-decoration: underline;
}

/* Styles pour les formules mathématiques */
.math-block {
  margin: 1.5rem 0;
  overflow-x: auto;
}

.katex {
  font-size: 1rem;
}

.katex-display {
  margin: 1rem 0;
}
</style>