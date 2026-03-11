<template>
  <article class="property-card" :class="{ 'featured': property.featured }">
    <div class="image-container">
      <img 
        :src="property.images[0]" 
        :alt="property.title"
        loading="lazy"
      >
      <button 
        class="favorite-btn"
        :class="{ 'active': isFavorite }"
        @click.stop="toggleFavorite"
        :aria-label="isFavorite ? 'Remove from favorites' : 'Add to favorites'"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
      <span v-if="property.featured" class="badge">Featured</span>
    </div>
    
    <div class="content">
      <div class="header">
        <h3 class="title">{{ property.title }}</h3>
        <p class="price">${{ property.price.toLocaleString() }}<span>/month</span></p>
      </div>
      
      <p class="location">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        {{ property.location }}
      </p>
      
      <div class="features">
        <span class="feature">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          {{ property.bedrooms }} Beds
        </span>
        <span class="feature">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          {{ property.bathrooms }} Baths
        </span>
        <span class="feature">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="3" y1="9" x2="21" y2="9"></line>
            <line x1="9" y1="21" x2="9" y2="9"></line>
          </svg>
          {{ property.area }} m²
        </span>
      </div>
      
      <div class="amenities">
        <span v-for="amenity in displayedAmenities" :key="amenity" class="amenity-tag">
          {{ amenity }}
        </span>
        <span v-if="remainingAmenities > 0" class="amenity-more">+{{ remainingAmenities }}</span>
      </div>
    </div>
    
    <router-link 
      :to="`/property/${property.id}`" 
      class="card-link"
      :aria-label="`View details of ${property.title}`"
    >
      <span class="sr-only">View Details</span>
    </router-link>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  property: {
    type: Object,
    required: true
  }
})

const isFavorite = ref(false)

const displayedAmenities = computed(() => props.property.amenities.slice(0, 3))
const remainingAmenities = computed(() => Math.max(0, props.property.amenities.length - 3))

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}
</script>

<style scoped>
.property-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  position: relative;
  border: 1px solid var(--border-color);
}

.property-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.property-card.featured {
  border: 2px solid var(--accent-color);
}

.image-container {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.property-card:hover .image-container img {
  transform: scale(1.05);
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
  z-index: 2;
  box-shadow: var(--shadow-sm);
}

.favorite-btn svg {
  width: 20px;
  height: 20px;
  color: var(--text-secondary);
  transition: var(--transition);
}

.favorite-btn:hover svg,
.favorite-btn.active svg {
  color: var(--error-color);
  fill: var(--error-color);
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--accent-color);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.content {
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  flex: 1;
  margin-right: 12px;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--accent-color);
  white-space: nowrap;
}

.price span {
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--text-secondary);
}

.location {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.features {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.feature {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.amenity-tag {
  background: var(--bg-color);
  color: var(--text-secondary);
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.amenity-more {
  background: var(--accent-color);
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
}

.card-link {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.card-link:focus {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}
</style>