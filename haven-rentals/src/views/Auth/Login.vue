<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-visual">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800" 
          alt="Modern interior"
        >
        <div class="overlay">
          <h2>Welcome Back</h2>
          <p>Sign in to access your personalized dashboard and manage your properties or applications.</p>
        </div>
      </div>
      
      <div class="auth-form-container">
        <div class="auth-header">
          <router-link to="/" class="logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span>Haven</span>
          </router-link>
          <h1>Sign In</h1>
          <p>Enter your credentials to continue</p>
        </div>

        <form @submit.prevent="handleLogin" class="auth-form" novalidate>
          <BaseInput
            v-model="form.email"
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            required
            :error="errors.email"
            @blur="validateField('email')"
          />
          
          <div class="form-group">
            <label class="form-label">Password</label>
            <div class="password-input">
              <input 
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                required
                class="form-input"
                :class="{ 'input-error': errors.password }"
                @blur="validateField('password')"
              >
              <button 
                type="button"
                class="toggle-password"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              </button>
            </div>
            <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
          </div>

          <div class="form-options">
            <label class="checkbox">
              <input type="checkbox" v-model="form.remember">
              <span>Remember me</span>
            </label>
            <a href="#" class="forgot-link">Forgot password?</a>
          </div>

          <BaseButton 
            type="submit" 
            :loading="authStore.loading"
            block
          >
            Sign In
          </BaseButton>

          <div v-if="authStore.error" class="alert alert-error" role="alert">
            {{ authStore.error }}
          </div>
        </form>

        <div class="auth-footer">
          <p>Don't have an account? <router-link to="/auth/register">Sign up</router-link></p>
          <div class="demo-accounts">
            <p>Demo accounts:</p>
            <button @click="fillDemo('tenant')" class="demo-btn">Tenant</button>
            <button @click="fillDemo('landlord')" class="demo-btn">Landlord</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import BaseInput from '../../components/Base/BaseInput.vue'
import BaseButton from '../../components/Base/BaseButton.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const showPassword = ref(false)

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const errors = reactive({
  email: '',
  password: ''
})

const validateField = (field) => {
  errors[field] = ''
  if (field === 'email' && !form.email.includes('@')) {
    errors.email = 'Please enter a valid email'
  }
  if (field === 'password' && form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }
}

const validateForm = () => {
  validateField('email')
  validateField('password')
  return !errors.email && !errors.password && form.email && form.password
}

const handleLogin = async () => {
  if (!validateForm()) return
  
  const result = await authStore.login({
    email: form.email,
    password: form.password
  })
  
  if (result.success) {
    const redirectPath = result.role === 'landlord' ? '/landlord/dashboard' : '/tenant/dashboard'
    router.push(redirectPath)
  }
}

const fillDemo = (type) => {
  form.email = type === 'landlord' ? 'landlord@demo.com' : 'tenant@demo.com'
  form.password = 'password123'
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

.auth-visual {
  position: relative;
  height: 100%;
  min-height: 600px;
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

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.password-input {
  position: relative;
}

.password-input input {
  width: 100%;
  padding-right: 48px;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
}

.toggle-password:hover {
  color: var(--text-primary);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: var(--text-secondary);
}

.checkbox input {
  width: 18px;
  height: 18px;
  accent-color: var(--accent-color);
}

.forgot-link {
  color: var(--accent-color);
  text-decoration: none;
  font-weight: 500;
}

.forgot-link:hover {
  text-decoration: underline;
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

.demo-accounts {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed var(--border-color);
}

.demo-accounts p {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.demo-btn {
  background: var(--bg-color);
  border: 1px solid var(--border-color);
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  margin: 0 4px;
  cursor: pointer;
  font-size: 12px;
  transition: var(--transition);
}

.demo-btn:hover {
  border-color: var(--accent-color);
  color: var(--accent-color);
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
}
</style>