import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBookingStore = defineStore('bookings', () => {
  const bookings = ref([
    {
      id: 1,
      propertyId: 1,
      tenantId: 201,
      landlordId: 101,
      status: 'pending',
      message: 'Interested in viewing this property',
      createdAt: new Date('2024-03-01'),
      property: {
        title: 'Modern Downtown Loft',
        location: 'Downtown, Kigali'
      }
    }
  ])

  const createBooking = (bookingData) => {
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: 'pending',
      createdAt: new Date()
    }
    bookings.value.push(newBooking)
    return newBooking
  }

  const updateBookingStatus = (bookingId, status) => {
    const booking = bookings.value.find(b => b.id === bookingId)
    if (booking) {
      booking.status = status
      return true
    }
    return false
  }

  const getTenantBookings = computed(() => (tenantId) => {
    return bookings.value.filter(b => b.tenantId === tenantId)
      .sort((a, b) => b.createdAt - a.createdAt)
  })

  const getLandlordBookings = computed(() => (landlordId) => {
    return bookings.value.filter(b => b.landlordId === landlordId)
      .sort((a, b) => b.createdAt - a.createdAt)
  })

  return {
    bookings,
    createBooking,
    updateBookingStatus,
    getTenantBookings,
    getLandlordBookings
  }
})