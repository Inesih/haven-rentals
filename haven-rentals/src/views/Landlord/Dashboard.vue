<template>
  <div class="dashboard">
    <aside class="sidebar" role="navigation" aria-label="Dashboard navigation">
      <div class="sidebar-header">
        <h2>Landlord Portal</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/landlord/dashboard" class="nav-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          Dashboard
        </router-link>
        <router-link to="/landlord/properties" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          My Properties
        </router-link>
        <router-link to="/landlord/bookings" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Bookings
        </router-link>
      </nav>
    </aside>

    <main class="main-content">
      <header class="dashboard-header">
        <h1>Welcome back, {{ authStore.currentUser?.name }}</h1>
        <button class="btn btn-primary" @click="showAddModal = true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Property
        </button>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ myProperties.length }}</span>
            <span class="stat-label">Total Properties</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ availableCount }}</span>
            <span class="stat-label">Available</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ pendingBookings }}</span>
            <span class="stat-label">Pending Bookings</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">${{ totalRevenue.toLocaleString() }}</span>
            <span class="stat-label">Monthly Revenue</span>
          </div>
        </div>
      </div>

      <section class="recent-section">
        <h2>Recent Properties</h2>
        <div v-if="myProperties.length === 0" class="empty-state">
          <p>No properties yet. Add your first property to get started!</p>
        </div>
        <div v-else class="properties-table">
          <table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="property in myProperties.slice(0, 5)" :key="property.id">
                <td>
                  <div class="property-cell">
                    <img :src="property.images[0]" :alt="property.title">
                    <span>{{ property.title }}</span>
                  </div>
                </td>
                <td>{{ property.location }}</td>
                <td>${{ property.price.toLocaleString() }}/mo</td>
                <td>
                  <span class="status-badge" :class="property.status">
                    {{ property.status }}
                  </span>
                </td>
                <td>
                  <button class="action-btn" @click="editProperty(property)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button class="action-btn delete" @click="deleteProperty(property.id)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <!-- Add Property Modal -->
    <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
      <div class="modal">
        <header class="modal-header">
          <h2>Add New Property</h2>
          <button class="close-btn" @click="showAddModal = false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </header>
        <form @submit.prevent="handleAddProperty" class="modal-form">
          <BaseInput v-model="newProperty.title" label="Property Title" required />
          <BaseInput v-model="newProperty.location" label="Location" required />
          <div class="form-row">
            <BaseInput v-model.number="newProperty.price" label="Monthly Rent ($)" type="number" required />
            <BaseInput v-model.number="newProperty.bedrooms" label="Bedrooms" type="number" required />
          </div>
          <div class="form-row">
            <BaseInput v-model.number="newProperty.bathrooms" label="Bathrooms" type="number" required />
            <BaseInput v-model.number="newProperty.area" label="Area (m²)" type="number" required />
          </div>
          <div class="form-group">
            <label class="form-label">Property Type</label>
            <select v-model="newProperty.type" class="form-input" required>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
              <option value="penthouse">Penthouse</option>
            </select>
          </div>
          <BaseInput v-model="newProperty.description" label="Description" />
          
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" @click="showAddModal = false">Cancel</button>
            <BaseButton type="submit" :loading="adding">Add Property</BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { usePropertyStore } from '../../stores/properties'
import { useBookingStore } from '../../stores/bookings'
import BaseInput from '../../components/Base/BaseInput.vue'
import BaseButton from '../../components/Base/BaseButton.vue'

const authStore = useAuthStore()
const propertyStore = usePropertyStore()
const bookingStore = useBookingStore()

const showAddModal = ref(false)
const adding = ref(false)

const myProperties = computed(() => 
  propertyStore.getLandlordProperties(authStore.currentUser?.id)
)

const availableCount = computed(() => 
  myProperties.value.filter(p => p.status === 'available').length
)

const pendingBookings = computed(() => 
  bookingStore.getLandlordBookings(authStore.currentUser?.id).filter(b => b.status === 'pending').length
)

const totalRevenue = computed(() => 
  myProperties.value.reduce((sum, p) => sum + (p.status === 'rented' ? p.price : 0), 0)
)

const newProperty = ref({
  title: '',
  location: '',
  price: '',
  bedrooms: '',
  bathrooms: '',
  area: '',
  type: 'apartment',
  description: ''
})

const handleAddProperty = async () => {
  adding.value = true
  await new Promise(resolve => setTimeout(resolve, 800))
  
  propertyStore.addProperty({
    ...newProperty.value,
    landlordId: authStore.currentUser.id,
    amenities: ['WiFi', 'Parking']
  })
  
  adding.value = false
  showAddModal.value = false
  newProperty.value = {
    title: '',
    location: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    type: 'apartment',
    description: ''
  }
}

const editProperty = (property) => {
  // Implementation for editing
  alert('Edit functionality would open an edit modal')
}

const deleteProperty = (id) => {
  if (confirm('Are you sure you want to delete this property?')) {
    propertyStore.deleteProperty(id)
  }
}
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  padding: 24px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon.blue { background: #e3f2fd; color: #1976d2; }
.stat-icon.green { background: #e8f5e9; color: #388e3c; }
.stat-icon.orange { background: #fff3e0; color: #f57c00; }
.stat-icon.purple { background: #f3e5f5; color: #7b1fa2; }

.stat-icon svg {
  width: 24px;
  height: 24px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.recent-section {
  background: white;
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.recent-section h2 {
  margin-bottom: 20px;
  color: var(--text-primary);
}

.properties-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  text-align: left;
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
}

th {
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.property-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.property-cell img {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.available {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-badge.rented {
  background: #e3f2fd;
  color: #1565c0;
}

.status-badge.pending {
  background: #fff3e0;
  color: #ef6c00;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: var(--text-secondary);
  transition: var(--transition);
}

.action-btn:hover {
  color: var(--accent-color);
}

.action-btn.delete:hover {
  color: var(--error-color);
}

.empty-state {
  text-align: center;
  padding: 48px;
  color: var(--text-secondary);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.modal {
  background: white;
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid var(--border-color);
}

.modal-header h2 {
  font-size: 1.25rem;
  color: var(--text-primary);
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
}

.close-btn:hover {
  color: var(--text-primary);
}

.modal-form {
  padding: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 1024px) {
  .dashboard {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>