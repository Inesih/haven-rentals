<template>
  <div v-if="property" class="property-detail">
    <div class="gallery">
      <div class="main-image">
        <img :src="currentImage" :alt="property.title">
        <button 
          v-if="property.images.length > 1"
          class="gallery-nav prev"
          @click="prevImage"
          aria-label="Previous image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button 
          v-if="property.images.length > 1"
          class="gallery-nav next"
          @click="nextImage"
          aria-label="Next image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
      <div v-if="property.images.length > 1" class="thumbnails">
        <button 
          v-for="(img, index) in property.images" 
          :key="index"
          :class="{ 'active': currentImageIndex === index }"
          @click="currentImageIndex = index"
        >
          <img :src="img" :alt="`${property.title} - Image ${index + 1}`">
        </button>
      </div>
    </div>

    <div class="container">
      <div class="detail-grid">
        <div class="detail-main">
          <header class="detail-header">
            <div>
              <h1>{{ property.title }}</h1>
              <p class="location">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {{ property.location }}
              </p>
            </div>
            <div class="price">
              <span class="amount">${{ property.price.toLocaleString() }}</span>
              <span class="period">/month</span>
            </div>
          </header>

          <div class="features-bar">
            <div class="feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <div>
                <span class="value">{{ property.bedrooms }}</span>
                <span class="label">Bedrooms</span>
              </div>
            </div>
            <div class="feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <div>
                <span class="value">{{ property.bathrooms }}</span>
                <span class="label">Bathrooms</span>
              </div>
            </div>
            <div class="feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="9" y1="21" x2="9" y2="9"></line>
              </svg>
              <div>
                <span class="value">{{ property.area }}</span>
                <span class="label">m² Area</span>
              </div>
            </div>
          </div>

          <section class="description">
            <h2>Description</h2>
            <p>{{ property.description }}</p>
          </section>

          <section class="amenities">
            <h2>Amenities</h2>
            <div class="amenities-grid">
              <div v-for="amenity in property.amenities" :key="amenity" class="amenity-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                {{ amenity }}
              </div>
            </div>
          </section>
        </div>

        <aside class="detail-sidebar">
          <div class="contact-card">
            <h3>Interested in this property?</h3>
            <p>Contact the landlord or schedule a viewing</p>
            
            <div v-if="!authStore.isAuthenticated" class="auth-prompt">
              <p>Please sign in to contact the landlord</p>
              <router-link to="/auth/login" class="btn btn-primary btn-block">
                Sign In to Continue
              </router-link>
            </div>
            
            <div v-else-if="authStore.isTenant" class="contact-form">
              <textarea 
                v-model="message" 
                placeholder="Write your message to the landlord..."
                rows="4"
              ></textarea>
              <BaseButton 
                :loading="sending" 
                block 
                @click="sendInquiry"
              >
                Send Inquiry
              </BaseButton>
            </div>
            
            <div v-else class="owner-notice">
              <p>This is your property listing</p>
              <router-link to="/landlord/properties" class="btn btn-secondary btn-block">
                Manage in Dashboard
              </router-link>
            </div>
          </div>

          <div class="safety-tips">
            <h4>Safety Tips</h4>
            <ul>
              <li>Always visit the property in person</li>
              <li>Never transfer money before viewing</li>
              <li>Verify the landlord's identity</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </div>
  
  <div v-else class="not-found">
    <div class="container">
      <h1>Property Not Found</h1>
      <p>The property you're looking for doesn't exist or has been removed.</p>
      <router-link to="/properties" class="btn btn-primary">
        Browse Properties
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePropertyStore } from '../stores/properties'
import { useAuthStore } from '../stores/auth'
import { useBookingStore } from '../stores/bookings'
import BaseButton from '../components/Base/BaseButton.vue'

const route = useRoute()
const propertyStore = usePropertyStore()
const authStore = useAuthStore()
const bookingStore = useBookingStore()

const currentImageIndex = ref(0)
const message = ref('')
const sending = ref(false)

const property = computed(() => 
  propertyStore.getPropertyById(route.params.id)
)

const currentImage = computed(() => 
  property.value?.images[currentImageIndex.value] || ''
)

