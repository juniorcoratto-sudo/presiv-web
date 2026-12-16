<script setup>
// Vista Inicio. Servicios y maquinaria se cargan desde la API REST
// (JSON Server) mediante los servicios de Axios de src/services.
import { computed, onMounted } from 'vue'
import { usePeticion } from '../composables/usePeticion'
import { serviceService } from '../services/serviceService'
import { machineryService } from '../services/machineryService'
import { projectService } from '../services/projectService'
import EstadoPeticion from '../components/EstadoPeticion.vue'
import ProjectCard from '../components/ProjectCard.vue'
import BotonWhatsApp from '../components/BotonWhatsApp.vue'
import { empresa, enlaceTelefono } from '../data/empresa'

const servicios = usePeticion(() => serviceService.listar(), { valorInicial: [] })
const maquinas = usePeticion(() => machineryService.listar(), { valorInicial: [] })
// Proyectos destacados: los 3 más recientes (id mayor primero)
const proyectos = usePeticion(
  () => projectService.listar({ _sort: 'id', _order: 'desc', _limit: 3 }),
  { valorInicial: [] },
)

onMounted(() => {
  servicios.ejecutar()
  maquinas.ejecutar()
  proyectos.ejecutar()
})

// Foto de respaldo por tipo, mientras cada equipo no tenga su propia foto.
// Solo fotos REALES de la empresa (la oruga amarilla es una de sus orugas).
const fotoPorTipo = {
  Oruga: { src: '/img/oruga-amarilla-frente.jpg', alt: 'Oruga amarilla de PRESIV con hoja topadora, vista de frente' },
}

const plural = { Oruga: 'Orugas', Tractor: 'Tractores', Implemento: 'Implementos' }

// En Inicio se muestra un resumen agrupado por tipo: "2 × Oruga D14 · 1 × Oruga D50".
// La lista completa, equipo por equipo, va en la página Maquinaria.
const grupos = computed(() => {
  const porTipo = new Map()
  for (const m of maquinas.datos.value) {
    if (!porTipo.has(m.tipo)) porTipo.set(m.tipo, [])
    porTipo.get(m.tipo).push(m)
  }

  return [...porTipo].map(([tipo, lista]) => {
    const conteo = {}
    lista.forEach((m) => { conteo[m.nombre] = (conteo[m.nombre] || 0) + 1 })
    const conFoto = lista.find((m) => m.foto)

    return {
      tipo: plural[tipo] || tipo,
      detalle: Object.entries(conteo).map(([nombre, n]) => `${n} × ${nombre}`).join(' · '),
      foto: conFoto ? { src: conFoto.foto, alt: conFoto.nombre } : fotoPorTipo[tipo] || null,
    }
  })
})
</script>

