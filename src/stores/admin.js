import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from './auth'

export const useAdminStore = defineStore('admin', () => {
  const authStore = useAuthStore()
  
  // État
  const membershipRequests = ref([])
  const users = ref([])
  const stats = ref(null)
  const loading = ref(false)

  // Computed
  const pendingRequests = computed(() => 
    membershipRequests.value.filter(r => r.status === 'pending')
  )

  const isAdmin = computed(() => authStore.isAdmin)

  // ========================================
  // MEMBERSHIP REQUESTS
  // ========================================

  // Récupérer toutes les demandes
  const fetchMembershipRequests = async (status = null) => {
  try {
    loading.value = true
    
    let query = supabase
      .from('membership_requests')
      .select(`
        *,
        user:user_id(id, email, full_name, avatar_url),
        reviewer:reviewed_by(id, full_name)
      `)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) throw error

    membershipRequests.value = data
    return { data, error: null }
  } catch (error) {
    console.error('Error fetching membership requests:', error)
    return { data: null, error }
  } finally {
    loading.value = false
  }
}

  // Approuver une demande
  const approveMembershipRequest = async (requestId) => {
    try {
      const { error } = await supabase.rpc('approve_membership_request', {
        request_id: requestId,
        admin_user_id: authStore.user.id
      })

      if (error) throw error

      // Rafraîchir la liste
      await fetchMembershipRequests()
      
      return { error: null }
    } catch (error) {
      console.error('Error approving request:', error)
      return { error }
    }
  }

  // Rejeter une demande
  const rejectMembershipRequest = async (requestId, reason) => {
    try {
      const { error } = await supabase.rpc('reject_membership_request', {
        request_id: requestId,
        admin_user_id: authStore.user.id,
        reason: reason
      })

      if (error) throw error

      // Rafraîchir la liste
      await fetchMembershipRequests()
      
      return { error: null }
    } catch (error) {
      console.error('Error rejecting request:', error)
      return { error }
    }
  }

  // ========================================
  // USERS MANAGEMENT
  // ========================================

  // Récupérer tous les utilisateurs
  const fetchUsers = async (filters = {}) => {
    try {
      loading.value = true
      
      let query = supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (filters.role) {
        query = query.eq('role', filters.role)
      }

      if (filters.isActive !== undefined) {
        query = query.eq('is_active', filters.isActive)
      }

      const { data, error } = await query

      if (error) throw error

      users.value = data
      return { data, error: null }
    } catch (error) {
      console.error('Error fetching users:', error)
      return { data: null, error }
    } finally {
      loading.value = false
    }
  }

  // Mettre à jour un utilisateur
  const updateUser = async (userId, updates) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error

      // Log l'action
      await logAdminAction('update_user', 'profile', userId, updates)

      // Rafraîchir la liste
      await fetchUsers()

      return { data, error: null }
    } catch (error) {
      console.error('Error updating user:', error)
      return { data: null, error }
    }
  }

  // Désactiver/Activer un utilisateur
  const toggleUserStatus = async (userId, isActive) => {
    return await updateUser(userId, { is_active: isActive })
  }

  // Changer le rôle d'un utilisateur
  const updateUserRole = async (userId, role) => {
    return await updateUser(userId, { role })
  }

  // ========================================
  // BLOG MANAGEMENT
  // ========================================

  // Créer un article
  const createBlogPost = async (postData) => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .insert({
          ...postData,
          author_id: authStore.user.id
        })
        .select()
        .single()

      if (error) throw error

      await logAdminAction('create_blog_post', 'blog_post', data.id, postData)

      return { data, error: null }
    } catch (error) {
      console.error('Error creating blog post:', error)
      return { data: null, error }
    }
  }

  // Mettre à jour un article
  const updateBlogPost = async (postId, updates) => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .update(updates)
        .eq('id', postId)
        .select()
        .single()

      if (error) throw error

      await logAdminAction('update_blog_post', 'blog_post', postId, updates)

      return { data, error: null }
    } catch (error) {
      console.error('Error updating blog post:', error)
      return { data: null, error }
    }
  }

  // Supprimer un article
  const deleteBlogPost = async (postId) => {
    try {
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', postId)

      if (error) throw error

      await logAdminAction('delete_blog_post', 'blog_post', postId)

      return { error: null }
    } catch (error) {
      console.error('Error deleting blog post:', error)
      return { error }
    }
  }

  // ========================================
  // ACTIVITIES MANAGEMENT
  // ========================================

  // Créer une activité
  const createActivity = async (activityData) => {
    try {
      const { data, error } = await supabase
        .from('activities')
        .insert({
          ...activityData,
          created_by: authStore.user.id
        })
        .select()
        .single()

      if (error) throw error

      await logAdminAction('create_activity', 'activity', data.id, activityData)

      return { data, error: null }
    } catch (error) {
      console.error('Error creating activity:', error)
      return { data: null, error }
    }
  }

  // Mettre à jour une activité
  const updateActivity = async (activityId, updates) => {
    try {
      const { data, error } = await supabase
        .from('activities')
        .update(updates)
        .eq('id', activityId)
        .select()
        .single()

      if (error) throw error

      await logAdminAction('update_activity', 'activity', activityId, updates)

      return { data, error: null }
    } catch (error) {
      console.error('Error updating activity:', error)
      return { data: null, error }
    }
  }

  // Supprimer une activité
  const deleteActivity = async (activityId) => {
    try {
      const { error } = await supabase
        .from('activities')
        .delete()
        .eq('id', activityId)

      if (error) throw error

      await logAdminAction('delete_activity', 'activity', activityId)

      return { error: null }
    } catch (error) {
      console.error('Error deleting activity:', error)
      return { error }
    }
  }

  // ========================================
  // STATISTICS
  // ========================================

  const fetchStats = async () => {
    try {
      loading.value = true

      // Nombre total d'utilisateurs
      const { count: totalUsers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })

      // Nombre de membres actifs
      const { count: activeMembers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'membre')
        .eq('is_active', true)

      // Demandes en attente
      const { count: pendingRequestsCount } = await supabase
        .from('membership_requests')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending')

      // Articles publiés
      const { count: publishedPosts } = await supabase
        .from('blog_posts')
        .select('*', { count: 'exact', head: true })
        .eq('published', true)

      // Activités à venir
      const { count: upcomingActivities } = await supabase
        .from('activities')
        .select('*', { count: 'exact', head: true })
        .eq('published', true)
        .gte('start_date', new Date().toISOString())

      stats.value = {
        totalUsers,
        activeMembers,
        pendingRequests: pendingRequestsCount,
        publishedPosts,
        upcomingActivities
      }

      return { data: stats.value, error: null }
    } catch (error) {
      console.error('Error fetching stats:', error)
      return { data: null, error }
    } finally {
      loading.value = false
    }
  }

  // ========================================
  // ADMIN LOGS
  // ========================================

  const logAdminAction = async (action, targetType, targetId, details = {}) => {
    try {
      await supabase.from('admin_logs').insert({
        admin_id: authStore.user.id,
        action,
        target_type: targetType,
        target_id: targetId,
        details
      })
    } catch (error) {
      console.error('Error logging admin action:', error)
    }
  }

  const fetchAdminLogs = async (limit = 50) => {
    try {
      const { data, error } = await supabase
        .from('admin_logs')
        .select(`
          *,
          admin:profiles(id, full_name, email)
        `)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Error fetching admin logs:', error)
      return { data: null, error }
    }
  }

  return {
    // État
    membershipRequests,
    users,
    stats,
    loading,
    // Computed
    pendingRequests,
    isAdmin,
    // Actions - Membership
    fetchMembershipRequests,
    approveMembershipRequest,
    rejectMembershipRequest,
    // Actions - Users
    fetchUsers,
    updateUser,
    toggleUserStatus,
    updateUserRole,
    // Actions - Blog
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
    // Actions - Activities
    createActivity,
    updateActivity,
    deleteActivity,
    // Actions - Stats
    fetchStats,
    // Actions - Logs
    fetchAdminLogs
  }
})