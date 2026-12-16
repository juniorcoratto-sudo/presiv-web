<script setup>
import { computed } from 'vue'
import FotoPendiente from './FotoPendiente.vue'

const props = defineProps({
  maquina: { type: Object, required: true },
})

// Solo se muestran los datos confirmados: los campos vacíos no aparecen.
const datos = computed(() =>
  [
    { etiqueta: 'Marca', valor: props.maquina.marca },
    { etiqueta: 'Modelo', valor: props.maquina.modelo },
    { etiqueta: 'Disponibilidad', valor: props.maquina.disponibilidad },
  ].filter((d) => d.valor),
)
</script>

<template>
  <article class="maquina">
    <div class="maquina__foto">
      <img v-if="maquina.foto" :src="maquina.foto" :alt="maquina.nombre" loading="lazy" />
      <FotoPendiente v-else />
      <span class="maquina__tipo">{{ maquina.tipo }}</span>
    </div>

    <div class="maquina__cuerpo">
      <h3>{{ maquina.nombre }}</h3>
      <p v-if="maquina.descripcion" class="maquina__descripcion">{{ maquina.descripcion }}</p>

      <dl v-if="datos.length" class="maquina__datos">
        <div v-for="d in datos" :key="d.etiqueta">
          <dt>{{ d.etiqueta }}</dt>
          <dd>{{ d.valor }}</dd>
        </div>
      </dl>
    </div>
  </article>
</template>

<style scoped>
.maquina {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
  border-bottom: 6px solid var(--c-amarillo);
}

.maquina__foto {
  position: relative;
  aspect-ratio: 4 / 3;
}

.maquina__foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.maquina__tipo {
  position: absolute;
  top: var(--esp-2);
  left: var(--esp-2);
  padding: 0.15rem 0.6rem;
  background: var(--c-amarillo);
  color: var(--c-tinta);
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.maquina__cuerpo {
  padding: var(--esp-3);
}

.maquina__cuerpo h3 {
  margin-bottom: var(--esp-1);
  font-size: 1.75rem;
}

.maquina__descripcion {
  color: var(--c-acero);
}

.maquina__datos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--esp-1) var(--esp-4);
  margin: 0;
  padding-top: var(--esp-2);
  border-top: 1px solid var(--c-borde);
}

.maquina__datos dt {
  font-family: var(--f-titulos);
  font-size: 0.875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-acero);
}

.maquina__datos dd {
  margin: 0;
  font-weight: 600;
}
</style>
