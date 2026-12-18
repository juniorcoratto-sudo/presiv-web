import { createRouter, createWebHistory } from 'vue-router'
import PublicLayout from '../layouts/PublicLayout.vue'
import HomeView from '../views/HomeView.vue'

// Rutas anidadas: cada "layout" envuelve a sus vistas.
// - PublicLayout: Navbar + contenido + Footer (sitio público)
// - AdminLayout: diseño propio, separado visualmente del sitio público
// Las vistas, excepto Inicio, se cargan con import() bajo demanda ("lazy loading"):
// el navegador solo descarga el código de una página cuando se visita.
const routes = [
  {
    path: '/',
    component: PublicLayout,
    children: [
      { path: '', name: 'inicio', component: HomeView, meta: { titulo: 'Inicio' } },
      { path: 'nosotros', name: 'nosotros', component: () => import('../views/AboutView.vue'), meta: { titulo: 'Nosotros' } },
      { path: 'servicios', name: 'servicios', component: () => import('../views/ServicesView.vue'), meta: { titulo: 'Servicios' } },
      { path: 'maquinaria', name: 'maquinaria', component: () => import('../views/MachineryView.vue'), meta: { titulo: 'Maquinaria' } },
      { path: 'proyectos', name: 'proyectos', component: () => import('../views/ProjectsView.vue'), meta: { titulo: 'Proyectos' } },
      { path: 'cotizar', name: 'cotizar', component: () => import('../views/QuoteView.vue'), meta: { titulo: 'Solicitar cotización' } },
      { path: 'contacto', name: 'contacto', component: () => import('../views/ContactView.vue'), meta: { titulo: 'Contacto' } },
      // Cualquier otra dirección muestra la página 404
      { path: ':pathMatch(.*)*', name: 'no-encontrado', component: () => import('../views/NotFoundView.vue'), meta: { titulo: 'Página no encontrada' } },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    children: [
      { path: '', name: 'admin', component: () => import('../views/AdminView.vue'), meta: { titulo: 'Panel administrativo' } },
      { path: 'solicitudes', name: 'admin-solicitudes', component: () => import('../views/admin/AdminSolicitudesView.vue'), meta: { titulo: 'Admin: Solicitudes' } },
      { path: 'maquinaria', name: 'admin-maquinaria', component: () => import('../views/admin/AdminMaquinariaView.vue'), meta: { titulo: 'Admin: Maquinaria' } },
      { path: 'servicios', name: 'admin-servicios', component: () => import('../views/admin/AdminServiciosView.vue'), meta: { titulo: 'Admin: Servicios' } },
      { path: 'proyectos', name: 'admin-proyectos', component: () => import('../views/admin/AdminProyectosView.vue'), meta: { titulo: 'Admin: Proyectos' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Al cambiar de página: volver arriba; con "atrás" recuperar la posición anterior;
  // con un enlace a un ancla (#seccion) bajar hasta ella.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80 }
    return { top: 0 }
  },
})

// Título de la pestaña según la página (también ayuda al SEO)
router.afterEach((to) => {
  const titulo = to.meta.titulo
  document.title = titulo === 'Inicio' || !titulo
    ? 'PRESIV S.R.L. | Orugas y Transporte'
    : `${titulo} | PRESIV S.R.L.`
})

export default router
