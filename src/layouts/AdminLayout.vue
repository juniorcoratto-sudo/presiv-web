<script setup>
// Diseño del panel administrativo: barra propia, fondo gris y sin el menú
// público, para que se distinga claramente del sitio de cara al cliente.
import LogoPresiv from '../components/LogoPresiv.vue'

// Menú del panel. "exacta" evita que Resumen quede marcado en todas las subpáginas.
const enlaces = [
  { texto: 'Resumen', ruta: 'admin', exacta: true },
  { texto: 'Solicitudes', ruta: 'admin-solicitudes' },
  { texto: 'Maquinaria', ruta: 'admin-maquinaria' },
  { texto: 'Servicios', ruta: 'admin-servicios' },
  { texto: 'Proyectos', ruta: 'admin-proyectos' },
]
</script>

<template>
  <div class="admin">
    <header class="admin__barra seccion--oscura">
      <div class="contenedor admin__barra-interior">
        <RouterLink to="/admin" class="admin__marca" aria-label="Panel administrativo de PRESIV">
          <LogoPresiv variant="claro" :width="110" />
          <span class="admin__etiqueta">Panel administrativo</span>
        </RouterLink>
        <RouterLink to="/" class="btn btn--contorno btn--chico">Ver sitio público</RouterLink>
      </div>
    </header>

    <nav class="admin__menu" aria-label="Secciones del panel">
      <ul class="contenedor admin__menu-lista">
        <li v-for="e in enlaces" :key="e.ruta">
          <RouterLink
            :to="{ name: e.ruta }"
            class="admin__enlace"
            :exact-active-class="e.exacta ? 'admin__enlace--activo' : undefined"
            :active-class="e.exacta ? '' : 'admin__enlace--activo'"
          >
            {{ e.texto }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <main id="contenido" class="admin__contenido">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin {
  min-height: 100vh;
  background: var(--c-gris);
}

.admin__barra {
  border-bottom: 4px solid var(--c-amarillo);
}

.admin__barra-interior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--esp-2);
  padding-block: var(--esp-2);
}

.admin__marca {
  display: flex;
  align-items: center;
  gap: var(--esp-2);
  text-decoration: none;
}

.admin__etiqueta {
  padding: 0.2rem 0.6rem;
  background: var(--c-amarillo);
  color: var(--c-tinta);
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Menú de secciones: en móvil se desliza horizontalmente */
.admin__menu {
  background: var(--c-blanco);
  border-bottom: 1px solid var(--c-borde);
}

.admin__menu-lista {
  display: flex;
  gap: var(--esp-1);
  overflow-x: auto;
}

.admin__enlace {
  display: block;
  padding: 0.85rem 0.75rem;
  border-bottom: 4px solid transparent;
  font-family: var(--f-titulos);
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--c-acero);
  text-decoration: none;
  white-space: nowrap;
}

.admin__enlace:hover {
  color: var(--c-tinta);
}

.admin__enlace--activo {
  border-bottom-color: var(--c-amarillo);
  color: var(--c-tinta);
}

.admin__contenido {
  padding-block: var(--esp-5);
}

@media (max-width: 560px) {
  .admin__etiqueta {
    display: none;
  }
}
</style>
