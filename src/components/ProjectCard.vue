<script setup>
import { computed } from 'vue'
import FotoPendiente from './FotoPendiente.vue'

const props = defineProps({
  proyecto: { type: Object, required: true },
})

const fotos = computed(() => props.proyecto.fotos || [])
</script>

<template>
  <article class="proyecto">
    <div class="proyecto__foto">
      <img v-if="fotos.length" :src="fotos[0]" :alt="proyecto.nombre" loading="lazy" />
      <FotoPendiente v-else />
      <span v-if="proyecto.servicio" class="proyecto__servicio">{{ proyecto.servicio }}</span>
    </div>

    <div class="proyecto__cuerpo">
      <h3>{{ proyecto.nombre }}</h3>
      <p v-if="proyecto.ubicacion" class="proyecto__ubicacion">{{ proyecto.ubicacion }}</p>
      <p v-if="proyecto.descripcion">{{ proyecto.descripcion }}</p>

      <!-- Miniaturas de las demás fotos del proyecto -->
      <ul v-if="fotos.length > 1" class="proyecto__miniaturas" aria-label="Más fotos del proyecto">
        <li v-for="(f, i) in fotos.slice(1, 5)" :key="f">
          <img :src="f" :alt="`${proyecto.nombre}, foto ${i + 2}`" loading="lazy" />
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.proyecto {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
}

.proyecto__foto {
  position: relative;
  aspect-ratio: 16 / 10;
}

.proyecto__foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.proyecto__servicio {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 0.3rem 0.75rem;
  background: var(--c-amarillo);
  color: var(--c-tinta);
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.proyecto__cuerpo {
  padding: var(--esp-3);
}

.proyecto__cuerpo h3 {
  margin-bottom: 0.35rem;
  font-size: 1.6rem;
}

.proyecto__ubicacion {
  margin-bottom: var(--esp-1);
  font-weight: 600;
  color: var(--c-acero);
}

.proyecto__miniaturas {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: var(--esp-2);
}

.proyecto__miniaturas img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
</style>
