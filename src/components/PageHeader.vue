<script setup>
// Encabezado reutilizable para las páginas internas (Nosotros, Servicios, etc.).
// Si recibe "imagen", la usa de fondo con una capa oscura plana.
defineProps({
  antetitulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  texto: { type: String, default: '' },
  imagen: { type: String, default: '' },
})
</script>

<template>
  <section
    class="cabecera seccion--oscura"
    :class="{ 'cabecera--con-imagen': imagen }"
    :style="imagen ? { backgroundImage: `url(${imagen})` } : null"
  >
    <div class="contenedor cabecera__contenido">
      <span v-if="antetitulo" class="antetitulo">{{ antetitulo }}</span>
      <h1>{{ titulo }}</h1>
      <p v-if="texto" class="cabecera__texto">{{ texto }}</p>
      <slot />
    </div>
    <div class="huella-oruga" aria-hidden="true"></div>
  </section>
</template>

<style scoped>
.cabecera {
  position: relative;
  padding-block: var(--esp-6) calc(var(--esp-6) + 14px);
  background-color: var(--c-tinta);
  background-size: cover;
  background-position: center;
}

.cabecera--con-imagen::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(18, 24, 31, 0.7);
}

.cabecera__contenido {
  position: relative;
}

.cabecera h1 {
  margin-bottom: var(--esp-2);
}

.cabecera__texto {
  max-width: 52ch;
  margin: 0;
  font-size: 1.1875rem;
  color: var(--c-gris);
}
</style>