<template>
  <!-- 1. Portada -->
  <section class="portada seccion--oscura" aria-labelledby="portada-titulo">
    <div class="contenedor portada__contenido">
      <span class="antetitulo">PRESIV S.R.L. · Orugas y Transporte</span>
      <h1 id="portada-titulo">Preparamos su terreno con maquinaria pesada</h1>
      <p class="portada__texto">
        Desmontes, nivelación, movimiento de tierras y apertura de caminos en
        San Ignacio de Velasco, Santa Cruz, Bolivia.
      </p>
      <div class="portada__acciones">
        <RouterLink to="/cotizar" class="btn btn--primario">Solicitar cotización</RouterLink>
        <RouterLink to="/servicios" class="btn btn--contorno">Ver servicios</RouterLink>
      </div>
    </div>
    <!-- Franja tipo "huella de oruga", el mismo motivo del logo -->
    <div class="huella-oruga" aria-hidden="true"></div>
  </section>

  <!-- 2. Servicios: foto grande + lista numerada -->
  <section id="servicios" class="seccion" aria-labelledby="servicios-titulo">
    <div class="contenedor servicios">
      <figure class="servicios__foto">
        <img
          src="/img/oruga-implemento-desmonte.jpg"
          alt="Oruga amarilla con rastrillo de desmonte sobre un terreno recién despejado"
          width="1280"
          height="720"
          loading="lazy"
        />
      </figure>

      <div class="servicios__texto">
        <span class="antetitulo">Qué hacemos</span>
        <h2 id="servicios-titulo" class="titulo-seccion">Servicios</h2>
        <p class="servicios__intro">
          Trabajamos para productores agrícolas, propietarios de terrenos,
          empresas constructoras y particulares.
        </p>
        <EstadoPeticion
          :cargando="servicios.cargando.value"
          :error="servicios.error.value"
          :vacio="servicios.datos.value.length === 0"
          texto-cargando="Cargando servicios…"
          @reintentar="servicios.ejecutar()"
        >
          <ol class="servicios__lista">
            <li v-for="(s, i) in servicios.datos.value" :key="s.id" class="servicio">
              <span class="servicio__numero" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ s.nombre }}</h3>
                <p>{{ s.descripcion }}</p>
              </div>
            </li>
          </ol>
        </EstadoPeticion>
      </div>
    </div>
  </section>

  <!-- 3. Maquinaria -->
  <section class="seccion seccion--gris" aria-labelledby="maquinaria-titulo">
    <div class="contenedor">
      <span class="antetitulo">Equipo de trabajo</span>
      <h2 id="maquinaria-titulo" class="titulo-seccion">Maquinaria</h2>
      <EstadoPeticion
        :cargando="maquinas.cargando.value"
        :error="maquinas.error.value"
        :vacio="grupos.length === 0"
        texto-cargando="Cargando maquinaria…"
        @reintentar="maquinas.ejecutar()"
      >
        <ul class="maquinaria">
          <li v-for="g in grupos" :key="g.tipo" class="maquina">
            <img v-if="g.foto" :src="g.foto.src" :alt="g.foto.alt" loading="lazy" class="maquina__foto" />
            <div v-else class="maquina__foto maquina__sin-foto">
              <span>Fotografía próximamente</span>
            </div>
            <div class="maquina__info">
              <h3>{{ g.tipo }}</h3>
              <p>{{ g.detalle }}</p>
            </div>
          </li>
        </ul>
      </EstadoPeticion>
      <RouterLink to="/maquinaria" class="btn btn--oscuro enlace-mas">Ver toda la maquinaria</RouterLink>
    </div>
  </section>

  <!-- 4. Transporte -->
  <section class="transporte seccion--oscura" aria-labelledby="transporte-titulo">
    <img
      src="/img/oruga-sobre-remolque.jpg"
      alt="Oruga cargada sobre un remolque cama baja en una calle de tierra"
      class="transporte__foto"
      loading="lazy"
    />
    <div class="transporte__texto">
      <span class="antetitulo">Orugas y Transporte</span>
      <h2 id="transporte-titulo">Llevamos la maquinaria hasta su obra</h2>
      <p>
        Trasladamos nuestros equipos en remolque hasta el lugar del trabajo.
      </p>
    </div>
  </section>

  <!-- 5. Proyectos destacados: solo aparece cuando hay proyectos reales registrados -->
  <section
    v-if="proyectos.datos.value.length"
    class="seccion"
    aria-labelledby="proyectos-titulo"
  >
    <div class="contenedor">
      <span class="antetitulo">Trabajos realizados</span>
      <h2 id="proyectos-titulo" class="titulo-seccion">Proyectos destacados</h2>
      <ul class="proyectos">
        <li v-for="p in proyectos.datos.value" :key="p.id">
          <ProjectCard :proyecto="p" />
        </li>
      </ul>
      <RouterLink to="/proyectos" class="btn btn--oscuro enlace-mas">Ver todos los proyectos</RouterLink>
    </div>
  </section>

  <!-- 6. Información de contacto -->
  <section class="seccion seccion--gris" aria-labelledby="contacto-titulo">
    <div class="contenedor">
      <span class="antetitulo">Contacto directo</span>
      <h2 id="contacto-titulo" class="titulo-seccion">Hablemos</h2>
      <div class="contacto">
        <div class="contacto__bloque">
          <h3>Llámenos</h3>
          <a v-for="t in empresa.telefonos" :key="t" :href="enlaceTelefono(t)" class="contacto__tel">{{ t }}</a>
        </div>
        <div class="contacto__bloque">
          <h3>WhatsApp</h3>
          <BotonWhatsApp :numero="empresa.whatsapp[0]" texto="Escribir por WhatsApp" />
        </div>
        <div class="contacto__bloque">
          <h3>Visítenos</h3>
          <p>{{ empresa.direccion }}</p>
          <RouterLink to="/contacto" class="contacto__mas">Ver todos los datos de contacto</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. Llamado a la acción (texto oscuro sobre amarillo) -->
  <section id="cotizar" class="seccion seccion--amarilla" aria-labelledby="cta-titulo">
    <div class="contenedor cta">
      <div>
        <h2 id="cta-titulo">¿Tiene un terreno que preparar?</h2>
        <p>Cuéntenos qué necesita y le enviamos una cotización.</p>
      </div>
      <RouterLink to="/cotizar" class="btn btn--oscuro">Solicitar cotización</RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* ---------- Portada ---------- */
.portada {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: min(82vh, 680px);
  padding-block: var(--esp-6) calc(var(--esp-6) + 14px);
  /* Si la foto no carga se ve el color sólido de fondo */
  background-color: var(--c-tinta);
  background-image: url('/img/obra-nivelacion.jpg');
  background-size: cover;
  background-position: center 60%;
}

