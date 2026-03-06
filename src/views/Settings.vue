<template>
  <div class="min-h-screen pt-16 md:pt-20">
    <div class="section-padding bg-gradient-to-br from-gray-50 via-white to-mint-50 dark:from-finance-darker dark:via-finance-dark dark:to-finance-dark">
      <div class="container-custom max-w-4xl">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-100 mb-2">
            Settings
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            Manage your account preferences and settings
          </p>
        </div>

        <!-- Account Information -->
        <div class="card mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <ion-icon name="person-outline" class="text-mint-600 mr-2 text-3xl"></ion-icon>
            Account Information
          </h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                v-model="userEmail"
                disabled
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-finance-dark text-gray-500 dark:text-gray-400 cursor-not-allowed"
              />
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                User ID
              </label>
              <div class="flex items-center gap-2">
                <input
                  type="text"
                  :value="authStore.userId"
                  disabled
                  class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-finance-dark text-gray-500 dark:text-gray-400 cursor-not-allowed font-mono text-sm"
                />
                <button
                  @click="copyUserId"
                  class="btn-secondary"
                  title="Copy User ID"
                >
                  <ion-icon name="copy-outline"></ion-icon>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Member Since
              </label>
              <input
                type="text"
                :value="memberSince"
                disabled
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-finance-dark text-gray-500 dark:text-gray-400 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        <!-- Preferences -->
        <div class="card mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <ion-icon name="settings-outline" class="text-mint-600 mr-2 text-3xl"></ion-icon>
            Preferences
          </h2>

          <div class="space-y-6">
            <!-- Theme Toggle -->
            <div class="flex items-center justify-between">
              <div>
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Dark Mode
                </label>
                <p class="text-xs text-gray-500 dark:text-gray-500">
                  Toggle between light and dark theme
                </p>
              </div>
              <button
                @click="toggleTheme"
                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                :class="isDarkMode ? 'bg-mint-600' : 'bg-gray-300'"
              >
                <span
                  class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                  :class="isDarkMode ? 'translate-x-6' : 'translate-x-1'"
                ></span>
              </button>
            </div>

            <!-- Email Notifications -->
            <div class="flex items-center justify-between">
              <div>
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Notifications
                </label>
                <p class="text-xs text-gray-500 dark:text-gray-500">
                  Receive updates about new resources and features
                </p>
              </div>
              <button
                @click="emailNotifications = !emailNotifications"
                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                :class="emailNotifications ? 'bg-mint-600' : 'bg-gray-300'"
              >
                <span
                  class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                  :class="emailNotifications ? 'translate-x-6' : 'translate-x-1'"
                ></span>
              </button>
            </div>

            <!-- Practice Reminders -->
            <div class="flex items-center justify-between">
              <div>
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Practice Reminders
                </label>
                <p class="text-xs text-gray-500 dark:text-gray-500">
                  Get reminders to practice daily
                </p>
              </div>
              <button
                @click="practiceReminders = !practiceReminders"
                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                :class="practiceReminders ? 'bg-mint-600' : 'bg-gray-300'"
              >
                <span
                  class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                  :class="practiceReminders ? 'translate-x-6' : 'translate-x-1'"
                ></span>
              </button>
            </div>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button @click="savePreferences" class="btn-primary">
              <ion-icon name="save-outline" class="mr-2"></ion-icon>
              Save Preferences
            </button>
          </div>
        </div>

        <!-- Privacy & Data -->
        <div class="card mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <ion-icon name="shield-outline" class="text-mint-600 mr-2 text-3xl"></ion-icon>
            Privacy & Data
          </h2>

          <div class="space-y-4">
            <button
              @click="exportData"
              class="w-full text-left px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-finance-dark transition-colors flex items-center justify-between"
            >
              <div>
                <div class="font-medium text-gray-900 dark:text-gray-100">Export Your Data</div>
                <div class="text-sm text-gray-500 dark:text-gray-500">Download all your data in JSON format</div>
              </div>
              <ion-icon name="download-outline" class="text-2xl text-mint-600"></ion-icon>
            </button>

            <button
              class="w-full text-left px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-finance-dark transition-colors flex items-center justify-between"
            >
              <div>
                <div class="font-medium text-gray-900 dark:text-gray-100">Privacy Policy</div>
                <div class="text-sm text-gray-500 dark:text-gray-500">Review how we handle your data</div>
              </div>
              <ion-icon name="document-text-outline" class="text-2xl text-mint-600"></ion-icon>
            </button>
          </div>
        </div>

        <!-- Security -->
        <div class="card mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <ion-icon name="lock-closed-outline" class="text-mint-600 mr-2 text-3xl"></ion-icon>
            Security
          </h2>

          <div class="space-y-4">
            <button
              @click="showPasswordModal = true"
              class="w-full text-left px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-finance-dark transition-colors flex items-center justify-between"
            >
              <div>
                <div class="font-medium text-gray-900 dark:text-gray-100">Change Password</div>
                <div class="text-sm text-gray-500 dark:text-gray-500">Update your account password</div>
              </div>
              <ion-icon name="chevron-forward-outline" class="text-2xl text-gray-400"></ion-icon>
            </button>

            <button
              @click="showDeleteModal = true"
              class="w-full text-left px-4 py-3 border border-red-300 dark:border-red-900 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors flex items-center justify-between"
            >
              <div>
                <div class="font-medium text-red-600 dark:text-red-400">Delete Account</div>
                <div class="text-sm text-red-500 dark:text-red-500">Permanently delete your account and data</div>
              </div>
              <ion-icon name="trash-outline" class="text-2xl text-red-600 dark:text-red-400"></ion-icon>
            </button>
          </div>
        </div>

        <!-- Password Change Modal -->
        <div v-if="showPasswordModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="card max-w-md w-full">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100">Change Password</h3>
              <button @click="showPasswordModal = false" class="text-gray-400 hover:text-gray-600">
                <ion-icon name="close-outline" class="text-2xl"></ion-icon>
              </button>
            </div>

            <form @submit.prevent="changePassword" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Current Password
                </label>
                <input
                  v-model="passwordForm.current"
                  type="password"
                  required
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-finance-dark text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  New Password
                </label>
                <input
                  v-model="passwordForm.new"
                  type="password"
                  required
                  minlength="6"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-finance-dark text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm New Password
                </label>
                <input
                  v-model="passwordForm.confirm"
                  type="password"
                  required
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-finance-dark text-gray-900 dark:text-gray-100"
                />
              </div>

              <div class="flex gap-3">
                <button type="button" @click="showPasswordModal = false" class="btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" class="btn-primary flex-1">
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Delete Account Modal -->
        <div v-if="showDeleteModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="card max-w-md w-full">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-red-600 dark:text-red-400">Delete Account</h3>
              <button @click="showDeleteModal = false" class="text-gray-400 hover:text-gray-600">
                <ion-icon name="close-outline" class="text-2xl"></ion-icon>
              </button>
            </div>

            <div class="mb-6">
              <p class="text-gray-700 dark:text-gray-300 mb-4">
                This action cannot be undone. All your data including:
              </p>
              <ul class="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <li>Coding submissions and progress</li>
                <li>Practice statistics</li>
                <li>Bookmarked resources</li>
                <li>Account preferences</li>
              </ul>
              <p class="text-gray-700 dark:text-gray-300">
                will be permanently deleted.
              </p>
            </div>

            <form @submit.prevent="deleteAccount" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type "DELETE" to confirm
                </label>
                <input
                  v-model="deleteConfirmText"
                  type="text"
                  required
                  placeholder="DELETE"
                  class="w-full px-4 py-2 border border-red-300 dark:border-red-900 rounded-lg bg-white dark:bg-finance-dark text-gray-900 dark:text-gray-100"
                />
              </div>

              <div class="flex gap-3">
                <button type="button" @click="showDeleteModal = false" class="btn-secondary flex-1">
                  Cancel
                </button>
                <button
                  type="submit"
                  :disabled="deleteConfirmText !== 'DELETE'"
                  class="flex-1 btn-primary bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Delete Account
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { supabase } from '../services/supabase'

