// Servicio de staff/personal
export const staffService = {
  async createStaff(data) {
    try {
      const response = await apiClient.post('/api/staff', data)
      return response.data
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Error al registrar staff' }
    }
  },
  async getAllStaff() {
    try {
      const response = await apiClient.get('/api/staff')
      return response.data
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Error al listar staff' }
    }
  }
}
import axios from 'axios'

// Configuración base de axios
// Usar rutas relativas ya que Vite proxy se encargará del routing
const API_BASE_URL = '' 

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Evitar problemas de CORS
  validateStatus: (status) => status < 500, // Considerar 4xx como respuesta válida
})

// Interceptor para añadir token a las peticiones
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para manejar respuestas
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Redireccionar al login si es necesario
    }
    return Promise.reject(error)
  }
)

// Servicio de usuarios
export const userService = {
  async getAllUsers() {
    try {
      const token = localStorage.getItem('token')
      console.log('🔑 Token en getAllUsers:', token ? 'Existe' : 'No existe')
      
      const response = await apiClient.get('/api/users')
      console.log('📦 Respuesta getAllUsers:', response.data)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('❌ Error obteniendo usuarios:', error)
      console.error('📊 Detalles del error:', {
        status: error.response?.status,
        message: error.response?.data?.message,
        url: error.config?.url
      })
      return { success: false, error: error.response?.data?.message || 'Error al obtener usuarios' }
    }
  },

  async createUser(userData) {
    try {
      const token = localStorage.getItem('token')
      console.log('🔑 Token en createUser:', token ? 'Existe' : 'No existe')
      console.log('👤 Datos de usuario a crear:', userData)
      
      const response = await apiClient.post('/api/users', userData)
      console.log('✅ Usuario creado:', response.data)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('❌ Error creando usuario:', error)
      console.error('📊 Detalles del error:', {
        status: error.response?.status,
        message: error.response?.data?.message,
        url: error.config?.url
      })
      return { success: false, error: error.response?.data?.message || 'Error al crear usuario' }
    }
  },

  async updateUser(id, userData) {
    try {
      const response = await apiClient.put(`/api/users/${id}`, userData)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Error actualizando usuario:', error)
      return { success: false, error: error.response?.data?.message || 'Error al actualizar usuario' }
    }
  },

  async deleteUser(id) {
    try {
      await apiClient.delete(`/api/users/${id}`)
      return { success: true }
    } catch (error) {
      console.error('Error eliminando usuario:', error)
      return { success: false, error: error.response?.data?.message || 'Error al eliminar usuario' }
    }
  }
}

// Servicio de tickets/ventas
export const ticketService = {
  async getStats() {
    try {
      const response = await apiClient.get('/api/tickets/stats')
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Error obteniendo estadísticas:', error)
      return { success: false, error: 'Error al obtener estadísticas' }
    }
  },

  async getAllTickets() {
    try {
      const response = await apiClient.get('/api/tickets')
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Error obteniendo tickets:', error)
      return { success: false, error: 'Error al obtener tickets' }
    }
  },

  async createTicket(ticketData) {
    try {
      const response = await apiClient.post('/api/tickets', ticketData)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Error creando ticket:', error)
      return { success: false, error: error.response?.data?.message || 'Error al crear ticket' }
    }
  },

  async validateTicket(qrCode) {
    try {
      const response = await apiClient.post('/api/tickets/validate', { qrCode })
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Error validando ticket:', error)
      return { success: false, error: error.response?.data?.message || 'Error al validar ticket' }
    }
  },

  async sellTicket(saleData) {
    try {
      console.log('🎫 Vendiendo ticket:', saleData)
      const token = localStorage.getItem('token')
      console.log('🔑 Token actual:', token ? token.substring(0, 50) + '...' : 'No hay token')
      
      const response = await apiClient.post('/api/tickets/sell', saleData)
      console.log('✅ Ticket vendido - Status:', response.status)
      console.log('✅ Ticket vendido - Headers:', response.headers)
      console.log('✅ Ticket vendido - Data:', response.data)
      console.log('✅ Ticket vendido - Data type:', typeof response.data)
      console.log('✅ Ticket vendido - Data keys:', response.data ? Object.keys(response.data) : 'No keys')
      
      return { success: true, data: response.data }
    } catch (error) {
      console.error('❌ Error vendiendo ticket - Status:', error.response?.status)
      console.error('❌ Error vendiendo ticket - Data:', error.response?.data)
      console.error('❌ Error vendiendo ticket - Message:', error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al vender ticket'
      }
    }
  }
}

