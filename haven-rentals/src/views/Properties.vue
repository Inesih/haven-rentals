<template>
  <div class="properties-page">
    <div class="container">
      <header class="page-header">
        <h1>Find Your Perfect Home</h1>
        <p>Browse our curated selection of premium properties</p>
      </header>

      <div class="filters-bar">
        <div class="search-input">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input 
            v-model="filters.location" 
            type="text" 
            placeholder="Search by location..."
            @input="applyFilters"
          >
        </div>
        
        <div class="filter-group">
          <select v-model="filters.type" @change="applyFilters">
            <option value="">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="studio">Studio</option>
            <option value="penthouse">Penthouse</option>
          </select>
          
          <select v-model="filters.bedrooms" @change="applyFilters">
            <option value="">Any Beds</option>
            <option value="1">1+ Beds</option>
            <option value="2">2+ Beds</option>
            <option value="3">3+ Beds</option>
          </select>
          
          <select v-model="priceRange" @change="applyFilters">
            <option value="">Any Price</option>
            <option value="0-1000">Under $1,000</option>
            <option value="1000-2000">$1,000 - $2,000</option>
            <option value="2000-3000">$2,000 - $3,000</option>
            <option value="3000+">$3,000+</option>
          </select>
        </div>
        
        <button v-if="hasActiveFilters" class="clear-btn" @click="clearFilters">
          Clear Filters
        </button>
      </div>

      <div class="results-info">
        <p>Showing {{ filteredProperties.length }} properties</p>
      </div>

      <div v-if="loading" class="loading-grid">
        <div v-for="i in 6" :key="i" class="skeleton-card"></div>
      </div>
      
      <div v-else-if="filteredProperties.length === 0" class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <h3>No properties found</h3>
        <p>Try adjusting your filters to see more results</p>
        <button class="btn btn-secondary" @click="clearFilters">Clear Filters</button>
      </div>
      
      <div v-else class="properties-grid">
        <PropertyCard 
          v-for="property in filteredProperties" 
          :key="property.id"
          :property="property"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePropertyStore } from '../stores/properties'
import PropertyCard from '../components/Property/PropertyCard.vue'

const route = useRoute()
const propertyStore = usePropertyStore()
const loading = ref(true)
const priceRange = ref('')

const filters = ref({
  location: '',
  type: '',
  bedrooms: null,
  minPrice: null,
  maxPrice: null
})

const filteredProperties = computed(() => propertyStore.filteredProperties)

const hasActiveFilters = computed(() => {
  return filters.value.location || filters.value.type || filters.value.bedrooms || priceRange.value
})

onMounted(() => {
  // Apply URL query params if present
  if (route.query.location) filters.value.location = route.query.location
  if (route.query.type) filters.value.type = route.query.type
  
  applyFilters()
  
  setTimeout(() => {
    loading.value = false
  }, 600)
})

const applyFilters = () => {
  // Parse price range
  if (priceRange.value) {
    const [min, max] = priceRange.value.split('-').map(v => v.replace('+', ''))
    filters.value.minPrice = min ? Number(min) : null
    filters.value.maxPrice = max ? Number(max) : null
  } else {
    filters.value.minPrice = null
    filters.value.maxPrice = null
  }
  
  propertyStore.setFilters(filters.value)
}

const clearFilters = () => {
  filters.value = {
    location: '',
    type: '',
    bedrooms: null,
    minPrice: null,
    maxPrice: null
  }
  priceRange.value = ''
  propertyStore.clearFilters()
}
</script>

<style scoped>
.properties-page {
  padding: 48px 0;
}

.page-header {
  text-align: center;
  margin-bottom: 48px;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.page-header p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.filters-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  flex: 1;
  min-width: 250px;
  position: relative;
}

.search-input svg {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-secondary);
  width: 20px;
  height: 20px;
}

.search-input input {
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 15px;
  transition: var(--transition);
}

.search-input input:focus {
  outline: none;
  border-color: var(--accent-color);
}

.filter-group {
  display: flex;
  gap: 12px;
}

.filter-group select {
  padding: 12px 36px 12px 16px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: white;
  font-size: 15px;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23636e72' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.clear-btn {
  padding: 12px 20px;
  background: none;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  font-weight: 500;
  transition: var(--transition);
}

.clear-btn:hover {
  border-color: var(--error-color);
  color: var(--error-color);
}

.results-info {
  margin-bottom: 24px;
  color: var(--text-secondary);
}

.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
}

.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
}

.skeleton-card {
  height: 400px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: var(--radius-lg);
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.empty-state {
  text-align: center;
  padding: 80px 24px;
  color: var(--text-secondary);
}

.empty-state svg {
  width: 64px;
  height: 64px;
  margin-bottom: 24px;
  opacity: 0.5;
}

.empty-state h3 {
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-state p {
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .filters-bar {
    flex-direction: column;
  }

  .search-input,
  .filter-group {
    width: 100%;
  }

  .filter-group {
    flex-wrap: wrap;
  }

  .filter-group select {
    flex: 1;
  }

  .properties-grid {
    grid-template-columns: 1fr;
  }
}
</style>