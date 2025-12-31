<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAdminStore } from '@/stores/admin'

const adminStore = useAdminStore()

const searchQuery = ref('')
const selectedRole = ref('all')
const selectedStatus = ref('all')
const selectedUser = ref(null)
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const actionLoading = ref(false)

const editForm = ref({
  full_name: '',
  email: '',
  role: '',
  level: '',
  student_id: '',
  phone: '',
  bio: '',
  is_active: true
})

const roles = [
  { value: 'all', label: 'Tous les rôles', color: 'bg-gray-100 dark:bg-gray-800' },
  { value: 'admin', label: 'Administrateurs', color: 'bg-purple-100 dark:bg-purple-900' },
  { value: 'membre', label: 'Membres', color: 'bg-blue-100 dark:bg-blue-900' },
  { value: 'visiteur', label: 'Visiteurs', color: 'bg-gray-100 dark:bg-gray-800' }
]

const statuses = [
  { value: 'all', label: 'Tous' },
  { value: 'active', label: 'Actifs' },
  { value: 'inactive', label: 'Inactifs' }
]

onMounted(async () => {
  await loadUsers()
})

const loadUsers = async () => {
  const filters = {}
  
  if (selectedRole.value !== 'all') {
    filters.role = selectedRole.value
  }
  
  if (selectedStatus.value === 'active') {
    filters.isActive = true
  } else if (selectedStatus.value === 'inactive') {
    filters.isActive = false
  }
  
  await adminStore.fetchUsers(filters)
}

const filteredUsers = computed(() => {
  let users = adminStore.users
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    users = users.filter(u => 
      u.full_name?.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      u.student_id?.toLowerCase().includes(query)
    )
  }
  
  return users
})

const openEditModal = (user) => {
  selectedUser.value = user
  editForm.value = {
    full_name: user.full_name || '',
    email: user.email || '',
    role: user.role || 'visiteur',
    level: user.level || '',
    student_id: user.student_id || '',
    phone: user.phone || '',
    bio: user.bio || '',
    is_active: user.is_active !== false
  }
  showEditModal.value = true
}

const handleSaveUser = async () => {
  if (!selectedUser.value) return
  
  actionLoading.value = true
  
  const { error } = await adminStore.updateUser(selectedUser.value.id, editForm.value)
  
  if (!error) {
    alert('Utilisateur mis à jour avec succès !')
    showEditModal.value = false
    selectedUser.value = null
  } else {
    alert('Erreur lors de la mise à jour')
  }
  
  actionLoading.value = false
}

const toggleUserStatus = async (user) => {
  const newStatus = !user.is_active
  const action = newStatus ? 'activer' : 'désactiver'
  
  if (!confirm(`Voulez-vous ${action} ${user.full_name || user.email} ?`)) return
  
  const { error } = await adminStore.toggleUserStatus(user.id, newStatus)
  
  if (!error) {
    alert(`Utilisateur ${action === 'activer' ? 'activé' : 'désactivé'} avec succès !`)
    await loadUsers()
  } else {
    alert('Erreur lors du changement de statut')
  }
}

const changeUserRole = async (user, newRole) => {
  if (!confirm(`Changer le rôle de ${user.full_name || user.email} en ${newRole} ?`)) return
  
  const { error } = await adminStore.updateUserRole(user.id, newRole)
  
  if (!error) {
    alert('Rôle modifié avec succès !')
    await loadUsers()
  } else {
    alert('Erreur lors du changement de rôle')
  }
}

const getRoleBadgeColor = (role) => {
  const colors = {
    'admin': 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
    'membre': 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    'visiteur': 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
  }
  return colors[role] || colors['visiteur']
}

