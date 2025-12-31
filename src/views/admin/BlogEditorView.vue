<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { supabase } from '@/lib/supabase'
import { marked } from 'marked'
import katex from 'katex'

const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()

const isEditMode = computed(() => route.params.id && route.params.id !== 'new')
const postId = computed(() => route.params.id)

const form = ref({
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: '',
  tags: [],
  cover_image: '',
  published: false
})

const tagInput = ref('')
const loading = ref(false)
const saving = ref(false)
const showPreview = ref(false)
const previewHtml = ref('')

const categories = [
  { id: 'math', name: 'Mathématiques' },
  { id: 'info', name: 'Informatique' },
  { id: 'tutorial', name: 'Tutoriels' },
  { id: 'news', name: 'Actualités' }
]

// Configuration marked pour LaTeX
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

marked.setOptions({ renderer, breaks: true, gfm: true })

onMounted(async () => {
  if (isEditMode.value) {
    await loadPost()
  }
})

const loadPost = async () => {
  try {
    loading.value = true
    
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', postId.value)
      .single()

    if (error) throw error

    if (data) {
      form.value = {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt || '',
        content: data.content || '',
        category: data.category || '',
        tags: data.tags || [],
        cover_image: data.cover_image || '',
        published: data.published
      }
    }
  } catch (error) {
    console.error('Error loading post:', error)
    alert('Erreur lors du chargement de l\'article')
  } finally {
    loading.value = false
  }
}

