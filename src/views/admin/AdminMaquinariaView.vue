<script setup>
// CRUD de maquinaria: solo se describe QUÉ mostrar y editar;
// el CÓMO (peticiones, tabla, formulario) lo resuelve TablaCrud.
import TablaCrud from '../../components/admin/TablaCrud.vue'
import { machineryService } from '../../services/machineryService'

const columnas = [
  { clave: 'nombre', etiqueta: 'Nombre' },
  { clave: 'tipo', etiqueta: 'Tipo' },
  { clave: 'marca', etiqueta: 'Marca' },
  { clave: 'modelo', etiqueta: 'Modelo' },
  { clave: 'disponibilidad', etiqueta: 'Disponibilidad' },
]

const campos = [
  { clave: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true, minimo: 3 },
  { clave: 'tipo', etiqueta: 'Tipo', tipo: 'select', obligatorio: true, opciones: ['Oruga', 'Tractor', 'Implemento', 'Otro'] },
  { clave: 'marca', etiqueta: 'Marca', tipo: 'texto' },
  { clave: 'modelo', etiqueta: 'Modelo', tipo: 'texto' },
  {
    clave: 'disponibilidad',
    etiqueta: 'Disponibilidad',
    tipo: 'select',
    opciones: ['Disponible', 'En obra', 'En mantenimiento'],
    ayuda: 'Si se deja «Sin indicar», el sitio público no muestra este dato.',
  },
  { clave: 'foto', etiqueta: 'Foto', tipo: 'texto', ayuda: 'Ruta de la imagen, ej.: /img/oruga.jpg (vacío = sin foto).' },
  { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', obligatorio: true, minimo: 10, ancho: true },
]
</script>

<template>
  <div class="contenedor">
    <TablaCrud
      titulo="Maquinaria"
      descripcion="Equipos que aparecen en la página pública «Maquinaria»."
      nombre-singular="equipo"
      :servicio="machineryService"
      :columnas="columnas"
      :campos="campos"
    />
  </div>
</template>
