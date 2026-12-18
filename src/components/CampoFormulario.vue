<script setup>
// Envoltorio reutilizable para un campo de formulario:
// etiqueta + control (slot) + ayuda + mensaje de error accesible.
// El slot recibe { id, describedby, invalido } para conectarlos al input.
import { computed, useId } from 'vue'

const props = defineProps({
  etiqueta: { type: String, required: true },
  obligatorio: { type: Boolean, default: false },
  ayuda: { type: String, default: '' },
  error: { type: String, default: '' },
})

const id = useId()
const idAyuda = `${id}-ayuda`
const idError = `${id}-error`

// aria-describedby enlaza el input con su ayuda y su error,
// para que el lector de pantalla los lea al enfocar el campo.
const describedby = computed(() =>
  [props.ayuda && idAyuda, props.error && idError].filter(Boolean).join(' ') || undefined,
)
</script>

<template>
  <div class="campo" :class="{ 'campo--error': error }">
    <label :for="id" class="campo__etiqueta">
      {{ etiqueta }}
      <span v-if="obligatorio" class="campo__obligatorio" aria-hidden="true">*</span>
      <span v-else class="campo__opcional">(opcional)</span>
    </label>

    <slot :id="id" :describedby="describedby" :invalido="Boolean(error)" />

    <p v-if="ayuda" :id="idAyuda" class="campo__ayuda">{{ ayuda }}</p>
    <p v-if="error" :id="idError" class="campo__error">
      <span aria-hidden="true">✕</span> {{ error }}
    </p>
  </div>
</template>

<style scoped>
.campo {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.campo__etiqueta {
  font-family: var(--f-titulos);
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.campo__obligatorio {
  color: #B42318;
}

.campo__opcional {
  font-family: var(--f-texto);
  font-size: 0.875rem;
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  color: var(--c-acero);
}

/* Estilo común para inputs, selects y textareas dentro del campo */
.campo :deep(input),
.campo :deep(select),
.campo :deep(textarea) {
  width: 100%;
  min-height: 48px;
  padding: 0.65rem 0.85rem;
  border: 2px solid var(--c-acero);
  border-radius: var(--radio);
  background: var(--c-blanco);
  transition: border-color 0.15s;
}

.campo :deep(textarea) {
  min-height: 120px;
  resize: vertical;
}

.campo :deep(input:focus),
.campo :deep(select:focus),
.campo :deep(textarea:focus) {
  border-color: var(--c-tinta);
}

.campo--error :deep(input),
.campo--error :deep(select),
.campo--error :deep(textarea) {
  border-color: #B42318;
  background: #FEF3F2;
}

.campo__ayuda {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--c-acero);
}

.campo__error {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #B42318;
}
</style>