// Servicio de autenticación
export const authService = {
  async login(email, password) {
    try {
      console.log('Intentando login con:', { email, password })
      console.log('Usando proxy de Vite para /api/auth/login')
      
      // Probar primero con fetch directo usando el proxy de Vite
      try {
        const testResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ login: email, password })
        })
        
        console.log('Test fetch - Status:', testResponse.status)
        console.log('Test fetch - Content-Type:', testResponse.headers.get('content-type'))
        
        const testData = await testResponse.text()
        console.log('Test fetch - Response raw:', testData.substring(0, 200) + '...')
        
        // Si la respuesta es HTML, hay un problema
        if (testData.includes('<html>')) {
          console.error('❌ Respuesta es HTML, backend no está respondiendo correctamente')
          throw new Error('Backend no está respondiendo JSON en /api/auth/login')
        }
        
        // Si llegamos aquí, la respuesta es válida
        console.log('✅ Fetch directo exitoso, continuando con axios...')
        
      } catch (fetchError) {
        console.error('❌ Error en test fetch:', fetchError)
        throw fetchError
      }
      
      const response = await apiClient.post('/api/auth/login', {
        login: email,  // Backend espera 'login' no 'email'
        password
      })
      
      console.log('Status de respuesta:', response.status)
      console.log('Headers de respuesta:', response.headers)
      console.log('Respuesta del backend:', response.data)
      
      // Verificar si la respuesta tiene la estructura esperada
      if (response.data && response.data.token) {
        const { token, user: userData, refreshToken } = response.data
        
        // Mapear los datos del usuario para que coincidan con nuestro frontend
        const user = {
          id: userData.id,
          nombre: `${userData.firstName} ${userData.lastName}`.trim(),
          email: userData.email,
          rol: userData.role,
          username: userData.username,
          phone: userData.phone,
          isActive: userData.isActive,
          createdAt: userData.createdAt,
          updatedAt: userData.updatedAt
        }
        
        console.log('👤 Usuario mapeado:', user)
        
        // Validar que el usuario tenga la estructura mínima
        if (user && user.nombre && user.rol) {
          // Guardar token y usuario en localStorage
          localStorage.setItem('token', token)
          localStorage.setItem('user', JSON.stringify(user))
          if (refreshToken) {
            localStorage.setItem('refreshToken', refreshToken)
          }
          
          console.log('✅ Datos guardados en localStorage')
          return { success: true, user, token }
        } else {
          console.error('Usuario no tiene la estructura esperada:', user)
          return {
            success: false,
            message: 'Respuesta del servidor incompleta'
          }
        }
      } else {
        console.error('Respuesta del servidor no tiene token:', response.data)
        return {
          success: false,
          message: 'Respuesta del servidor inválida'
        }
      }
    } catch (error) {
      console.error('Error en login:', error)
      
      // Verificar si es un error de red o del servidor
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
        return {
          success: false,
          message: '❌ No se puede conectar al servidor. ¿Está corriendo el backend en puerto 3000?'
        }
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Error de conexión con el servidor'
      }
    }
  },

  async logout() {
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      console.error('Error en logout:', error)
    } finally {
      // Limpiar localStorage siempre
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  },

  getCurrentUser() {
    const userJson = localStorage.getItem('user')
    return userJson ? JSON.parse(userJson) : null
  },

  getToken() {
    return localStorage.getItem('token')
  },

  isAuthenticated() {
    return !!this.getToken()
  }
}

// Servicio para QR
export const qrService = {
  async generateQR(eventId, clientInfo) {
    try {
      const response = await apiClient.post('/qr/generate', {
        event_id: eventId,
        client_info: clientInfo
      })
      return { success: true, data: response.data }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al generar QR'
      }
    }
  },

  async validateQR(qrData) {
    try {
      const response = await apiClient.post('/qr/validate', {
        qr_data: qrData
      })
      return { success: true, data: response.data }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al validar QR'
      }
    }
  }
}

