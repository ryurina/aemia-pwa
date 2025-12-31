<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-background">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="heading-1 mb-6">Blog AEMIA</h1>
          <p class="text-xl text-muted-foreground">
            Découvrez nos articles sur les mathématiques, l'informatique et la vie étudiante.
          </p>
        </div>
      </div>
    </section>

    <!-- Search & Filter -->
    <section class="section">
      <div class="container-custom">
        <!-- Search -->
        <div class="max-w-2xl mx-auto mb-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              class="input pl-12"
              placeholder="Rechercher un article..."
            />
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <!-- Categories -->
        <div class="flex flex-wrap gap-2 justify-center mb-12">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-all',
              selectedCategory === category.id
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-card hover:bg-muted border border-border'
            ]"
          >
            {{ category.name }}
          </button>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 3" :key="i" class="card animate-pulse">
            <div class="h-64 bg-muted rounded"></div>
          </div>
        </div>

        <!-- Posts Grid -->
        <div v-else-if="filteredPosts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RouterLink
            v-for="post in filteredPosts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="card hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <!-- Image/Icon -->
            <div class="h-40 bg-gradient-to-br from-secondary-100 to-secondary-50 dark:from-secondary-900 dark:to-secondary-950 rounded-lg flex items-center justify-center text-4xl mb-4">
              {{ getInitials(post.author?.full_name, post.author?.email) }}
            </div>

            <!-- Category -->
            <span v-if="post.category" :class="['inline-block px-3 py-1 rounded-full text-xs font-medium mb-3', getCategoryInfo(post.category).color]">
              {{ getCategoryInfo(post.category).name }}
            </span>

            <!-- Title -->
            <h3 class="text-lg font-bold mb-2 hover:text-primary-600 transition-colors">
              {{ post.title }}
            </h3>

            <!-- Excerpt -->
            <p v-if="post.excerpt" class="text-sm text-muted-foreground mb-4 line-clamp-3">
              {{ post.excerpt }}
            </p>

            <!-- Meta -->
            <div class="flex items-center justify-between text-xs text-muted-foreground">
              <span>{{ post.author?.full_name || post.author?.email || 'Auteur' }}</span>
              <span>{{ formatDate(post.created_at) }}</span>
            </div>

            <!-- Views -->
            <div class="mt-3 flex items-center text-xs text-muted-foreground">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {{ post.views || 0 }}
            </div>
          </RouterLink>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="text-6xl mb-4">📝</div>
          <h3 class="text-xl font-semibold mb-2">Aucun article trouvé</h3>
          <p class="text-muted-foreground mb-6">
            {{ searchQuery ? 'Essayez de modifier vos critères de recherche' : 'Aucun article publié pour le moment' }}
          </p>
          <button v-if="searchQuery || selectedCategory !== 'all'" @click="searchQuery = ''; selectedCategory = 'all'" class="btn-primary">
            Réinitialiser les filtres
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { supabase } from '@/lib/supabase'

const searchQuery = ref('')
const selectedCategory = ref('all')
const posts = ref([])
const loading = ref(false)

const categories = [
  { id: 'all', name: 'Tous', color: 'bg-gray-100 dark:bg-gray-800' },
  { id: 'math', name: 'Mathématiques', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: 'info', name: 'Informatique', color: 'bg-green-100 dark:bg-green-900' },
  { id: 'tutorial', name: 'Tutoriels', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: 'news', name: 'Actualités', color: 'bg-orange-100 dark:bg-orange-900' }
]

onMounted(async () => {
  await loadPosts()
})

const loadPosts = async () => {
  try {
    loading.value = true
    
    // Charger les posts
    const { data: postsData, error: postsError } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })

    if (postsError) {
      console.error('Supabase error:', postsError)
      throw postsError
    }

    console.log('Posts data:', postsData)

    // Charger les auteurs séparément
    if (postsData && postsData.length > 0) {
      const authorIds = [...new Set(postsData.map(p => p.author_id).filter(Boolean))]
      
      console.log('Author IDs:', authorIds)
      
      if (authorIds.length > 0) {
        const { data: authorsData } = await supabase
          .from('profiles')
          .select('id, full_name, email, avatar_url')
          .in('id', authorIds)

        console.log('Authors data:', authorsData)

        // Associer les auteurs aux posts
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

    console.log('Final posts:', posts.value.length)
  } catch (error) {
    console.error('Error loading posts:', error)
    posts.value = []
  } finally {
    loading.value = false
  }
}

const filteredPosts = computed(() => {
  let filtered = posts.value

  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(query) ||
      p.excerpt?.toLowerCase().includes(query) ||
      (p.tags && p.tags.some(tag => tag.toLowerCase().includes(query)))
    )
  }

  return filtered
})

const featuredPosts = computed(() => 
  filteredPosts.value.slice(0, 2)
)

const getCategoryInfo = (categoryId) => {
  return categories.find(c => c.id === categoryId) || categories[0]
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

const getInitials = (name, email) => {
  if (name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }
  return email?.slice(0, 2).toUpperCase() || '?'
}
</script>