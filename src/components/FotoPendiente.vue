<script setup>
// Recuadro que ocupa el lugar de una foto que todavía no existe.
// Nunca se reemplaza por una imagen de otra máquina o de internet.
defineProps({
  texto: { type: String, default: 'Fotografía próximamente' },
})
</script>

<template>
  <div class="foto-pendiente">
    <span>{{ texto }}</span>
  </div>
</template>

<style scoped>
.foto-pendiente {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 180px;
  padding: var(--esp-2);
  background: var(--c-tinta);
  border-bottom: 14px solid var(--c-amarillo);
  color: var(--c-gris);
  font-family: var(--f-titulos);
  font-size: 1.125rem;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
}
</style>
