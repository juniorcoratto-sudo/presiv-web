<script setup>
import { ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'

const route = useRoute()
const contenido = ref(null)

// Accesibilidad: en una SPA la página no se recarga, así que un lector de
// pantalla no "se entera" del cambio. Al navegar llevamos el foco al contenido.
watch(
  () => route.path,
  async (nueva, anterior) => {
    if (anterior === undefined) return
    await nextTick()
    contenido.value?.focus({ preventScroll: true })
  },
)
</script>

<template>
  <a href="#contenido" class="saltar">Saltar al contenido</a>
  <AppNavbar />
  <main id="contenido" ref="contenido" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
main {
  outline: none;
}
</style>
