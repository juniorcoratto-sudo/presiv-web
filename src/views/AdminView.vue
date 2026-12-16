<script setup>
// Panel administrativo (se construye en la etapa 8: CRUD real contra la API).
const modulos = [
  { nombre: 'Maquinaria', texto: 'Agregar, editar y eliminar equipos.' },
  { nombre: 'Servicios', texto: 'Editar los servicios que ofrece la empresa.' },
  { nombre: 'Proyectos', texto: 'Registrar trabajos realizados con sus fotos.' },
  { nombre: 'Solicitudes', texto: 'Revisar y actualizar solicitudes de cotización.' },
]
</script>

<template>
  <div class="contenedor">
    <h1 class="titulo-seccion">Panel administrativo</h1>
    <div class="aviso-desarrollo aviso-blanco">
      <p>Los módulos se construyen en la etapa 8, conectados a la API.</p>
    </div>
    <ul class="modulos">
      <li v-for="m in modulos" :key="m.nombre" class="tarjeta">
        <h2>{{ m.nombre }}</h2>
        <p>{{ m.texto }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.aviso-blanco {
  margin-top: var(--esp-4);
  background: var(--c-blanco);
}

.modulos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-4);
}

.modulos h2 {
  font-size: 1.5rem;
  margin-bottom: var(--esp-1);
}

.modulos p {
  margin: 0;
  color: var(--c-acero);
}
</style>
