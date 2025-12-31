<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '@/lib/supabase'

const messages = ref([])
const loading = ref(false)
const selectedStatus = ref('all')
const selectedMessage = ref(null)
const showDetailModal = ref(false)

const statuses = [
  { value: 'all', label: 'Tous' },
  { value: 'unread', label: 'Non lus', color: 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300' },
  { value: 'read', label: 'Lus', color: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' },
  { value: 'replied', label: 'Répondus', color: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' },
  { value: 'archived', label: 'Archivés', color: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300' }
]

onMounted(async () => {
  await loadMessages()
})

const loadMessages = async () => {
  try {
    loading.value = true
    
    let query = supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (selectedStatus.value !== 'all') {
      query = query.eq('status', selectedStatus.value)
    }

    const { data, error } = await query

    if (error) throw error

    messages.value = data || []
  } catch (error) {
    console.error('Error loading messages:', error)
    alert('Erreur lors du chargement des messages')
  } finally {
    loading.value = false
  }
}

const unreadCount = computed(() => 
  messages.value.filter(m => m.status === 'unread').length
)

const openMessage = async (message) => {
  selectedMessage.value = message
  showDetailModal.value = true
  
  // Marquer comme lu si non lu
  if (message.status === 'unread') {
    await updateStatus(message.id, 'read')
  }
}

const updateStatus = async (messageId, newStatus) => {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .update({ status: newStatus })
      .eq('id', messageId)

    if (error) throw error

    await loadMessages()
  } catch (error) {
    console.error('Error updating status:', error)
    alert('Erreur lors de la mise à jour')
  }
}

const deleteMessage = async (messageId) => {
  if (!confirm('Voulez-vous vraiment supprimer ce message ?')) return
  
  try {
    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', messageId)

    if (error) throw error

    alert('Message supprimé')
    showDetailModal.value = false
    await loadMessages()
  } catch (error) {
    console.error('Error deleting message:', error)
    alert('Erreur lors de la suppression')
  }
}

const getStatusInfo = (status) => {
  return statuses.find(s => s.value === status) || statuses[0]
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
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
          <span class="text-foreground">Messages</span>
        </div>
        <div class="flex items-center justify-between">
          <h1 class="heading-1">Messages de Contact</h1>
          <div v-if="unreadCount > 0" class="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-medium">
            {{ unreadCount }} non lu{{ unreadCount > 1 ? 's' : '' }}
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="status in statuses"
            :key="status.value"
            @click="selectedStatus = status.value; loadMessages()"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-all',
              selectedStatus === status.value
                ? 'bg-primary-600 text-white'
                : 'bg-muted hover:bg-muted/80'
            ]"
          >
            {{ status.label }}
          </button>
        </div>
      </div>

      <!-- Messages List -->
      <div v-if="loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="card animate-pulse">
          <div class="h-24 bg-muted rounded"></div>
        </div>
      </div>

      <div v-else-if="messages.length > 0" class="space-y-4">
        <div
          v-for="message in messages"
          :key="message.id"
          @click="openMessage(message)"
          :class="[
            'card cursor-pointer transition-all hover:shadow-lg',
            message.status === 'unread' ? 'border-l-4 border-l-primary-600' : ''
          ]"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <div :class="[
                  'w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0',
                  message.status === 'unread' ? 'bg-primary-600' : 'bg-secondary-400'
                ]">
                  {{ message.name.charAt(0).toUpperCase() }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <h3 :class="['font-semibold', message.status === 'unread' ? 'text-foreground' : 'text-muted-foreground']">
                      {{ message.name }}
                    </h3>
                    <span :class="['px-2 py-0.5 rounded-full text-xs font-medium', getStatusInfo(message.status).color]">
                      {{ getStatusInfo(message.status).label }}
                    </span>
                  </div>
                  <p class="text-sm text-muted-foreground">{{ message.email }}</p>
                </div>
              </div>

              <h4 :class="['font-medium mb-2', message.status === 'unread' ? 'text-foreground' : 'text-muted-foreground']">
                {{ message.subject }}
              </h4>

              <p class="text-sm text-muted-foreground line-clamp-2">
                {{ message.message }}
              </p>

              <div class="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <span>{{ formatDate(message.created_at) }}</span>
              </div>
            </div>

            <svg class="w-5 h-5 text-muted-foreground flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="card text-center py-16">
        <div class="text-6xl mb-4">📭</div>
        <h3 class="text-xl font-semibold mb-2">Aucun message</h3>
        <p class="text-muted-foreground">
          {{ selectedStatus !== 'all' ? `Aucun message ${statuses.find(s => s.value === selectedStatus)?.label.toLowerCase()}` : 'Aucun message reçu' }}
        </p>
      </div>
    </div>

    <!-- Message Detail Modal -->
    <Transition name="modal-fade">
      <div v-if="showDetailModal && selectedMessage" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto" @click.self="showDetailModal = false">
        <div class="card max-w-3xl w-full my-8">
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {{ selectedMessage.name.charAt(0).toUpperCase() }}
              </div>
              <div>
                <h3 class="text-xl font-bold">{{ selectedMessage.name }}</h3>
                <p class="text-sm text-muted-foreground">{{ selectedMessage.email }}</p>
              </div>
            </div>
            <button @click="showDetailModal = false" class="p-2 hover:bg-muted rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Status Badge -->
          <div class="mb-4">
            <span :class="['px-3 py-1 rounded-full text-sm font-medium', getStatusInfo(selectedMessage.status).color]">
              {{ getStatusInfo(selectedMessage.status).label }}
            </span>
          </div>

          <!-- Subject -->
          <div class="mb-4">
            <label class="text-sm font-medium text-muted-foreground">Sujet</label>
            <p class="text-lg font-semibold">{{ selectedMessage.subject }}</p>
          </div>

          <!-- Message -->
          <div class="mb-6 p-4 bg-muted rounded-lg">
            <label class="text-sm font-medium text-muted-foreground mb-2 block">Message</label>
            <p class="whitespace-pre-wrap">{{ selectedMessage.message }}</p>
          </div>

          <!-- Meta Info -->
          <div class="mb-6 text-sm text-muted-foreground space-y-1">
            <p><strong>Reçu le :</strong> {{ formatDate(selectedMessage.created_at) }}</p>
            <p v-if="selectedMessage.ip_address"><strong>IP :</strong> {{ selectedMessage.ip_address }}</p>
          </div>

          <!-- Actions -->
          <div class="flex flex-wrap gap-3">
            <a
              :href="`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`"
              class="btn-primary"
              @click="updateStatus(selectedMessage.id, 'replied')"
            >
              Répondre par email
            </a>

            <select
              :value="selectedMessage.status"
              @change="updateStatus(selectedMessage.id, $event.target.value)"
              class="input"
            >
              <option value="unread">Non lu</option>
              <option value="read">Lu</option>
              <option value="replied">Répondu</option>
              <option value="archived">Archivé</option>
            </select>

            <button
              @click="deleteMessage(selectedMessage.id)"
              class="btn-secondary bg-red-600 hover:bg-red-700 text-white ml-auto"
            >
              Supprimer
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