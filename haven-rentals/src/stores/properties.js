import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePropertyStore = defineStore('properties', () => {
  // State
  const properties = ref([
    {
      id: 1,
      title: 'Modern Downtown Loft',
      description: 'Stunning loft apartment in the heart of downtown with floor-to-ceiling windows and premium finishes.',
      price: 2500,
      location: 'Downtown, Kigali',
      bedrooms: 2,
      bathrooms: 2,
      area: 120,
      type: 'apartment',
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
      ],
      amenities: ['WiFi', 'Parking', 'Gym', 'Pool', 'Security'],
      landlordId: 101,
      status: 'available',
      featured: true,
      createdAt: new Date('2024-01-15')
    },
    {
      id: 2,
      title: 'Cozy Garden Villa',
      description: 'Beautiful villa with private garden, perfect for families seeking tranquility and space.',
      price: 1800,
      location: 'Remera, Kigali',
      bedrooms: 3,
      bathrooms: 2,
      area: 200,
      type: 'villa',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
      ],
      amenities: ['Garden', 'Parking', 'Pet Friendly', 'Furnished'],
      landlordId: 102,
      status: 'available',
      featured: true,
      createdAt: new Date('2024-02-01')
    },
    {
      id: 3,
      title: 'Luxury Penthouse Suite',
      description: 'Exclusive penthouse with panoramic city views, private terrace, and smart home features.',
      price: 4500,
      location: 'Nyarutarama, Kigali',
      bedrooms: 3,
      bathrooms: 3,
      area: 280,
      type: 'penthouse',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'
      ],
      amenities: ['WiFi', 'Parking', 'Gym', 'Pool', 'Security', 'Smart Home', 'Terrace'],
      landlordId: 101,
      status: 'available',
      featured: false,
      createdAt: new Date('2024-02-10')
    },
    {
      id: 4,
      title: 'Minimalist Studio',
      description: 'Efficiently designed studio apartment perfect for young professionals.',
      price: 800,
      location: 'Kimihurura, Kigali',
      bedrooms: 1,
      bathrooms: 1,
      area: 45,
      type: 'studio',
      images: [
        'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800'
      ],
      amenities: ['WiFi', 'Furnished', 'Security'],
      landlordId: 103,
      status: 'available',
      featured: false,
      createdAt: new Date('2024-02-15')
    }
  ])
  
  const loading = ref(false)
  const filters = ref({
    location: '',
    minPrice: null,
    maxPrice: null,
    bedrooms: null,
    type: ''
  })

  // Getters
  const allProperties = computed(() => properties.value)
  
  const featuredProperties = computed(() => 
    properties.value.filter(p => p.featured && p.status === 'available')
  )
  
  const filteredProperties = computed(() => {
    return properties.value.filter(property => {
      if (filters.value.location && !property.location.toLowerCase().includes(filters.value.location.toLowerCase())) {
        return false
      }
      if (filters.value.minPrice && property.price < filters.value.minPrice) return false
      if (filters.value.maxPrice && property.price > filters.value.maxPrice) return false
      if (filters.value.bedrooms && property.bedrooms < filters.value.bedrooms) return false
      if (filters.value.type && property.type !== filters.value.type) return false
      return property.status === 'available'
    })
  })

  const getPropertyById = computed(() => (id) => {
    return properties.value.find(p => p.id === Number(id))
  })

  const getLandlordProperties = computed(() => (landlordId) => {
    return properties.value.filter(p => p.landlordId === landlordId)
  })

  // Actions
  const addProperty = (property) => {
    const newProperty = {
      ...property,
      id: Date.now(),
      createdAt: new Date(),
      status: 'available',
      images: property.images || ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800']
    }
    properties.value.unshift(newProperty)
    return newProperty
  }

  const updateProperty = (id, updates) => {
    const index = properties.value.findIndex(p => p.id === id)
    if (index !== -1) {
      properties.value[index] = { ...properties.value[index], ...updates }
      return properties.value[index]
    }
    return null
  }

  const deleteProperty = (id) => {
    const index = properties.value.findIndex(p => p.id === id)
    if (index !== -1) {
      properties.value.splice(index, 1)
      return true
    }
    return false
  }

  const setFilters = (newFilters) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  const clearFilters = () => {
    filters.value = {
      location: '',
      minPrice: null,
      maxPrice: null,
      bedrooms: null,
      type: ''
    }
  }

  return {
    properties,
    loading,
    filters,
    allProperties,
    featuredProperties,
    filteredProperties,
    getPropertyById,
    getLandlordProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    setFilters,
    clearFilters
  }
})