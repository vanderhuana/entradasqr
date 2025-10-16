const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

// Importar configuración de base de datos
const { testConnection } = require('./src/config/database');
const { syncModels, seedData } = require('./src/models');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de seguridad
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? 'https://tu-dominio.com' : 'http://localhost:8080',
  credentials: true
}));

// Servir archivos estáticos del frontend QR
app.use('/qr', express.static(path.join(__dirname, '../frontend')));

// Middleware para parsear JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Importar rutas
const authRoutes = require('./src/routes/auth');
const eventRoutes = require('./src/routes/events');
const ticketRoutes = require('./src/routes/tickets');
const userRoutes = require('./src/routes/users');
const staffRoutes = require('./src/routes/staff');

// Configurar rutas
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/users', userRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/validation', require('./src/routes/validation'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: 'API del Sistema de Entradas QR',
    version: '1.0.0',
    status: 'OK',
    endpoints: {
      auth: '/api/auth',
      events: '/api/events',
      tickets: '/api/tickets',
      users: '/api/users',
      validation: '/api/validation',
      health: '/health',
      database: '/db-status'
    }
  });
});

// Ruta para verificar el estado del servidor
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Ruta para verificar la base de datos
app.get('/db-status', async (req, res) => {
  try {
    const { User, Event, Ticket } = require('./src/models');
    
    const [userCount, eventCount, ticketCount] = await Promise.all([
      User.count(),
      Event.count(),
      Ticket.count()
    ]);
    
    res.json({
      status: 'DB Connected',
      timestamp: new Date().toISOString(),
      counts: {
        users: userCount,
        events: eventCount,
        tickets: ticketCount
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'DB Error',
      message: error.message
    });
  }
});

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

// Middleware global para manejo de errores
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo salió mal'
  });
});

// Función para inicializar la base de datos
const initializeDatabase = async () => {
  try {
    console.log('🔄 Inicializando base de datos...');
    
    // Probar conexión
    await testConnection();
    
    // Sincronizar modelos
    await syncModels(false); // false = no forzar recreación de tablas
    
    // Crear datos de prueba solo en desarrollo
    if (process.env.NODE_ENV !== 'production') {
      await seedData();
    }
    
    console.log('✅ Base de datos inicializada correctamente');
  } catch (error) {
    console.error('❌ Error inicializando base de datos:', error);
    process.exit(1);
  }
};

// Iniciar servidor
const startServer = async () => {
  // Inicializar base de datos primero
  await initializeDatabase();
  
  // Luego iniciar el servidor
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    console.log(`📱 Modo: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log('💡 Tip: Crea un archivo .env con la configuración de PostgreSQL');
  });
};

// Iniciar aplicación
startServer().catch(error => {
  console.error('❌ Error iniciando el servidor:', error);
  process.exit(1);
});

module.exports = app;