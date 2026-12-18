<script setup>
import { computed } from 'vue'
import { enlaceWhatsApp } from '../data/empresa'

const props = defineProps({
  numero: { type: String, required: true },
  texto: { type: String, default: 'Escribir por WhatsApp' },
  mensaje: { type: String, default: undefined },
  // "flotante": botón redondo fijo en la esquina de la pantalla
  flotante: { type: Boolean, default: false },
})

const href = computed(() => enlaceWhatsApp(props.numero, props.mensaje))
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="whatsapp"
    :class="{ 'whatsapp--flotante': flotante }"
    :aria-label="flotante ? `Escribir por WhatsApp al ${numero} (se abre en una pestaña nueva)` : undefined"
  >
    <svg class="whatsapp__icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-3.36-2.94c-.25-.44.25-.41.72-1.35.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74 1.58.68 2.2.74 2.98.62.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z"
      />
    </svg>
    <span v-if="!flotante">{{ texto }}</span>
    <span v-if="!flotante" class="sr-only">(se abre en una pestaña nueva)</span>
  </a>
</template>

<style scoped>
/* Verde de WhatsApp con texto oscuro: contraste alto (más de 7:1) */
.whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.75rem 1.25rem;
  background: #25D366;
  color: var(--c-tinta);
  border-radius: var(--radio);
  font-family: var(--f-titulos);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background-color 0.15s;
}

.whatsapp:hover {
  background: #1EBE5A;
}

.whatsapp__icono {
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
}

/* bottom: 84px deja libre la esquina inferior, donde el plan gratuito de Netlify
   muestra su etiqueta "Powered by Netlify" (si no, tapaba este botón). */
.whatsapp--flotante {
  position: fixed;
  right: 20px;
  bottom: 84px;
  z-index: 40;
  width: 60px;
  height: 60px;
  padding: 0;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(18, 24, 31, 0.3);
}

.whatsapp--flotante .whatsapp__icono {
  width: 32px;
  height: 32px;
}
</style>
