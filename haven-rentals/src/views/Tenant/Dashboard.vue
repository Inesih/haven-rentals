<template>
  <div class="dashboard">
    <aside class="sidebar" role="navigation" aria-label="Dashboard navigation">
      <div class="sidebar-header">
        <h2>Tenant Portal</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/tenant/dashboard" class="nav-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          Dashboard
        </router-link>
        <router-link to="/tenant/favorites" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          Favorites
        </router-link>
        <router-link to="/tenant/applications" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          Applications
        </router-link>
      </nav>
    </aside>

    <main class="main-content">
      <header class="dashboard-header">
        <h1>Welcome back, {{ authStore.currentUser?.name }}</h1>
        <router-link to="/properties" class="btn btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          Browse Properties
        </router-link>
      </header>

      <div class="dashboard-grid">
        <section class="dashboard-section">
          <h2>My Applications</h2>
          <div v-if="myBookings.length === 0" class="empty-state">
            <p>No applications yet. Start browsing to find your dream home!</p>
            <router-link to="/properties" class="btn btn-secondary">Browse Now</router-link>
          </div>
          <div v-else class="bookings-list">
            <div v-for="booking in myBookings.slice(0, 3)" :key="booking.id" class="booking-card">
              <div class="booking-info">
                <h3>{{ booking.property.title }}</h3>
                <p>{{ booking.property.location }}</p>
                <span class="status" :class="booking.status">{{ booking.status }}</span>
              </div>
              <button class="btn btn-secondary btn-sm">View Details</button>
            </div>
          </div>
        </section>

        <section class="dashboard-section">
          <h2>Recommended For You</h2>
          <div class="recommended-grid">
            <PropertyCard 
              v-for="property in recommendedProperties" 
              :key="property.id"
              :property="property"
            />
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { usePropertyStore } from '../../stores/properties'
import { useBookingStore } from '../../stores/bookings'
import PropertyCard from '../../components/Property/PropertyCard.vue'

const authStore = useAuthStore()
const propertyStore = usePropertyStore()
const bookingStore = useBookingStore()

const myBookings = computed(() => 
  bookingStore.getTenantBookings(authStore.currentUser?.id)
)

const recommendedProperties = computed(() => 
  propertyStore.featuredProperties.slice(0, 2)
)
</script>

<style scoped>
.dashboard {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: calc(100vh - 80px);
}

.sidebar {
  background: white;
  border-right: 1px solid var(--border-color);
  padding: 24px;
}

.sidebar-header {
  margin-bottom: 32px;
}

.sidebar-header h2 {
  font-size: 1.25rem;
  color: var(--text-primary);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  text-decoration: none;
  margin-bottom: 8px;
  transition: var(--transition);
}

.nav-item:hover,
.nav-item.active {
  background: var(--bg-color);
  color: var(--accent-color);
}

.nav-item svg {
  width: 20px;
  height: 20px;
}

.main-content {
  padding: 32px;
  background: var(--bg-color);
  overflow-y: auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.dashboard-header h1 {
  font-size: 1.75rem;
  color: var(--text-primary);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.dashboard-section {
  background: white;
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.dashboard-section h2 {
  margin-bottom: 20px;
  color: var(--text-primary);
  font-size: 1.25rem;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-secondary);
}

.empty-state p {
  margin-bottom: 16px;
}

.bookings-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.booking-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.booking-card:hover {
  border-color: var(--accent-color);
}

.booking-info h3 {
  font-size: 1rem;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.booking-info p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.status {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status.pending {
  background: #fff3e0;
  color: #ef6c00;
}

.status.approved {
  background: #e8f5e9;
  color: #2e7d32;
}

.status.rejected {
  background: #ffebee;
  color: #c62828;
}

.recommended-grid {
  display: grid;
  gap: 16px;
}

@media (max-width: 1024px) {
  .dashboard {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>