/* Capa oscura plana (sin degradado) para asegurar contraste del texto */
.portada::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(18, 24, 31, 0.62);
}

.portada__contenido {
  position: relative;
}

.portada h1 {
  max-width: 13ch;
}

.portada__texto {
  max-width: 44ch;
  font-size: 1.25rem;
  color: var(--c-gris);
}

.portada__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--esp-2);
  margin-top: var(--esp-4);
}

/* ---------- Servicios ---------- */
.servicios {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--esp-5);
  align-items: start;
}

.servicios__foto {
  margin: 0;
  position: relative;
}

.servicios__foto img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

/* Bloque amarillo desplazado detrás de la foto */
.servicios__foto::before {
  content: '';
  position: absolute;
  inset: 18px -18px -18px 18px;
  background: var(--c-amarillo);
  z-index: -1;
}

.servicios__foto {
  isolation: isolate;
}

.servicios__intro {
  color: var(--c-acero);
  margin-top: var(--esp-3);
}

.servicios__lista {
  margin-top: var(--esp-3);
  border-top: 2px solid var(--c-tinta);
}

.servicio {
  display: flex;
  gap: var(--esp-3);
  padding-block: var(--esp-2);
  border-bottom: 1px solid var(--c-borde);
}

.servicio h3 {
  margin-bottom: 0.25rem;
  font-size: 1.375rem;
}

.servicio p {
  margin: 0;
  color: var(--c-acero);
}

.servicio__numero {
  flex: 0 0 2.2rem; /* ancho fijo: así todos los títulos quedan alineados */
  font-variant-numeric: tabular-nums;
  font-family: var(--f-titulos);
  font-size: 1.375rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--c-acero);
}

@media (min-width: 900px) {
  .servicios {
    grid-template-columns: 5fr 6fr;
    gap: var(--esp-6);
  }

  .servicios__foto {
    position: sticky;
    top: var(--esp-4);
  }

  .servicios__foto img {
    aspect-ratio: 4 / 5;
  }
}

/* ---------- Maquinaria ---------- */
.maquinaria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-4);
}

.maquina {
  background: var(--c-blanco);
  border-bottom: 6px solid var(--c-amarillo);
}

.maquina__foto {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center 40%;
}

/* Espacio para la foto cuando aún no hay una real del equipo */
.maquina__sin-foto {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-tinta);
  color: var(--c-gris);
  font-family: var(--f-titulos);
  font-size: 1.125rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-bottom: 14px solid var(--c-amarillo);
}

/* ---------- Proyectos destacados ---------- */
.proyectos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-4);
}

/* ---------- Contacto ---------- */
.contacto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-4);
}

.contacto__bloque {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--esp-1);
  padding: var(--esp-3);
  background: var(--c-blanco);
  border-top: 4px solid var(--c-tinta);
}

.contacto__bloque h3 {
  margin: 0 0 var(--esp-1);
}

.contacto__bloque p {
  margin: 0;
  color: var(--c-acero);
}

.contacto__tel {
  font-family: var(--f-titulos);
  font-size: 1.75rem;
  font-weight: 700;
  text-decoration: none;
  border-bottom: 3px solid var(--c-amarillo);
}

.contacto__mas {
  margin-top: auto;
  font-weight: 600;
}

.enlace-mas {
  margin-top: var(--esp-4);
}

.maquina__info {
  padding: var(--esp-3);
}

.maquina__info h3 {
  margin-bottom: 0.25rem;
  font-size: 1.75rem;
}

.maquina__info p {
  margin: 0;
  color: var(--c-acero);
}

/* ---------- Transporte ---------- */
.transporte {
  display: grid;
  grid-template-columns: 1fr;
}

.transporte__foto {
  width: 100%;
  height: 100%;
  min-height: 320px;
  max-height: 520px;
  object-fit: cover;
  object-position: center 45%;
}

.transporte__texto {
  align-self: center;
  padding: var(--esp-5) var(--esp-3);
  max-width: 560px;
}

.transporte__texto p {
  color: var(--c-gris);
  font-size: 1.125rem;
}

@media (min-width: 900px) {
  .transporte {
    grid-template-columns: 1fr 1fr;
  }

  .transporte__texto {
    padding: var(--esp-6);
  }
}

/* ---------- Llamado a la acción ---------- */
.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--esp-3);
}

.cta h2,
.cta p {
  margin-bottom: var(--esp-1);
}

@media (max-width: 600px) {
  .portada {
    min-height: min(74vh, 600px);
    padding-block: var(--esp-5) calc(var(--esp-5) + 14px);
  }

  .portada__acciones .btn,
  .cta .btn {
    width: 100%;
  }
}
</style>
