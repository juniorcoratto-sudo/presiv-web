<script setup>
import PageHeader from '../components/PageHeader.vue'
</script>

<template>
  <PageHeader
    antetitulo="Error 404"
    titulo="Página no encontrada"
    texto="La dirección que buscó no existe o fue cambiada."
  >
    <div class="acciones">
      <RouterLink to="/" class="btn btn--primario">Volver al inicio</RouterLink>
      <RouterLink to="/contacto" class="btn btn--contorno">Contactarnos</RouterLink>
    </div>
  </PageHeader>
</template>

<style scoped>
.acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--esp-2);
  margin-top: var(--esp-4);
}
</style>
