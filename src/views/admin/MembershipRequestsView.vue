<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAdminStore } from '@/stores/admin'

const adminStore = useAdminStore()

const selectedStatus = ref('pending')
const searchQuery = ref('')
const selectedRequest = ref(null)
const showRejectModal = ref(false)
const rejectReason = ref('')
const actionLoading = ref(false)

const statuses = [
  { value: 'pending', label: 'En attente', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300' },
  { value: 'approved', label: 'Approuvées', color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  { value: 'rejected', label: 'Rejetées', color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' }
]

onMounted(async () => {
  await adminStore.fetchMembershipRequests()
})

const filteredRequests = computed(() => {
  let requests = adminStore.membershipRequests.filter(r => r.status === selectedStatus.value)
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    requests = requests.filter(r => 
      r.full_name.toLowerCase().includes(query) ||
      r.email.toLowerCase().includes(query) ||
      r.student_id?.toLowerCase().includes(query)
    )
  }
  
  return requests
})

const handleApprove = async (request) => {
  if (!confirm(`Approuver la demande de ${request.full_name} ?`)) return
  
  actionLoading.value = true
  const { error } = await adminStore.approveMembershipRequest(request.id)
  
  if (!error) {
    alert('Demande approuvée avec succès !')
  } else {
    alert('Erreur lors de l\'approbation')
  }
  
  actionLoading.value = false
}

const openRejectModal = (request) => {
  selectedRequest.value = request
  showRejectModal.value = true
  rejectReason.value = ''
}

const handleReject = async () => {
  if (!rejectReason.value.trim()) {
    alert('Veuillez indiquer une raison')
    return
  }
  
  actionLoading.value = true
  const { error } = await adminStore.rejectMembershipRequest(
    selectedRequest.value.id,
    rejectReason.value
  )
  
  if (!error) {
    alert('Demande rejetée')
    showRejectModal.value = false
    selectedRequest.value = null
    rejectReason.value = ''
  } else {
    alert('Erreur lors du rejet')
  }
  
  actionLoading.value = false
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
          <span class="text-foreground">Demandes d'inscription</span>
        </div>
        <h1 class="heading-1">Demandes d'inscription</h1>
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
                placeholder="Rechercher par nom, email ou matricule..."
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
              @click="selectedStatus = status.value; adminStore.fetchMembershipRequests(status.value)"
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
      </div>

      <!-- Requests List -->
      <div v-if="adminStore.loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="card animate-pulse">
          <div class="h-32 bg-muted rounded"></div>
        </div>
      </div>

      <div v-else-if="filteredRequests.length > 0" class="space-y-4">
        <div
          v-for="request in filteredRequests"
          :key="request.id"
          class="card hover:shadow-lg transition-shadow"
        >
          <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <!-- Info -->
            <div class="flex-1">
              <div class="flex items-start gap-3 mb-3">
                <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {{ request.full_name.charAt(0) }}
                </div>
                <div class="flex-1">
                  <h3 class="font-bold text-lg">{{ request.full_name }}</h3>
                  <div class="flex flex-wrap gap-2 mt-1">
                    <span :class="['px-2 py-1 rounded-full text-xs font-medium', statuses.find(s => s.value === request.status)?.color]">
                      {{ statuses.find(s => s.value === request.status)?.label }}
                    </span>
                    <span v-if="request.level" class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs">
                      {{ request.level }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="space-y-2 text-sm">
                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {{ request.email }}
                </div>

                <div v-if="request.phone" class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {{ request.phone }}
                </div>

                <div v-if="request.student_id" class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                  </svg>
                  Matricule: {{ request.student_id }}
                </div>

                <div class="flex items-center text-muted-foreground">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Soumis le {{ formatDate(request.created_at) }}
                </div>
              </div>

              <!-- Motivation -->
              <div v-if="request.motivation" class="mt-4 p-3 bg-muted rounded-lg">
                <p class="text-sm font-medium mb-1">Motivation :</p>
                <p class="text-sm text-muted-foreground">{{ request.motivation }}</p>
              </div>

              <!-- Rejection Reason -->
              <div v-if="request.status === 'rejected' && request.rejection_reason" class="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p class="text-sm font-medium text-red-700 dark:text-red-300 mb-1">Raison du rejet :</p>
                <p class="text-sm text-red-600 dark:text-red-400">{{ request.rejection_reason }}</p>
              </div>
            </div>

            <!-- Actions -->
            <div v-if="request.status === 'pending'" class="flex flex-col gap-2 min-w-[200px]">
              <button
                @click="handleApprove(request)"
                :disabled="actionLoading"
                class="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                ✓ Approuver
              </button>
              <button
                @click="openRejectModal(request)"
                :disabled="actionLoading"
                class="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                ✗ Rejeter
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="card text-center py-16">
        <div class="text-6xl mb-4">📭</div>
        <h3 class="text-xl font-semibold mb-2">Aucune demande</h3>
        <p class="text-muted-foreground">
          Il n'y a pas de demandes {{ statuses.find(s => s.value === selectedStatus)?.label.toLowerCase() }}
        </p>
      </div>
    </div>

    <!-- Reject Modal -->
    <Transition name="modal-fade">
      <div v-if="showRejectModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showRejectModal = false">
        <div class="card max-w-md w-full">
          <h3 class="text-xl font-bold mb-4">Rejeter la demande</h3>
          <p class="text-muted-foreground mb-4">
            Vous êtes sur le point de rejeter la demande de <strong>{{ selectedRequest?.full_name }}</strong>.
          </p>
          
          <div class="mb-4">
            <label class="block text-sm font-medium mb-2">
              Raison du rejet <span class="text-red-500">*</span>
            </label>
            <textarea
              v-model="rejectReason"
              class="textarea"
              rows="4"
              placeholder="Expliquez pourquoi cette demande est rejetée..."
              :disabled="actionLoading"
            ></textarea>
          </div>

          <div class="flex space-x-3">
            <button
              @click="handleReject"
              :disabled="actionLoading || !rejectReason.trim()"
              class="btn-primary bg-red-600 hover:bg-red-700 flex-1"
            >
              {{ actionLoading ? 'Rejet...' : 'Confirmer le rejet' }}
            </button>
            <button
              @click="showRejectModal = false"
              :disabled="actionLoading"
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
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>