<template>
  <v-app>
    <!-- Header FEIPOBOL -->
    <v-app-bar
      class="feipobol-header"
      height="80"
      elevation="0"
    >
      <div class="feipobol-logo" @click="goToHome" style="cursor: pointer;">
        <div class="logo-triangle">
          <svg width="60" height="60" viewBox="0 0 100 100">
            <polygon points="10,90 50,10 90,90" fill="#FF6B35"/>
            <polygon points="20,90 60,25 85,90" fill="#FF9500"/>
            <circle cx="35" cy="45" r="3" fill="white"/>
            <rect x="32" y="48" width="6" height="12" fill="#FFD700"/>
            <polygon points="55,60 65,50 75,60" fill="#FF4444"/>
          </svg>
        </div>
        
        <div>
          <div class="feipobol-title">FEIPOBOL</div>
          <div class="feipobol-subtitle">SISTEMA DE CONTROL DE ACCESO</div>
        </div>
      </div>

      <v-btn
        variant="outlined"
        color="white"
        @click="goToHome"
      >
        <v-icon left>mdi-arrow-left</v-icon>
        VOLVER
      </v-btn>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main class="main-content">
      <v-container class="fill-height">
        <v-row justify="center" align="center" class="fill-height">
          <v-col cols="12" sm="8" md="6" lg="4">
            
            <!-- Card de Login -->
            <v-card 
              class="feipobol-card fade-in-up"
              elevation="12"
            >
              <v-card-title class="text-center pa-6">
                <div class="w-100">
                  <v-icon 
                    size="64" 
                    color="feipobol-green"
                    class="mb-4"
                  >
                    mdi-account-circle
                  </v-icon>
                  <h2 class="text-h5 font-weight-bold" style="color: var(--feipobol-green)">
                    INICIAR SESIÓN
                  </h2>
                  <p class="text-body-2 mt-2" style="color: #666">
                    Acceso solo para personal autorizado
                  </p>
                </div>
              </v-card-title>

              <v-card-text class="px-6 pb-6">
                <v-form @submit.prevent="handleLogin" class="form-container">
                  
                  <!-- Campo Usuario/Email -->
                  <div class="form-field">
                    <v-text-field
                      v-model="credentials.login"
                      label="Usuario o Email"
                      prepend-inner-icon="mdi-account"
                      variant="outlined"
                      :error-messages="errors.login"
                      @input="clearError('login')"
                      required
                    />
                  </div>

                  <!-- Campo Contraseña -->
                  <div class="form-field">
                    <v-text-field
                      v-model="credentials.password"
                      :type="showPassword ? 'text' : 'password'"
                      label="Contraseña"
                      prepend-inner-icon="mdi-lock"
                      :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                      @click:append-inner="showPassword = !showPassword"
                      variant="outlined"
                      :error-messages="errors.password"
                      @input="clearError('password')"
                      required
                    />
                  </div>

                  <!-- Mensaje de error general -->
                  <v-alert
                    v-if="generalError"
                    type="error"
                    variant="tonal"
                    class="mb-4"
                    closable
                    @click:close="generalError = ''"
                  >
                    {{ generalError }}
                  </v-alert>

                  <!-- Botón de Login -->
                  <v-btn
                    type="submit"
                    class="btn-ingresar w-100"
                    size="large"
                    :loading="loading"
                    :disabled="!isFormValid"
                  >
                    <v-icon left>mdi-login</v-icon>
                    INGRESAR AL SISTEMA
                  </v-btn>

                </v-form>

                <!-- Información de usuarios de prueba -->
                <v-divider class="my-6"></v-divider>
                
                <div class="text-center">
                  <p class="text-caption mb-3" style="color: #666">
                    <v-icon size="16" class="mr-1">mdi-information</v-icon>
                    Usuarios de prueba disponibles:
                  </p>
                  
                  <v-row>
                    <v-col cols="4">
                      <v-card
                        variant="tonal"
                        color="error"
                        class="pa-2 cursor-pointer"
                        @click="fillCredentials('admin')"
                      >
                        <div class="text-caption font-weight-bold">ADMIN</div>
                        <div class="text-caption">admin123</div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card
                        variant="tonal"
                        color="warning"
                        class="pa-2 cursor-pointer"
                        @click="fillCredentials('vendedor')"
                      >
                        <div class="text-caption font-weight-bold">VENDEDOR</div>
                        <div class="text-caption">vendedor123</div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card
                        variant="tonal"
                        color="success"
                        class="pa-2 cursor-pointer"
                        @click="fillCredentials('control')"
                      >
                        <div class="text-caption font-weight-bold">CONTROL</div>
                        <div class="text-caption">control123</div>
                      </v-card>
                    </v-col>
                  </v-row>
                </div>

              </v-card-text>
            </v-card>

            <!-- Card de información -->
            <v-card 
              class="feipobol-card mt-4"
              style="background: linear-gradient(45deg, #6B9080, #8FA89B);"
              elevation="8"
            >
              <v-card-text class="text-center text-white">
                <v-icon size="32" class="mb-2">mdi-shield-check</v-icon>
                <div class="text-h6 font-weight-bold">Sistema Seguro</div>
                <div class="text-body-2 mt-1">
                  Autenticación JWT • Encriptación SSL • Control de Acceso por Roles
                </div>
              </v-card-text>
            </v-card>

          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Estado reactivo
const loading = ref(false)
const showPassword = ref(false)
const generalError = ref('')

const credentials = ref({
  login: '',
  password: ''
})

const errors = ref({
  login: '',
  password: ''
})

// Computed
const isFormValid = computed(() => {
  return credentials.value.login.length > 0 && 
         credentials.value.password.length > 0
})

// Métodos
const clearError = (field) => {
  errors.value[field] = ''
  generalError.value = ''
}

const validateForm = () => {
  let isValid = true
  
  if (!credentials.value.login) {
    errors.value.login = 'Usuario o email es requerido'
    isValid = false
  }
  
  if (!credentials.value.password) {
    errors.value.password = 'Contraseña es requerida'
    isValid = false
  }
  
  return isValid
}

const fillCredentials = (type) => {
  const users = {
    admin: { login: 'admin@sisqr6.com', password: 'admin123' },
    vendedor: { login: 'vendedor@sisqr6.com', password: 'vendedor123' },
    control: { login: 'control@sisqr6.com', password: 'control123' }
  }
  
  credentials.value = { ...users[type] }
  clearError('login')
  clearError('password')
}

const handleLogin = async () => {
  if (!validateForm()) return
  
  loading.value = true
  generalError.value = ''
  
  try {
    await authStore.login(credentials.value)
    
    // Redireccionar según el rol
    const user = authStore.user
    if (user?.role === 'control') {
      router.push('/scanner')
    } else if (user?.role === 'vendedor') {
      router.push('/venta')
    } else {
      router.push('/dashboard')
    }
    
  } catch (error) {
    console.error('Error en login:', error)
    
    if (error.response?.status === 401) {
      generalError.value = 'Credenciales incorrectas. Verifica tu usuario y contraseña.'
    } else if (error.response?.status === 403) {
      generalError.value = 'Acceso denegado. Tu cuenta no tiene permisos suficientes.'
    } else {
      generalError.value = 'Error de conexión. Verifica que el servidor esté funcionando.'
    }
  } finally {
    loading.value = false
  }
}

const goToHome = () => {
  router.push('/')
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.w-100 {
  width: 100%;
}

/* Hover effects para los cards de usuarios */
.v-card.cursor-pointer:hover {
  transform: scale(1.05);
  transition: transform 0.2s ease;
}
</style>