<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-form-container">
        <div class="auth-header">
          <router-link to="/" class="logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span>Haven</span>
          </router-link>
          <h1>Create Account</h1>
          <p>Join our community today</p>
        </div>

        <form @submit.prevent="handleRegister" class="auth-form" novalidate>
          <div class="role-selector">
            <label class="role-option" :class="{ 'active': form.role === 'tenant' }">
              <input type="radio" v-model="form.role" value="tenant" class="sr-only">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>I want to rent</span>
            </label>
            <label class="role-option" :class="{ 'active': form.role === 'landlord' }">
              <input type="radio" v-model="form.role" value="landlord" class="sr-only">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span>I want to list</span>
            </label>
          </div>

          <BaseInput
            v-model="form.name"
            label="Full Name"
            placeholder="John Doe"
            required
            :error="errors.name"
            @blur="validateField('name')"
          />

          <BaseInput
            v-model="form.email"
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            required
            :error="errors.email"
            @blur="validateField('email')"
          />

          <BaseInput
            v-model="form.password"
            label="Password"
            type="password"
            placeholder="••••••••"
            required
            :error="errors.password"
            @blur="validateField('password')"
          />

          <BaseInput
            v-model="form.confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            required
            :error="errors.confirmPassword"
            @blur="validateField('confirmPassword')"
          />

          <label class="checkbox">
            <input type="checkbox" v-model="form.agreeTerms" required>
            <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
          </label>

          <BaseButton 
            type="submit" 
            :loading="authStore.loading"
            block
          >
            Create Account
          </BaseButton>

          <div v-if="authStore.error" class="alert alert-error" role="alert">
            {{ authStore.error }}
          </div>
        </form>

        <div class="auth-footer">
          <p>Already have an account? <router-link to="/auth/login">Sign in</router-link></p>
        </div>
      </div>
      
      <div class="auth-visual">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800" 
          alt="Beautiful home"
        >
        <div class="overlay">
          <h2>Start Your Journey</h2>
          <p>Whether you're looking for a home or listing your property, we're here to help.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import BaseInput from '../../components/Base/BaseInput.vue'
import BaseButton from '../../components/Base/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'tenant',
  agreeTerms: false
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const validateField = (field) => {
  errors[field] = ''
  
  switch(field) {
    case 'name':
      if (form.name.length < 2) errors.name = 'Name must be at least 2 characters'
      break
    case 'email':
      if (!form.email.includes('@')) errors.email = 'Please enter a valid email'
      break
    case 'password':
      if (form.password.length < 6) errors.password = 'Password must be at least 6 characters'
      break
    case 'confirmPassword':
      if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match'
      break
  }
}

const validateForm = () => {
  Object.keys(errors).forEach(validateField)
  return !Object.values(errors).some(e => e) && form.agreeTerms
}

const handleRegister = async () => {
  if (!validateForm()) return
  
  const result = await authStore.register({
    name: form.name,
    email: form.email,
    password: form.password,
    role: form.role
  })
  
  if (result.success) {
    const redirectPath = form.role === 'landlord' ? '/landlord/dashboard' : '/tenant/dashboard'
    router.push(redirectPath)
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-color);
  padding: 24px;
}

.auth-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1000px;
  width: 100%;
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.auth-form-container {
  padding: 48px;
  display: flex;
  flex-direction: column;
}

.auth-header {
  margin-bottom: 32px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.5rem;
  margin-bottom: 24px;
}

.logo svg {
  width: 28px;
  height: 28px;
  color: var(--accent-color);
}

.auth-header h1 {
  font-size: 2rem;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.auth-header p {
  color: var(--text-secondary);
}

.role-selector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
}

.role-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition);
  text-align: center;
}

.role-option:hover {
  border-color: var(--accent-color);
}

.role-option.active {
  border-color: var(--accent-color);
  background: rgba(225, 112, 85, 0.05);
}

.role-option svg {
  width: 32px;
  height: 32px;
  color: var(--text-secondary);
}

.role-option.active svg {
  color: var(--accent-color);
}

.role-option span {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-secondary);
  margin-top: 8px;
}

.checkbox input {
  margin-top: 2px;
}

.checkbox a {
  color: var(--accent-color);
  text-decoration: none;
}

.alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 14px;
}

.alert-error {
  background: #fff5f5;
  color: var(--error-color);
  border: 1px solid #feb2b2;
}

.auth-footer {
  margin-top: 32px;
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
}

.auth-footer a {
  color: var(--accent-color);
  text-decoration: none;
  font-weight: 600;
}

.auth-visual {
  position: relative;
  height: 100%;
  min-height: 700px;
}

.auth-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 48px;
  color: white;
}

.overlay h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.overlay p {
  font-size: 1.1rem;
  opacity: 0.9;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .auth-container {
    grid-template-columns: 1fr;
  }

  .auth-visual {
    display: none;
  }

  .auth-form-container {
    padding: 32px 24px;
  }

  .role-selector {
    grid-template-columns: 1fr;
  }
}
</style>