import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: {
        title: 'Accueil - AEMIA',
      },
    },
    {
      path: '/a-propos',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: 'À propos - AEMIA',
      },
    },
    {
      path: '/activites',
      name: 'activities',
      component: () => import('../views/ActivitiesView.vue'),
      meta: {
        title: 'Activités - AEMIA',
      },
    },
    { 
      path: '/activites/:id',
      name: 'activity',
      component: () => import('../views/ActivityDetail.vue'),
      meta: {
        title: 'Activités - AEMIA',
      },
    },
    {
      path: '/ressources',
      name: 'resources',
      component: () => import('../views/ResourcesView.vue'),
      meta: {
        title: 'Ressources - AEMIA',
      },
    },
    {
      path: '/ressources/L1',
      name: 'L1',
      component: () => import('../views/L1.vue'),
      meta: {
        title: 'Ressources L1 - AEMIA',
      },
    },
    {
      path: '/ressources/L2',
      name: 'L2',
      component: () => import('../views/L2.vue'),
      meta: {
        title: 'Ressources L2 - AEMIA',
      },
    },
    {
      path: '/ressources/L3',
      name: 'L3',
      component: () => import('../views/L3.vue'),
      meta: {
        title: 'Ressources L3 - AEMIA',
      },
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/BlogView.vue'),
      meta: {
        title: 'Blog - AEMIA',
      },
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('../views/BlogPostView.vue'),
      meta: {
        title: 'Article - AEMIA',
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
      meta: {
        title: 'Contact - AEMIA',
      },
    },
    {
      path: '/conditions',
      name: 'terms',
      component: () => import('../views/TermsView.vue'),
      meta: {
        title: "Conditions d'utilisation - AEMIA",
      },
    },
    {
      path: '/confidentialite',
      name: 'privacy',
      component: () => import('../views/PrivacyView.vue'),
      meta: {
        title: 'Politique de confidentialité - AEMIA',
      },
    },
    // Admin Routes
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/admin/DashboardView.vue'),
      meta: {
        title: 'Admin - AEMIA',
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/admin/requests',
      name: 'admin-requests',
      component: () => import('../views/admin/MembershipRequestsView.vue'),
      meta: {
        title: "Demandes d'inscription - Admin",
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component: () => import('../views/admin/UsersView.vue'),
      meta: {
        title: 'Gestion des Utilisateurs - Admin',
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/admin/blog',
      name: 'admin-blog',
      component: () => import('../views/admin/BlogView.vue'),
      meta: {
        title: 'Gestion du Blog - Admin',
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/admin/blog/:id',
      name: 'admin-blog-editor',
      component: () => import('../views/admin/BlogEditorView.vue'),
      meta: {
        title: 'Éditeur - Admin',
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'Page non trouvée - AEMIA',
      },
    },
    {
      path: '/admin/messages',
      name: 'admin-messages',
      component: () => import('../views/admin/MessagesView.vue'),
      meta: {
        title: 'Messages - Admin',
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    { path: '/admin/activites', component: () => import('@/views/AdminActivities.vue') }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  },
})

// Mettre à jour le titre de la page
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'AEMIA'

  // Protection des routes admin
  if (to.meta.requiresAuth) {
    const authStore = useAuthStore()

    if (!authStore.isAuthenticated) {
      // Rediriger vers l'accueil si pas connecté
      next({ name: 'home' })
      return
    }

    if (to.meta.requiresAdmin && !authStore.isAdmin) {
      // Rediriger vers l'accueil si pas admin
      next({ name: 'home' })
      return
    }
  }

  next()
})

export default router
