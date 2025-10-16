import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import LoginView from './views/LoginView.vue'
import VentaView from './views/VentaView.vue'
import StaffView from './views/StaffView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', component: LoginView },
  { path: '/venta', component: VentaView, meta: { requiresVendedor: true } },
  { path: '/staff', component: StaffView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  // Obtener usuario desde localStorage (store auth usa 'sisqr_user')
  let usuario = null
  try {
    usuario = JSON.parse(localStorage.getItem('sisqr_user') || 'null')
  } catch (e) {
    usuario = null
  }

  if (to.meta.requiresVendedor && usuario?.role !== 'vendedor') {
    return next('/')
  }
  next()
})

export default router
