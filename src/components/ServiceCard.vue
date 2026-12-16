<script setup>
import FotoPendiente from './FotoPendiente.vue'

// Tarjeta de un servicio. "invertida" alterna la foto a la derecha en escritorio.
defineProps({
  servicio: { type: Object, required: true },
  numero: { type: Number, required: true },
  invertida: { type: Boolean, default: false },
})
</script>

<template>
  <article class="servicio" :class="{ 'servicio--invertida': invertida }">
    <figure class="servicio__figura">
      <img
        v-if="servicio.imagen"
        :src="servicio.imagen"
        :alt="`Trabajo de ${servicio.nombre.toLowerCase()}`"
        loading="lazy"
      />
      <FotoPendiente v-else texto="Fotografía del servicio próximamente" />
      <!-- Imágenes de licencia libre: siempre con la leyenda y el crédito del autor -->
      <figcaption v-if="servicio.imagen && servicio.imagenReferencial" class="servicio__leyenda">
        <strong>Imagen referencial</strong>
        <span v-if="servicio.imagenCredito"> · {{ servicio.imagenCredito }}</span>
      </figcaption>
    </figure>

    <div class="servicio__texto">
      <span class="servicio__numero" aria-hidden="true">{{ String(numero).padStart(2, '0') }}</span>
      <h2>{{ servicio.nombre }}</h2>
      <p>{{ servicio.descripcion }}</p>
      <!-- El formulario de cotización recibe el servicio ya seleccionado (etapa 7) -->
      <RouterLink
        :to="{ path: '/cotizar', query: { servicio: servicio.nombre } }"
        class="btn btn--primario"
      >
        Cotizar este servicio
        <span class="sr-only">: {{ servicio.nombre }}</span>
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.servicio {
  display: grid;
  grid-template-columns: 1fr;
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
}

.servicio__figura {
  position: relative;
  margin: 0;
  min-height: 240px;
}

.servicio__figura img {
  width: 100%;
  height: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.servicio__leyenda {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0.3rem 0.6rem;
  background: rgba(18, 24, 31, 0.88);
  color: var(--c-blanco);
  font-size: 0.8125rem;
  line-height: 1.4;
}

.servicio__texto {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: var(--esp-4) var(--esp-3);
}

.servicio__numero {
  margin-bottom: var(--esp-1);
  padding: 0.1rem 0.55rem;
  background: var(--c-amarillo);
  color: var(--c-tinta);
  font-family: var(--f-titulos);
  font-size: 1.125rem;
  font-weight: 800;
}

.servicio__texto h2 {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  margin-bottom: var(--esp-1);
}

.servicio__texto p {
  max-width: 42ch;
  margin-bottom: var(--esp-3);
  color: var(--c-acero);
  font-size: 1.125rem;
}

@media (min-width: 860px) {
  .servicio {
    grid-template-columns: 1fr 1fr;
  }

  .servicio--invertida .servicio__figura {
    order: 2;
  }

  .servicio__texto {
    padding: var(--esp-5);
  }
}
</style>
