<script setup>
// CRUD de servicios (la lista ya llega ordenada por el campo "orden").
import TablaCrud from '../../components/admin/TablaCrud.vue'
import { serviceService } from '../../services/serviceService'

const columnas = [
  { clave: 'orden', etiqueta: 'Orden' },
  { clave: 'nombre', etiqueta: 'Nombre' },
  { clave: 'imagenReferencial', etiqueta: 'Imagen referencial' },
]

const campos = [
  { clave: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true, minimo: 3 },
  { clave: 'orden', etiqueta: 'Orden', tipo: 'numero', ayuda: 'Posición en la página: 1 aparece primero.' },
  { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', obligatorio: true, minimo: 10, ancho: true },
  { clave: 'imagen', etiqueta: 'Imagen', tipo: 'texto', ayuda: 'Ruta de la imagen, ej.: /img/desmonte.jpg', ancho: true },
  {
    clave: 'imagenReferencial',
    etiqueta: 'La imagen es referencial (no es una foto de PRESIV)',
    tipo: 'checkbox',
    ayuda: 'El sitio muestra la etiqueta «Imagen referencial» junto a la foto.',
  },
  { clave: 'imagenCredito', etiqueta: 'Crédito de la imagen', tipo: 'texto', ayuda: 'Autor y licencia, solo si es referencial.', ancho: true },
]
</script>

<template>
  <div class="contenedor">
    <TablaCrud
      titulo="Servicios"
      descripcion="Servicios que aparecen en Inicio, en «Servicios» y en el formulario de cotización."
      nombre-singular="servicio"
      :servicio="serviceService"
      :columnas="columnas"
      :campos="campos"
    />
  </div>
</template>
