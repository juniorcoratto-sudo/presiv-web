<script setup>
// Logo de PRESIV en SVG en línea: escala sin perder calidad y hereda las fuentes del sitio.
// variant="oscuro" -> para fondos claros (texto #12181F)
// variant="claro"  -> para fondos oscuros (texto #FFFFFF)
import { useId } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'oscuro',
    validator: (v) => ['oscuro', 'claro'].includes(v),
  },
  width: {
    type: [Number, String],
    default: 180,
  },
})

const tituloId = useId()
const colorTexto = props.variant === 'claro' ? '#FFFFFF' : '#12181F'
const colorSecundario = props.variant === 'claro' ? '#F4F5F6' : '#5B6570'

// Huella de oruga: 10 zapatas amarillas iguales separadas por un hueco fijo
const zapatas = Array.from({ length: 10 }, (_, i) => i * 24)
</script>

<template>
  <svg
    class="logo-presiv"
    viewBox="0 0 240 100"
    :width="width"
    role="img"
    :aria-labelledby="tituloId"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title :id="tituloId">PRESIV S.R.L. – Orugas y Transporte</title>

    <!-- Nombre en letras gruesas -->
    <text
      x="2"
      y="54"
      textLength="236"
      lengthAdjust="spacingAndGlyphs"
      :fill="colorTexto"
      font-family="'Barlow Condensed', 'Arial Narrow', sans-serif"
      font-weight="800"
      font-size="64"
    >PRESIV</text>

    <!-- Huella de oruga en bloques amarillos -->
    <g fill="#F5B301">
      <rect v-for="x in zapatas" :key="x" :x="x + 2" y="62" width="18" height="10" />
    </g>

    <!-- Lema -->
    <text
      x="2"
      y="94"
      textLength="236"
      lengthAdjust="spacing"
      :fill="colorSecundario"
      font-family="'Barlow', Arial, sans-serif"
      font-weight="600"
      font-size="13"
    >ORUGAS Y TRANSPORTE</text>
  </svg>
</template>

<style scoped>
.logo-presiv {
  display: block;
  height: auto;
  max-width: 100%;
}
</style>