const nextImage = () => {
  if (property.value) {
    currentImageIndex.value = (currentImageIndex.value + 1) % property.value.images.length
  }
}

const prevImage = () => {
  if (property.value) {
    currentImageIndex.value = (currentImageIndex.value - 1 + property.value.images.length) % property.value.images.length
  }
}

const sendInquiry = async () => {
  if (!message.value.trim()) return
  
  sending.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  bookingStore.createBooking({
    propertyId: property.value.id,
    tenantId: authStore.currentUser.id,
    landlordId: property.value.landlordId,
    message: message.value
  })
  
  sending.value = false
  message.value = ''
  alert('Inquiry sent successfully!')
}
</script>

<style scoped>
.property-detail {
  padding-bottom: 64px;
}

.gallery {
  margin-bottom: 32px;
}

.main-image {
  position: relative;
  height: 500px;
  background: var(--bg-color);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.gallery-nav:hover {
  background: white;
  transform: translateY(-50%) scale(1.1);
}

.gallery-nav.prev { left: 24px; }
.gallery-nav.next { right: 24px; }

.gallery-nav svg {
  width: 24px;
  height: 24px;
  color: var(--text-primary);
}

.thumbnails {
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  background: white;
  overflow-x: auto;
}

.thumbnails button {
  width: 80px;
  height: 60px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
  transition: var(--transition);
  flex-shrink: 0;
}

.thumbnails button.active {
  border-color: var(--accent-color);
}

.thumbnails img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 48px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.detail-header h1 {
  font-size: 2rem;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.location {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
}

.location svg {
  width: 18px;
  height: 18px;
}

.price {
  text-align: right;
}

.price .amount {
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent-color);
  display: block;
}

.price .period {
  color: var(--text-secondary);
}

.features-bar {
  display: flex;
  gap: 32px;
  padding: 24px;
  background: white;
  border-radius: var(--radius-md);
  margin-bottom: 32px;
  box-shadow: var(--shadow-sm);
}

.feature {
  display: flex;
  align-items: center;
  gap: 12px;
}

.feature svg {
  width: 24px;
  height: 24px;
  color: var(--accent-color);
}

.feature .value {
  display: block;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.feature .label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.description,
.amenities {
  margin-bottom: 32px;
}

.description h2,
.amenities h2 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.description p {
  color: var(--text-secondary);
  line-height: 1.8;
  font-size: 1.05rem;
}

.amenities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.amenity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: white;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
}

.amenity-item svg {
  width: 20px;
  height: 20px;
  color: var(--success-color);
}

.detail-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.contact-card {
  background: white;
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  margin-bottom: 24px;
}

.contact-card h3 {
  font-size: 1.25rem;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.contact-card > p {
  color: var(--text-secondary);
  margin-bottom: 20px;
  font-size: 0.95rem;
}

.auth-prompt,
.contact-form,
.owner-notice {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auth-prompt p {
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.contact-form textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  resize: vertical;
  font-family: inherit;
  font-size: 15px;
  transition: var(--transition);
}

.contact-form textarea:focus {
  outline: none;
  border-color: var(--accent-color);
}

.safety-tips {
  background: #fffbeb;
  padding: 20px;
  border-radius: var(--radius-md);
  border: 1px solid #fcd34d;
}

.safety-tips h4 {
  color: #92400e;
  margin-bottom: 12px;
  font-size: 0.95rem;
}

.safety-tips ul {
  list-style: none;
  font-size: 0.875rem;
  color: #92400e;
}

.safety-tips li {
  padding: 4px 0;
  padding-left: 20px;
  position: relative;
}

.safety-tips li::before {
  content: '•';
  position: absolute;
  left: 8px;
}

.not-found {
  text-align: center;
  padding: 120px 24px;
}

.not-found h1 {
  font-size: 2rem;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.not-found p {
  color: var(--text-secondary);
  margin-bottom: 24px;
}

@media (max-width: 968px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .detail-sidebar {
    position: static;
  }

  .main-image {
    height: 300px;
  }

  .features-bar {
    flex-wrap: wrap;
    gap: 16px;
  }
}
</style>