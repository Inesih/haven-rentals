import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/properties',
    name: 'Properties',
    component: () => import('../views/Properties.vue')
  },
  {
    path: '/property/:id',
    name: 'PropertyDetail',
    component: () => import('../views/PropertyDetail.vue'),
    props: true
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: () => import('../views/Auth/Login.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/auth/register',
    name: 'Register',
    component: () => import('../views/Auth/Register.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/landlord/dashboard',
    name: 'LandlordDashboard',
    component: () => import('../views/Landlord/Dashboard.vue'),
    meta: { requiresAuth: true, role: 'landlord' }
  },
  {
    path: '/landlord/properties',
    name: 'LandlordProperties',
    component: () => import('../views/Landlord/Properties.vue'),
    meta: { requiresAuth: true, role: 'landlord' }
  },
  {
    path: '/landlord/bookings',
    name: 'LandlordBookings',
    component: () => import('../views/Landlord/Bookings.vue'),
    meta: { requiresAuth: true, role: 'landlord' }
  },
  {
    path: '/tenant/dashboard',
    name: 'TenantDashboard',
    component: () => import('../views/Tenant/Dashboard.vue'),
    meta: { requiresAuth: true, role: 'tenant' }
  },
  {
    path: '/tenant/favorites',
    name: 'TenantFavorites',
    component: () => import('../views/Tenant/Favorites.vue'),
    meta: { requiresAuth: true, role: 'tenant' }
  },
  {
    path: '/tenant/applications',
    name: 'TenantApplications',
    component: () => import('../views/Tenant/Applications.vue'),
    meta: { requiresAuth: true, role: 'tenant' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation Guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth/login')
    return
  }
  
  // Check if route is guest only (login/register) and user is already logged in
  if (to.meta.guestOnly && authStore.isAuthenticated) {
    const redirectPath = authStore.isLandlord ? '/landlord/dashboard' : '/tenant/dashboard'
    next(redirectPath)
    return
  }
  
  // Check role-based access
  if (to.meta.role) {
    if (to.meta.role === 'landlord' && !authStore.isLandlord) {
      next('/tenant/dashboard')
      return
    }
    if (to.meta.role === 'tenant' && !authStore.isTenant) {
      next('/landlord/dashboard')
      return
    }
  }
  
  next()
})

export default router