const generateSlug = () => {
  if (!form.value.title) return
  
  form.value.slug = form.value.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const addTag = () => {
  if (!tagInput.value.trim()) return
  if (form.value.tags.includes(tagInput.value.trim())) return
  
  form.value.tags.push(tagInput.value.trim())
  tagInput.value = ''
}

const removeTag = (tag) => {
  form.value.tags = form.value.tags.filter(t => t !== tag)
}

const processInlineMath = (text) => {
  return text.replace(/\$(.+?)\$/g, (match, formula) => {
    try {
      return katex.renderToString(formula, { throwOnError: false })
    } catch (e) {
      return match
    }
  })
}

const updatePreview = () => {
  let html = marked(form.value.content)
  html = processInlineMath(html)
  previewHtml.value = html
}

watch(() => form.value.content, () => {
  if (showPreview.value) {
    updatePreview()
  }
})

watch(showPreview, (newVal) => {
  if (newVal) {
    updatePreview()
  }
})

const handleSave = async (publish = false) => {
  // Validation
  if (!form.value.title.trim()) {
    alert('Le titre est obligatoire')
    return
  }

  if (!form.value.slug.trim()) {
    generateSlug()
  }

  if (!form.value.content.trim()) {
    alert('Le contenu est obligatoire')
    return
  }

  saving.value = true

  try {
    const postData = {
      ...form.value,
      published: publish,
      tags: form.value.tags.length > 0 ? form.value.tags : null
    }

    let result
    if (isEditMode.value) {
      result = await adminStore.updateBlogPost(postId.value, postData)
    } else {
      result = await adminStore.createBlogPost(postData)
    }

    if (!result.error) {
      alert(isEditMode.value ? 'Article mis à jour !' : 'Article créé !')
      router.push('/admin/blog')
    } else {
      alert('Erreur lors de la sauvegarde')
    }
  } catch (error) {
    console.error('Error saving post:', error)
    alert('Erreur lors de la sauvegarde')
  } finally {
    saving.value = false
  }
}

const insertMarkdown = (syntax) => {
  const textarea = document.querySelector('#content-editor')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const selectedText = form.value.content.substring(start, end)
  
  let before = '', after = '', cursorOffset = 0

  switch(syntax) {
    case 'bold':
      before = '**'
      after = '**'
      cursorOffset = 2
      break
    case 'italic':
      before = '*'
      after = '*'
      cursorOffset = 1
      break
    case 'heading':
      before = '## '
      after = ''
      cursorOffset = 3
      break
    case 'link':
      before = '['
      after = '](url)'
      cursorOffset = 1
      break
    case 'code':
      before = '`'
      after = '`'
      cursorOffset = 1
      break
    case 'math':
      before = '```math\n'
      after = '\n```'
      cursorOffset = 8
      break
  }

  const newText = form.value.content.substring(0, start) + before + selectedText + after + form.value.content.substring(end)
  form.value.content = newText
  
  setTimeout(() => {
    textarea.focus()
    textarea.setSelectionRange(start + cursorOffset, start + cursorOffset + selectedText.length)
  }, 0)
}
</script>

<template>
  <div class="section">
    <div class="container-custom max-w-6xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
          <RouterLink to="/admin" class="hover:text-primary-600">Admin</RouterLink>
          <span>/</span>
          <RouterLink to="/admin/blog" class="hover:text-primary-600">Blog</RouterLink>
          <span>/</span>
          <span class="text-foreground">{{ isEditMode ? 'Modifier' : 'Nouvel article' }}</span>
        </div>
        <h1 class="heading-1">{{ isEditMode ? 'Modifier l\'article' : 'Nouvel article' }}</h1>
      </div>

      <div v-if="loading" class="card">
        <div class="animate-pulse space-y-4">
          <div class="h-10 bg-muted rounded"></div>
          <div class="h-10 bg-muted rounded"></div>
          <div class="h-64 bg-muted rounded"></div>
        </div>
      </div>

      <form v-else @submit.prevent="handleSave(false)" class="space-y-6">
        <!-- Title -->
        <div class="card">
          <label class="block text-sm font-medium mb-2">
            Titre de l'article <span class="text-red-500">*</span>
          </label>
          <input
            v-model="form.title"
            type="text"
            class="input text-2xl font-bold"
            placeholder="Titre accrocheur..."
            @blur="!form.slug && generateSlug()"
            required
          />
        </div>

        <!-- Slug & Category -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="card">
            <label class="block text-sm font-medium mb-2">Slug (URL)</label>
            <div class="flex space-x-2">
              <input
                v-model="form.slug"
                type="text"
                class="input flex-1"
                placeholder="mon-article-url"
              />
              <button
                type="button"
                @click="generateSlug"
                class="btn-secondary whitespace-nowrap"
              >
                Générer
              </button>
            </div>
            <p class="text-xs text-muted-foreground mt-1">
              URL: /blog/{{ form.slug || 'slug' }}
            </p>
          </div>

          <div class="card">
            <label class="block text-sm font-medium mb-2">Catégorie</label>
            <select v-model="form.category" class="input">
              <option value="">Sélectionner...</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Excerpt -->
        <div class="card">
          <label class="block text-sm font-medium mb-2">Extrait (résumé)</label>
          <textarea
            v-model="form.excerpt"
            class="textarea"
            rows="3"
            placeholder="Bref résumé de l'article pour les aperçus..."
          ></textarea>
        </div>

        <!-- Tags -->
        <div class="card">
          <label class="block text-sm font-medium mb-2">Tags</label>
          <div class="flex flex-wrap gap-2 mb-3">
            <span
              v-for="tag in form.tags"
              :key="tag"
              class="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm flex items-center space-x-2"
            >
              <span>{{ tag }}</span>
              <button
                type="button"
                @click="removeTag(tag)"
                class="hover:text-red-500"
              >
                ×
              </button>
            </span>
          </div>
          <div class="flex space-x-2">
            <input
              v-model="tagInput"
              type="text"
              class="input flex-1"
              placeholder="Ajouter un tag..."
              @keyup.enter="addTag"
            />
            <button
              type="button"
              @click="addTag"
              class="btn-secondary"
            >
              Ajouter
            </button>
          </div>
        </div>

        <!-- Content Editor -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <label class="text-sm font-medium">
              Contenu <span class="text-red-500">*</span>
            </label>
            <button
              type="button"
              @click="showPreview = !showPreview"
              class="btn-secondary text-sm"
            >
              {{ showPreview ? '✏️ Édition' : '👁️ Aperçu' }}
            </button>
          </div>

          <!-- Markdown Toolbar -->
          <div v-if="!showPreview" class="flex flex-wrap gap-2 mb-3 pb-3 border-b border-border">
            <button type="button" @click="insertMarkdown('bold')" class="p-2 hover:bg-muted rounded" title="Gras">
              <strong>B</strong>
            </button>
            <button type="button" @click="insertMarkdown('italic')" class="p-2 hover:bg-muted rounded" title="Italique">
              <em>I</em>
            </button>
            <button type="button" @click="insertMarkdown('heading')" class="p-2 hover:bg-muted rounded" title="Titre">
              H
            </button>
            <button type="button" @click="insertMarkdown('link')" class="p-2 hover:bg-muted rounded" title="Lien">
              🔗
            </button>
            <button type="button" @click="insertMarkdown('code')" class="p-2 hover:bg-muted rounded" title="Code">
              &lt;/&gt;
            </button>
            <button type="button" @click="insertMarkdown('math')" class="p-2 hover:bg-muted rounded bg-primary-100 dark:bg-primary-900" title="Formule mathématique">
              ∑
            </button>
          </div>

          <!-- Editor -->
          <textarea
            v-if="!showPreview"
            id="content-editor"
            v-model="form.content"
            class="textarea font-mono"
            rows="20"
            placeholder="Contenu en Markdown...

# Titre
## Sous-titre

**Gras** *Italique* [lien](url)

Pour une formule inline : $E = mc^2$

Pour un bloc LaTeX :
```math
\int_{a}^{b} f(x) dx = F(b) - F(a)
```"
            required
          ></textarea>

          <!-- Preview -->
          <div
            v-else
            class="prose prose-lg dark:prose-invert max-w-none p-4 border border-border rounded-lg min-h-[400px]"
            v-html="previewHtml"
          ></div>

          <p class="text-xs text-muted-foreground mt-2">
            Supporte Markdown et LaTeX. Utilisez <code>$formule$</code> pour inline et <code>```math</code> pour les blocs.
          </p>
        </div>

        <!-- Actions -->
        <div class="card">
          <div class="flex flex-wrap gap-3">
            <button
              type="submit"
              :disabled="saving"
              class="btn-secondary"
            >
              {{ saving ? 'Enregistrement...' : 'Enregistrer brouillon' }}
            </button>
            <button
              type="button"
              @click="handleSave(true)"
              :disabled="saving"
              class="btn-primary"
            >
              {{ saving ? 'Publication...' : 'Publier' }}
            </button>
            <RouterLink
              to="/admin/blog"
              class="btn-outline"
            >
              Annuler
            </RouterLink>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<style>
.prose code {
  background-color: rgb(241 245 249);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

.dark .prose code {
  background-color: rgb(30 41 59);
}

.math-block {
  margin: 1.5rem 0;
  overflow-x: auto;
}
</style>