const formatDate = (dateString) => {
  if (!dateString) return 'Non défini'
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getInitials = (name, email) => {
  if (name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }
  return email.slice(0, 2).toUpperCase()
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
          <span class="text-foreground">Utilisateurs</span>
        </div>
        <div class="flex items-center justify-between">
          <h1 class="heading-1">Gestion des Utilisateurs</h1>
          <div class="text-sm text-muted-foreground">
            {{ filteredUsers.length }} utilisateur(s)
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Search -->
          <div class="md:col-span-1">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                class="input pl-10"
                placeholder="Rechercher..."
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <!-- Role Filter -->
          <div>
            <select
              v-model="selectedRole"
              @change="loadUsers"
              class="input"
            >
              <option v-for="role in roles" :key="role.value" :value="role.value">
                {{ role.label }}
              </option>
            </select>
          </div>

          <!-- Status Filter -->
          <div>
            <select
              v-model="selectedStatus"
              @change="loadUsers"
              class="input"
            >
              <option v-for="status in statuses" :key="status.value" :value="status.value">
                {{ status.label }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-muted">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Utilisateur
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Rôle
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Niveau
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Statut
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Membre depuis
                </th>
                <th class="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-muted/50 transition-colors">
                <!-- User Info -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {{ getInitials(user.full_name, user.email) }}
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium">{{ user.full_name || 'Sans nom' }}</div>
                      <div class="text-sm text-muted-foreground">{{ user.email }}</div>
                    </div>
                  </div>
                </td>

                <!-- Role -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <select
                    :value="user.role"
                    @change="changeUserRole(user, $event.target.value)"
                    :class="['px-3 py-1 rounded-full text-xs font-medium border-0', getRoleBadgeColor(user.role)]"
                  >
                    <option value="admin">Administrateur</option>
                    <option value="membre">Membre</option>
                    <option value="visiteur">Visiteur</option>
                  </select>
                </td>

                <!-- Level -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <span v-if="user.level" class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs">
                    {{ user.level }}
                  </span>
                  <span v-else class="text-sm text-muted-foreground">-</span>
                </td>

                <!-- Status -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <button
                    @click="toggleUserStatus(user)"
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                      user.is_active !== false
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 hover:bg-green-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 hover:bg-red-200'
                    ]"
                  >
                    {{ user.is_active !== false ? 'Actif' : 'Inactif' }}
                  </button>
                </td>

                <!-- Member Since -->
                <td class="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {{ formatDate(user.member_since || user.created_at) }}
                </td>

                <!-- Actions -->
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    @click="openEditModal(user)"
                    class="text-primary-600 hover:text-primary-900 dark:hover:text-primary-400 mr-3"
                  >
                    Modifier
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div v-if="filteredUsers.length === 0 && !adminStore.loading" class="text-center py-12">
          <div class="text-6xl mb-4">👤</div>
          <h3 class="text-xl font-semibold mb-2">Aucun utilisateur trouvé</h3>
          <p class="text-muted-foreground">
            Essayez de modifier vos critères de recherche
          </p>
        </div>

        <!-- Loading -->
        <div v-if="adminStore.loading" class="text-center py-12">
          <div class="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mx-auto"></div>
          <p class="text-muted-foreground mt-4">Chargement...</p>
        </div>
      </div>
    </div>

    <!-- Edit User Modal -->
    <Transition name="modal-fade">
      <div v-if="showEditModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showEditModal = false">
        <div class="card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <h3 class="text-xl font-bold mb-6">Modifier l'utilisateur</h3>
          
          <form @submit.prevent="handleSaveUser" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Full Name -->
              <div>
                <label class="block text-sm font-medium mb-2">Nom complet</label>
                <input
                  v-model="editForm.full_name"
                  type="text"
                  class="input"
                  placeholder="Jean Dupont"
                />
              </div>

              <!-- Email -->
              <div>
                <label class="block text-sm font-medium mb-2">Email</label>
                <input
                  v-model="editForm.email"
                  type="email"
                  class="input"
                  disabled
                />
              </div>

              <!-- Role -->
              <div>
                <label class="block text-sm font-medium mb-2">Rôle</label>
                <select v-model="editForm.role" class="input">
                  <option value="admin">Administrateur</option>
                  <option value="membre">Membre</option>
                  <option value="visiteur">Visiteur</option>
                </select>
              </div>

              <!-- Level -->
              <div>
                <label class="block text-sm font-medium mb-2">Niveau</label>
                <select v-model="editForm.level" class="input">
                  <option value="">Non défini</option>
                  <option value="L1">L1</option>
                  <option value="L2">L2</option>
                  <option value="L3">L3</option>
                  <option value="M1">M1</option>
                  <option value="M2">M2</option>
                </select>
              </div>

              <!-- Student ID -->
              <div>
                <label class="block text-sm font-medium mb-2">Matricule</label>
                <input
                  v-model="editForm.student_id"
                  type="text"
                  class="input"
                  placeholder="EX: 123456"
                />
              </div>

              <!-- Phone -->
              <div>
                <label class="block text-sm font-medium mb-2">Téléphone</label>
                <input
                  v-model="editForm.phone"
                  type="tel"
                  class="input"
                  placeholder="+261 34 00 000 00"
                />
              </div>
            </div>

            <!-- Bio -->
            <div>
              <label class="block text-sm font-medium mb-2">Biographie</label>
              <textarea
                v-model="editForm.bio"
                class="textarea"
                rows="3"
                placeholder="Quelques mots sur l'utilisateur..."
              ></textarea>
            </div>

            <!-- Active Status -->
            <div class="flex items-center space-x-3">
              <input
                v-model="editForm.is_active"
                type="checkbox"
                id="is_active"
                class="w-4 h-4 text-primary-600 rounded"
              />
              <label for="is_active" class="text-sm font-medium">
                Compte actif
              </label>
            </div>

            <!-- Actions -->
            <div class="flex space-x-3 pt-4">
              <button
                type="submit"
                :disabled="actionLoading"
                class="btn-primary flex-1"
              >
                {{ actionLoading ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
              <button
                type="button"
                @click="showEditModal = false"
                :disabled="actionLoading"
                class="btn-secondary flex-1"
              >
                Annuler
              </button>
            </div>
          </form>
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