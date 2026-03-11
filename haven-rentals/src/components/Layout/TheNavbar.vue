<template>
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <div class="container navbar-container">
      <router-link to="/" class="logo" aria-label="Haven Rentals Home">
        <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        <span class="logo-text">Haven</span>
      </router-link>

      <button 
        class="mobile-menu-btn" 
        @click="isMenuOpen = !isMenuOpen"
        :aria-expanded="isMenuOpen"
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="nav-links" :class="{ 'nav-open': isMenuOpen }">
        <router-link to="/" class="nav-link" @click="closeMenu">Home</router-link>
        <router-link to="/properties" class="nav-link" @click="closeMenu">Properties</router-link>
        
        <template v-if="!isAuthenticated">
          <router-link to="/auth/login" class="nav-link" @click="closeMenu">Sign In</router-link>
          <router-link to="/auth/register" class="btn btn-primary" @click="closeMenu">Get Started</router-link>
        </template>
        
        <template v-else>
          <div class="user-menu" ref="userMenuRef">
            <button 
              class="user-btn" 
              @click="isUserMenuOpen = !isUserMenuOpen"
              aria-haspopup="true"
              :aria-expanded="isUserMenuOpen"
            >
              <img 
                :src="currentUser?.avatar || '/default-avatar.png'" 
                :alt="currentUser?.name"
                class="user-avatar"
              >
              <span class="user-name">{{ currentUser?.name }}</span>
              <svg class="chevron" :class="{ 'rotate': isUserMenuOpen }" viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
            
            <transition name="dropdown">
              <div v-if="isUserMenuOpen" class="dropdown-menu" role="menu">
                <router-link 
                  :to="dashboardLink" 
                  class="dropdown-item" 
                  role="menuitem"
                  @click="closeAll"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                  </svg>
                  Dashboard
                </router-link>
                
                <button 
                  class="dropdown-item logout" 
                  role="menuitem"
                  @click="handleLogout"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Logout
                </button>
              </div>
            </transition>
          </div>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { onClickOutside } from '../../composables/useClickOutside'

const router = useRouter()
const authStore = useAuthStore()
const isMenuOpen = ref(false)
const isUserMenuOpen = ref(false)
const userMenuRef = ref(null)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const currentUser = computed(() => authStore.currentUser)
const dashboardLink = computed(() => 
  authStore.isLandlord ? '/landlord/dashboard' : '/tenant/dashboard'
)

onClickOutside(userMenuRef, () => {
  isUserMenuOpen.value = false
})

const closeMenu = () => {
  isMenuOpen.value = false
}

const closeAll = () => {
  isMenuOpen.value = false
  isUserMenuOpen.value = false
}

const handleLogout = async () => {
  authStore.logout()
  closeAll()
  router.push('/')
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
  transition: var(--transition);
}

.navbar-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.5rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  color: var(--accent-color);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: var(--transition);
  position: relative;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent-color);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-color);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

.user-menu {
  position: relative;
}

.user-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  background: var(--bg-color);
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: var(--transition);
}

.user-btn:hover {
  border-color: var(--accent-color);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-weight: 600;
  color: var(--text-primary);
}

.chevron {
  transition: transform 0.3s ease;
  color: var(--text-secondary);
}

.chevron.rotate {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  min-width: 200px;
  padding: 8px;
  border: 1px solid var(--border-color);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-sm);
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 500;
  transition: var(--transition);
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.dropdown-item:hover {
  background: var(--bg-color);
  color: var(--accent-color);
}

.dropdown-item.logout {
  color: var(--error-color);
}

.dropdown-item.logout:hover {
  background: #fff5f5;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
}

.mobile-menu-btn span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  transition: var(--transition);
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 24px;
    gap: 16px;
    border-bottom: 1px solid var(--border-color);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }

  .nav-open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .user-menu {
    width: 100%;
  }

  .user-btn {
    width: 100%;
    justify-content: center;
  }

  .dropdown-menu {
    position: static;
    box-shadow: none;
    border: none;
    padding: 8px 0 0 0;
    margin-top: 8px;
  }
}
</style>