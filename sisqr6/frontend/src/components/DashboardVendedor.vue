<template>
  <div class="dashboard-feipobol">
    <!-- SIDEBAR SOLO VENTA -->
    <aside class="sidebar-feipobol">
      <div class="sidebar-header">
        <h2>FEIPOBOL</h2>
        <p>EN EL BICENTENARIO DE BOLIVIA 🇧🇴</p>
      </div>
      <div class="user-info">
        <h3>USUARIO: {{ usuario.nombre ? usuario.nombre.toUpperCase() : 'SIN NOMBRE' }}</h3>
        <p>VENDEDOR</p>
      </div>
      <nav class="sidebar-nav">
        <button class="nav-item active">
          🎫 VENDER ENTRADA
        </button>
        <button class="btn-salir" @click="$emit('cerrar-sesion')">
          🚪 CERRAR SESIÓN
        </button>
      </nav>
    </aside>
    <!-- CONTENIDO PRINCIPAL: Formulario de venta -->
    <main class="contenido-principal">
      <VentaVendedor />
    </main>
  </div>
</template>

<script setup>
import VentaVendedor from './VentaVendedor.vue'
const props = defineProps({ usuario: Object })
</script>

<style scoped>
.dashboard-feipobol {
  display: flex;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f5f5;
}

/* SIDEBAR FEIPOBOL (misma apariencia que admin) */
.sidebar-feipobol {
  width: 300px;
  background: #6B9080;
  color: white;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
}

.sidebar-header {
  padding: 30px 25px;
  background: rgba(0,0,0,0.1);
  text-align: left;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: 2px;
}

.sidebar-header p {
  margin: 8px 0 0 0;
  font-size: 0.85rem;
  opacity: 0.9;
  font-weight: 500;
}

.user-info {
  padding: 25px;
  border-bottom: 1px solid rgba(255,255,255,0.2);
}

.user-info h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.user-info p {
  margin: 5px 0 0 0;
  font-size: 0.9rem;
  opacity: 0.8;
  font-weight: 500;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 0;
}

.nav-item {
  width: 100%;
  background: none;
  border: none;
  color: white;
  padding: 15px 25px;
  text-align: left;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-item:hover {
  background: rgba(255,255,255,0.1);
  border-left-color: rgba(255,255,255,0.5);
}

.nav-item.active {
  background: rgba(255,255,255,0.2);
  border-left-color: #FF6B35;
  font-weight: 700;
}

.btn-salir {
  margin: 20px 25px;
  padding: 12px 20px;
  background: #FF6B35;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-salir:hover {
  background: #E55A2B;
  transform: translateY(-2px);
}

.contenido-principal {
  flex: 1;
  background: #f5f5f5;
  min-height: 100vh;
  padding: 40px 48px;
}
</style>
