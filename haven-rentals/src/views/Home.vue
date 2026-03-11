<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <h1 id="hero-title" class="hero-title">
          Find Your Perfect <span class="accent">Home</span>
        </h1>
        <p class="hero-subtitle">
          Discover thousands of apartments, houses, and villas for rent in Kigali. 
          Your dream home is just a click away.
        </p>
        
        <div class="search-box">
          <div class="search-inputs">
            <div class="input-group">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <input 
                v-model="searchLocation" 
                type="text" 
                placeholder="Where do you want to live?"
                aria-label="Search location"
              >
            </div>
            <div class="input-group">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <select v-model="searchType" aria-label="Property type">
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="studio">Studio</option>
                <option value="penthouse">Penthouse</option>
              </select>
            </div>
            <button class="btn btn-primary search-btn" @click="handleSearch">
              Search
            </button>
          </div>
        </div>
        
        <div class="stats">
          <div class="stat">
            <span class="stat-number">2,500+</span>
            <span class="stat-label">Properties</span>
          </div>
          <div class="stat">
            <span class="stat-number">1,200+</span>
            <span class="stat-label">Happy Tenants</span>
          </div>
          <div class="stat">
            <span class="stat-number">98%</span>
            <span class="stat-label">Satisfaction</span>
          </div>
        </div>
      </div>
      
      <div class="hero-image">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200" 
          alt="Modern luxury home exterior"
        >
      </div>
    </section>

    <!-- Featured Properties -->
    <section class="featured-section" aria-labelledby="featured-title">
      <div class="container">
        <div class="section-header">
          <h2 id="featured-title" class="section-title">Featured Properties</h2>
          <p class="section-subtitle">Handpicked homes for you</p>
        </div>
        
        <div v-if="loading" class="loading-grid" role="status" aria-label="Loading properties">
          <div v-for="i in 3" :key="i" class="skeleton-card"></div>
        </div>
        
        <div v-else class="properties-grid">
          <PropertyCard 
            v-for="property in featuredProperties" 
            :key="property.id"
            :property="property"
          />
        </div>
        
        <div class="text-center">
          <router-link to="/properties" class="btn btn-secondary view-all">
            View All Properties
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works" aria-labelledby="how-title">
      <div class="container">
        <h2 id="how-title" class="section-title text-center">How It Works</h2>
        <div class="steps">
          <div class="step">
            <div class="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </div>
            <h3>Search</h3>
            <p>Browse thousands of verified listings with detailed photos and descriptions.</p>
          </div>
          <div class="step">
            <div class="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3>Choose</h3>
            <p>Filter by location, price, and amenities to find your perfect match.</p>
          </div>
          <div class="step">
            <div class="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <h3>Move In</h3>
            <p>Connect with landlords and secure your new home with ease.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta-content">
          <h2 id="cta-title">Ready to List Your Property?</h2>
          <p>Join thousands of landlords finding perfect tenants through Haven.</p>
          <router-link to="/auth/register" class="btn btn-primary btn-large">
            Get Started as Landlord
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePropertyStore } from '../stores/properties'
import PropertyCard from '../components/Property/PropertyCard.vue'

const router = useRouter()
const propertyStore = usePropertyStore()
const searchLocation = ref('')
const searchType = ref('')
const loading = ref(true)

const featuredProperties = computed(() => propertyStore.featuredProperties)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 800)
})

const handleSearch = () => {
  const query = {}
  if (searchLocation.value) query.location = searchLocation.value
  if (searchType.value) query.type = searchType.value
  router.push({ path: '/properties', query })
}
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
  padding: 64px 0;
  min-height: calc(100vh - 80px);
}

.hero-content {
  max-width: 600px;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 24px;
  color: var(--text-primary);
}

.accent {
  color: var(--accent-color);
  position: relative;
}

.accent::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 8px;
  background: rgba(225, 112, 85, 0.2);
  z-index: -1;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  line-height: 1.6;
}

.search-box {
  background: white;
  padding: 24px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  margin-bottom: 40px;
}

.search-inputs {
  display: flex;
  gap: 16px;
  align-items: center;
}

.input-group {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--bg-color);
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  transition: var(--transition);
}

.input-group:focus-within {
  border-color: var(--accent-color);
  background: white;
}

.input-group input,
.input-group select {
  flex: 1;
  border: none;
  background: none;
  font-size: 15px;
  color: var(--text-primary);
  outline: none;
}

.input-group svg {
  color: var(--text-secondary);
  flex-shrink: 0;
}

.search-btn {
  padding: 16px 32px;
  white-space: nowrap;
}

.stats {
  display: flex;
  gap: 48px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent-color);
}

.stat-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.hero-image {
  position: relative;
  height: 600px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Featured Section */
.featured-section {
  padding: 80px 0;
  background: white;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.section-subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
}

.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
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

.text-center {
  text-align: center;
}

.view-all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* How It Works */
.how-it-works {
  padding: 80px 0;
  background: var(--bg-color);
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
  margin-top: 48px;
}

.step {
  text-align: center;
  padding: 32px;
}

.step-icon {
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: var(--shadow-md);
  color: var(--accent-color);
}

.step-icon svg {
  width: 32px;
  height: 32px;
}

.step h3 {
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.step p {
  color: var(--text-secondary);
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 100px 0;
  background: linear-gradient(135deg, var(--primary-color) 0%, #1a1e1f 100%);
  color: white;
  text-align: center;
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 32px;
}

.btn-large {
  padding: 16px 40px;
  font-size: 1.1rem;
}

@media (max-width: 968px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-title {
    font-size: 3rem;
  }

  .hero-image {
    display: none;
  }

  .search-inputs {
    flex-direction: column;
  }

  .search-btn {
    width: 100%;
  }

  .stats {
    justify-content: center;
  }

  .steps {
    grid-template-columns: 1fr;
  }

  .properties-grid {
    grid-template-columns: 1fr;
  }
}
</style>