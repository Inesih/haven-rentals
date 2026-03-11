import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isLandlord = computed(() => user.value?.role === 'landlord')
  const isTenant = computed(() => user.value?.role === 'tenant')
  const currentUser = computed(() => user.value)

  // Actions
  const login = async (credentials) => {
    loading.value = true
    error.value = null
    
    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock authentication logic
      if (credentials.email && credentials.password) {
        // Determine role based on email for demo
        const role = credentials.email.includes('landlord') ? 'landlord' : 'tenant'
        
        user.value = {
          id: Date.now(),
          email: credentials.email,
          name: credentials.email.split('@')[0],
          role: role,
          avatar: `https://ui-avatars.com/api/?name=${credentials.email}&background=random`
        }
        token.value = 'mock-jwt-token-' + Date.now()
        
        return { success: true, role }
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (err) {
      error.value = err.message
      return { success: false, error: err.message }
    } finally {
      loading.value = false
    }
  }

  const register = async (userData) => {
    loading.value = true
    error.value = null
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      user.value = {
        id: Date.now(),
        email: userData.email,
        name: userData.name,
        role: userData.role || 'tenant',
        avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=random`
      }
      token.value = 'mock-jwt-token-' + Date.now()
      
      return { success: true }
    } catch (err) {
      error.value = err.message
      return { success: false, error: err.message }
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    error.value = null
  }

  const updateProfile = (updates) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isLandlord,
    isTenant,
    currentUser,
    login,
    register,
    logout,
    updateProfile
  }
}, {
  persist: {
    key: 'haven-auth',
    paths: ['user', 'token']
  }
})