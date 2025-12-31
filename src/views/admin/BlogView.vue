<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAdminStore } from '@/stores/admin'
import { supabase } from '@/lib/supabase'

const adminStore = useAdminStore()

const posts = ref([])
const loading = ref(false)
const searchQuery = ref('')
const selectedStatus = ref('all')
const showDeleteModal = ref(false)
const postToDelete = ref(null)

const statuses = [
  { value: 'all', label: 'Tous' },
  { value: 'published', label: 'Publiés' },
  { value: 'draft', label: 'Brouillons' }
]

const categories = [
  { id: 'math', name: 'Mathématiques' },
  { id: 'info', name: 'Informatique' },
  { id: 'tutorial', name: 'Tutoriels' },
  { id: 'news', name: 'Actualités' }
]

onMounted(async () => {
  await loadPosts()
})

const loadPosts = async () => {
  try {
    loading.value = true
    
    let query = supabase
      .from('blog_posts')
      .select(`
        *,
        author:profiles(id, full_name, email)
      `)
      .order('created_at', { ascending: false })

    if (selectedStatus.value === 'published') {
      query = query.eq('published', true)
    } else if (selectedStatus.value === 'draft') {
      query = query.eq('published', false)
    }

    const { data, error } = await query

    if (error) throw error

    posts.value = data || []
  } catch (error) {
    console.error('Error loading posts:', error)
    alert('Erreur lors du chargement des articles')
  } finally {
    loading.value = false
  }
}

const filteredPosts = computed(() => {
  if (!searchQuery.value) return posts.value
  
  const query = searchQuery.value.toLowerCase()
  return posts.value.filter(p => 
    p.title.toLowerCase().includes(query) ||
    p.excerpt?.toLowerCase().includes(query)
  )
})

const togglePublish = async (post) => {
  const newStatus = !post.published
  const action = newStatus ? 'publier' : 'dépublier'
  
  if (!confirm(`Voulez-vous ${action} cet article ?`)) return
  
  const { error } = await adminStore.updateBlogPost(post.id, { published: newStatus })
  
  if (!error) {
    alert(`Article ${newStatus ? 'publié' : 'dépublié'} avec succès !`)
    await loadPosts()
  } else {
    alert('Erreur lors de la mise à jour')
  }
}

const openDeleteModal = (post) => {
  postToDelete.value = post
  showDeleteModal.value = true
}

const handleDelete = async () => {
  if (!postToDelete.value) return
  
  const { error } = await adminStore.deleteBlogPost(postToDelete.value.id)
  
  if (!error) {
    alert('Article supprimé avec succès !')
    showDeleteModal.value = false
    postToDelete.value = null
    await loadPosts()
  } else {
    alert('Erreur lors de la suppression')
  }
}

const getCategoryName = (categoryId) => {
  return categories.find(c => c.id === categoryId)?.name || categoryId
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>

<template>
  <div class="section">
    <div class="container-custom">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
          <RouterLink to="/admin" class="hover:text-primary-600">Admin</RouterLink>
          <span>/</span>
          <span class="text-foreground">Blog</span>
        </div>
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 class="heading-1">Gestion du Blog</h1>
          <RouterLink to="/admin/blog/new" class="btn-primary">
            <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Nouvel article
          </RouterLink>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                class="input pl-10"
                placeholder="Rechercher un article..."
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <!-- Status Filter -->
          <div class="flex space-x-2">
            <button
              v-for="status in statuses"
              :key="status.value"
              @click="selectedStatus = status.value; loadPosts()"
              :class="[
                'px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap',
                selectedStatus === status.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-muted hover:bg-muted/80'
              ]"
            >
              {{ status.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- Posts List -->
      <div v-if="loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="card animate-pulse">
          <div class="h-32 bg-muted rounded"></div>
        </div>
      </div>

      <div v-else-if="filteredPosts.length > 0" class="space-y-4">
        <div
          v-for="post in filteredPosts"
          :key="post.id"
          class="card hover:shadow-lg transition-shadow"
        >
          <div class="flex flex-col md:flex-row gap-6">
            <!-- Image placeholder -->
            <div class="w-full md:w-48 h-32 bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900 dark:to-primary-950 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
              📝
            </div>

            <!-- Content -->
            <div class="flex-1">
              <div class="flex items-start justify-between gap-4 mb-3">
                <div class="flex-1">
                  <RouterLink
                    :to="`/admin/blog/edit/${post.id}`"
                    class="text-xl font-bold hover:text-primary-600 transition-colors"
                  >
                    {{ post.title }}
                  </RouterLink>
                  <div class="flex flex-wrap gap-2 mt-2">
                    <span :class="[
                      'px-3 py-1 rounded-full text-xs font-medium',
                      post.published
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
                    ]">
                      {{ post.published ? 'Publié' : 'Brouillon' }}
                    </span>
                    <span v-if="post.category" class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
                      {{ getCategoryName(post.category) }}
                    </span>
                  </div>
                </div>
              </div>

              <p v-if="post.excerpt" class="text-sm text-muted-foreground mb-4 line-clamp-2">
                {{ post.excerpt }}
              </p>

              <div class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {{ post.author?.full_name || post.author?.email || 'Auteur inconnu' }}
                </div>
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ formatDate(post.created_at) }}
                </div>
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {{ post.views || 0 }} vues
                </div>
              </div>

              <!-- Actions -->
              <div class="flex flex-wrap gap-2">
                <RouterLink
                  :to="`/admin/blog/edit/${post.id}`"
                  class="btn-secondary text-sm py-2 px-4"
                >
                  Modifier
                </RouterLink>
                <button
                  @click="togglePublish(post)"
                  :class="[
                    'text-sm py-2 px-4 rounded-lg font-medium transition-colors',
                    post.published
                      ? 'bg-orange-600 hover:bg-orange-700 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  ]"
                >
                  {{ post.published ? 'Dépublier' : 'Publier' }}
                </button>
                <RouterLink
                  :to="`/blog/${post.slug}`"
                  target="_blank"
                  class="btn-outline text-sm py-2 px-4"
                >
                  Voir
                </RouterLink>
                <button
                  @click="openDeleteModal(post)"
                  class="bg-red-600 hover:bg-red-700 text-white text-sm py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="card text-center py-16">
        <div class="text-6xl mb-4">📝</div>
        <h3 class="text-xl font-semibold mb-2">Aucun article</h3>
        <p class="text-muted-foreground mb-6">
          Commencez par créer votre premier article
        </p>
        <RouterLink to="/admin/blog/new" class="btn-primary">
          Créer un article
        </RouterLink>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <Transition name="modal-fade">
      <div v-if="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showDeleteModal = false">
        <div class="card max-w-md w-full">
          <h3 class="text-xl font-bold mb-4">Supprimer l'article</h3>
          <p class="text-muted-foreground mb-6">
            Êtes-vous sûr de vouloir supprimer l'article <strong>{{ postToDelete?.title }}</strong> ?
            Cette action est irréversible.
          </p>
          
          <div class="flex space-x-3">
            <button
              @click="handleDelete"
              class="btn-primary bg-red-600 hover:bg-red-700 flex-1"
            >
              Supprimer
            </button>
            <button
              @click="showDeleteModal = false"
              class="btn-secondary flex-1"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>