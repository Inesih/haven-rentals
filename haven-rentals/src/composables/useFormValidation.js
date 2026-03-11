import { ref, computed } from 'vue'

export function useFormValidation(initialValues = {}, validationRules = {}) {
  const values = ref({ ...initialValues })
  const errors = ref({})
  const touched = ref({})

  const isValid = computed(() => {
    return Object.keys(validationRules).every(field => {
      const rule = validationRules[field]
      const value = values.value[field]
      return !rule(value)
    })
  })

  const validateField = (field) => {
    const rule = validationRules[field]
    if (rule) {
      const error = rule(values.value[field])
      errors.value[field] = error || ''
    }
  }

  const validateAll = () => {
    Object.keys(validationRules).forEach(field => {
      touched.value[field] = true
      validateField(field)
    })
    return isValid.value
  }

  const handleBlur = (field) => {
    touched.value[field] = true
    validateField(field)
  }

  const updateValue = (field, value) => {
    values.value[field] = value
    if (touched.value[field]) {
      validateField(field)
    }
  }

  return {
    values,
    errors,
    touched,
    isValid,
    validateField,
    validateAll,
    handleBlur,
    updateValue
  }
}