export default {
  name: 'Settings',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()

    const userEmail = computed(() => authStore.userEmail)
    const memberSince = ref('Loading...')
    const isDarkMode = ref(false)
    const emailNotifications = ref(true)
    const practiceReminders = ref(false)
    
    const showPasswordModal = ref(false)
    const showDeleteModal = ref(false)
    
    const passwordForm = ref({
      current: '',
      new: '',
      confirm: ''
    })
    
    const deleteConfirmText = ref('')

    const toggleTheme = () => {
      isDarkMode.value = !isDarkMode.value
      document.documentElement.classList.toggle('dark')
      localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light')
      window.$toast?.(`Theme changed to ${isDarkMode.value ? 'dark' : 'light'} mode`, 'success')
    }

    const copyUserId = () => {
      navigator.clipboard.writeText(authStore.userId)
      window.$toast?.('User ID copied to clipboard', 'success')
    }

    const savePreferences = () => {
      // Save to localStorage or database
      localStorage.setItem('emailNotifications', emailNotifications.value)
      localStorage.setItem('practiceReminders', practiceReminders.value)
      window.$toast?.('Preferences saved successfully', 'success')
    }

    const exportData = async () => {
      try {
        // Fetch user data from various tables
        const { data: codingData } = await supabase
          .from('coding_submissions')
          .select('*')
          .eq('user_id', authStore.userId)

        const { data: practiceData } = await supabase
          .from('practice_stats')
          .select('*')
          .eq('user_id', authStore.userId)

        const { data: bookmarks } = await supabase
          .from('bookmarks')
          .select('*')
          .eq('user_id', authStore.userId)

        const exportData = {
          user: {
            id: authStore.userId,
            email: authStore.userEmail,
            exportDate: new Date().toISOString()
          },
          coding: codingData || [],
          practice: practiceData || [],
          bookmarks: bookmarks || []
        }

        // Create and download JSON file
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `quantaddict-data-${Date.now()}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)

        window.$toast?.('Data exported successfully', 'success')
      } catch (error) {
        console.error('Export error:', error)
        window.$toast?.('Failed to export data', 'error')
      }
    }

    const changePassword = async () => {
      if (passwordForm.value.new !== passwordForm.value.confirm) {
        window.$toast?.('New passwords do not match', 'error')
        return
      }

      try {
        const { error } = await supabase.auth.updateUser({
          password: passwordForm.value.new
        })

        if (error) throw error

        window.$toast?.('Password updated successfully', 'success')
        showPasswordModal.value = false
        passwordForm.value = { current: '', new: '', confirm: '' }
      } catch (error) {
        console.error('Password change error:', error)
        window.$toast?.('Failed to update password', 'error')
      }
    }

    const deleteAccount = async () => {
      if (deleteConfirmText.value !== 'DELETE') {
        window.$toast?.('Please type DELETE to confirm', 'error')
        return
      }

      try {
        // Delete user data from tables
        await supabase.from('coding_submissions').delete().eq('user_id', authStore.userId)
        await supabase.from('practice_stats').delete().eq('user_id', authStore.userId)
        await supabase.from('bookmarks').delete().eq('user_id', authStore.userId)

        // Delete auth user
        const { error } = await supabase.auth.admin.deleteUser(authStore.userId)
        if (error) throw error

        window.$toast?.('Account deleted successfully', 'success')
        await authStore.signOut()
        router.push('/')
      } catch (error) {
        console.error('Delete account error:', error)
        window.$toast?.('Failed to delete account. Please contact support.', 'error')
      }
    }

    const loadMemberSince = async () => {
      try {
        const { data } = await supabase
          .from('profiles')
          .select('created_at')
          .eq('id', authStore.userId)
          .single()

        if (data?.created_at) {
          memberSince.value = new Date(data.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })
        }
      } catch (error) {
        memberSince.value = 'Unknown'
      }
    }

    onMounted(() => {
      // Load theme preference
      const theme = localStorage.getItem('theme')
      isDarkMode.value = theme === 'dark' || document.documentElement.classList.contains('dark')

      // Load preferences
      emailNotifications.value = localStorage.getItem('emailNotifications') !== 'false'
      practiceReminders.value = localStorage.getItem('practiceReminders') === 'true'

      loadMemberSince()
    })

    return {
      authStore,
      userEmail,
      memberSince,
      isDarkMode,
      emailNotifications,
      practiceReminders,
      showPasswordModal,
      showDeleteModal,
      passwordForm,
      deleteConfirmText,
      toggleTheme,
      copyUserId,
      savePreferences,
      exportData,
      changePassword,
      deleteAccount
    }
  }
}
</script>

<style scoped>
/* Modal backdrop animation */
.fixed {
  animation: fadeIn 0.2s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
