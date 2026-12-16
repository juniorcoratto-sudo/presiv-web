<script setup>
// Etapa 3: App muestra un encabezado temporal con el logo y el boceto de Inicio.
// En la etapa 4 se reemplaza por Navbar, <RouterView> y Footer.
import LogoPresiv from './components/LogoPresiv.vue'
import HomeView from './views/HomeView.vue'
</script>

<template>
  <header class="encabezado-temporal">
    <div class="contenedor">
      <a href="/" aria-label="PRESIV, ir al inicio">
        <LogoPresiv variant="oscuro" :width="150" />
      </a>
    </div>
  </header>

  <main>
    <HomeView />
  </main>
</template>

<style scoped>
.encabezado-temporal {
  padding-block: var(--esp-2);
  background: var(--c-blanco);
  border-bottom: 1px solid var(--c-borde);
}

.encabezado-temporal a {
  display: inline-block;
}
</style>
