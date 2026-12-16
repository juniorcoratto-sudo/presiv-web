<script setup>
// Diseño del panel administrativo: barra propia, fondo gris y sin el menú
// público, para que se distinga claramente del sitio de cara al cliente.
import LogoPresiv from '../components/LogoPresiv.vue'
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

.admin__contenido {
  padding-block: var(--esp-5);
}

@media (max-width: 560px) {
  .admin__etiqueta {
    display: none;
  }
}
</style>