// Servicio de eventos
export const eventService = {
  async getAllEvents() {
    try {
      console.log('🎪 Obteniendo eventos desde backend')
      const response = await apiClient.get('/api/events')
      console.log('✅ Eventos obtenidos:', response.data)
      return { success: true, data: response.data.events || response.data }
    } catch (error) {
      console.error('❌ Error obteniendo eventos:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al obtener eventos'
      }
    }
  },

  async createEvent(eventData) {
    try {
      console.log('🎪 Creando evento:', eventData)
      const response = await apiClient.post('/api/events', eventData)
      console.log('✅ Evento creado:', response.data)
      return { success: true, data: response.data.event || response.data }
    } catch (error) {
      console.error('❌ Error creando evento:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al crear evento'
      }
    }
  },

  async updateEvent(id, eventData) {
    try {
      console.log('🎪 Actualizando evento:', id, eventData)
      const response = await apiClient.put(`/api/events/${id}`, eventData)
      console.log('✅ Evento actualizado:', response.data)
      return { success: true, data: response.data.event || response.data }
    } catch (error) {
      console.error('❌ Error actualizando evento:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al actualizar evento'
      }
    }
  },

  async deleteEvent(id) {
    try {
      console.log('🎪 Eliminando evento:', id)
      const response = await apiClient.delete(`/api/events/${id}`)
      console.log('✅ Evento eliminado:', response.data)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('❌ Error eliminando evento:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al eliminar evento'
      }
    }
  },

  async updateEventStatus(id, status) {
    try {
      console.log('🎪 Actualizando estado del evento:', id, status)
      const response = await apiClient.patch(`/api/events/${id}/status`, { status })
      console.log('✅ Estado del evento actualizado:', response.data)
      return { success: true, data: response.data.event || response.data }
    } catch (error) {
      console.error('❌ Error actualizando estado:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Error al actualizar estado'
      }
    }
  }
}

// Servicio de validación QR
export const validationService = {
  async validateQR(qrCode, eventId = null, location = null, entryCount = 1) {
    try {
      console.log('🔍 Validando QR:', qrCode, 'para', entryCount, 'persona(s)')
      
      const requestData = {
        qrCode,
        entryCount,
        location: location || 'Dashboard Administrativo',
        deviceInfo: {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          timestamp: new Date().toISOString()
        }
      }
      
      if (eventId) {
        requestData.eventId = eventId
      }
      
      const response = await apiClient.post('/api/validation/scan-qr', requestData)
      console.log('✅ Respuesta de validación:', response.data)
      
      return {
        success: response.data.success,
        ticket: response.data.ticket,
        message: response.data.message,
        validationLog: response.data.validationLog
      }
    } catch (error) {
      console.error('❌ Error en validación QR:', error.response?.data || error.message)
      
      return {
        success: false,
        message: error.response?.data?.message || 'Error de conexión al validar QR',
        error: error.response?.data || { message: error.message }
      }
    }
  },

  async getValidationHistory(limit = 50) {
    try {
      console.log('📋 Obteniendo historial de validaciones')
      const response = await apiClient.get(`/api/validation/history?limit=${limit}`)
      return {
        success: true,
        data: response.data.validations || response.data
      }
    } catch (error) {
      console.error('❌ Error obteniendo historial:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message
      }
    }
  },

  async getValidationStats(eventId = null) {
    try {
      console.log('📊 Obteniendo estadísticas de validación')
      const url = eventId ? `/api/validation/stats?eventId=${eventId}` : '/api/validation/stats'
      const response = await apiClient.get(url)
      return {
        success: true,
        data: response.data
      }
    } catch (error) {
      console.error('❌ Error obteniendo estadísticas:', error.response?.data || error.message)
      return {
        success: false,
        error: error.response?.data?.message || error.message
      }
    }
  },

  async getTicketInfo(qrCode) {
    try {
      console.log('🎫 Obteniendo información del ticket:', qrCode)
      const response = await apiClient.get(`/api/validation/ticket-info/${encodeURIComponent(qrCode)}`)
      return {
        success: true,
        ticket: response.data.ticket
      }
    } catch (error) {
      console.error('❌ Error obteniendo info del ticket:', error.response?.data || error.message)
      return {
        success: false,
        message: error.response?.data?.message || 'Error obteniendo información del ticket',
        error: error.response?.data || { message: error.message }
      }
    }
  }
}

export default apiClient