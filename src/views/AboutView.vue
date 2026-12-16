<script setup>
import PageHeader from '../components/PageHeader.vue'

const actividades = [
  'Desmontes',
  'Romplaneo y nivelación de terrenos',
  'Movimiento de tierras',
  'Apertura de caminos',
  'Limpieza de terrenos',
  'Preparación de terrenos agrícolas',
  'Traslado de maquinaria en remolque',
]

const clientes = [
  'Productores agrícolas',
  'Propietarios de terrenos',
  'Empresas constructoras',
  'Personas particulares',
]

// PROPUESTA: valores sugeridos, sujetos a aprobación de la empresa.
const valores = [
  { nombre: 'Responsabilidad', texto: 'Cumplir lo acordado con cada cliente, en plazo y en calidad.' },
  { nombre: 'Seguridad', texto: 'Trabajar cuidando a las personas, el terreno y los equipos.' },
  { nombre: 'Honestidad', texto: 'Cotizaciones claras y trato directo, sin sorpresas.' },
  { nombre: 'Compromiso', texto: 'Hacer cada trabajo como si el terreno fuera propio.' },
]
</script>

<template>
  <PageHeader
    antetitulo="PRESIV S.R.L."
    titulo="Nosotros"
    texto="Prestación de servicios de orugas y transporte en San Ignacio de Velasco, Santa Cruz, Bolivia."
    imagen="/img/oruga-sobre-remolque.jpg"
  />

  <!-- Presentación -->
  <section class="seccion" aria-labelledby="quienes-titulo">
    <div class="contenedor presentacion">
      <div>
        <span class="antetitulo">Quiénes somos</span>
        <h2 id="quienes-titulo" class="titulo-seccion">Una empresa familiar de maquinaria pesada</h2>
        <p class="presentacion__lead">
          PRESIV S.R.L. es una empresa familiar de San Ignacio de Velasco dedicada a la
          prestación de servicios con maquinaria pesada: orugas, tractor e implementos
          para desmontar, nivelar y preparar terrenos.
        </p>
        <p>
          Contamos con equipos propios y con remolque para trasladarlos hasta el lugar del
          trabajo.
        </p>
      </div>
      <figure class="presentacion__foto">
        <img
          src="/img/oruga-sobre-remolque.jpg"
          alt="Oruga de PRESIV cargada sobre el remolque, lista para su traslado"
          loading="lazy"
        />
      </figure>
    </div>
  </section>

  <!-- Actividad empresarial -->
  <section class="seccion seccion--gris" aria-labelledby="actividad-titulo">
    <div class="contenedor columnas">
      <div>
        <span class="antetitulo">Actividad empresarial</span>
        <h2 id="actividad-titulo" class="titulo-seccion">Qué hacemos</h2>
        <ul class="lista-marcada">
          <li v-for="a in actividades" :key="a">{{ a }}</li>
        </ul>
      </div>
      <div>
        <span class="antetitulo">Para quién</span>
        <h2 class="titulo-seccion">Nuestros clientes</h2>
        <ul class="lista-marcada">
          <li v-for="c in clientes" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Misión, visión y valores: propuestas -->
  <section class="seccion seccion--oscura" aria-labelledby="mision-titulo">
    <div class="contenedor">
      <p class="aviso-propuesta">Propuesta sujeta a aprobación de la empresa</p>

      <div class="mision-vision">
        <div>
          <h2 id="mision-titulo">Misión</h2>
          <p>
            Brindar servicios de maquinaria pesada para desmontes, nivelación, movimiento de
            tierras y preparación de terrenos, con trabajo responsable, cumplimiento de
            plazos y trato directo con cada cliente de San Ignacio de Velasco y la región.
          </p>
        </div>
        <div>
          <h2>Visión</h2>
          <p>
            Ser una empresa de referencia en servicios de maquinaria pesada en la
            Chiquitania, reconocida por la confianza de sus clientes y por la calidad de
            sus trabajos.
          </p>
        </div>
      </div>

      <h2 class="valores__titulo">Valores</h2>
      <ul class="valores">
        <li v-for="v in valores" :key="v.nombre">
          <h3>{{ v.nombre }}</h3>
          <p>{{ v.texto }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="seccion seccion--amarilla" aria-labelledby="nosotros-cta">
    <div class="contenedor cta">
      <h2 id="nosotros-cta">Hablemos de su proyecto</h2>
      <RouterLink to="/cotizar" class="btn btn--oscuro">Solicitar cotización</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.presentacion {
  display: grid;
  gap: var(--esp-5);
  align-items: center;
}

.presentacion__lead {
  margin-top: var(--esp-3);
  font-size: 1.25rem;
}

.presentacion__foto {
  margin: 0;
}

.presentacion__foto img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center 40%;
}

.columnas {
  display: grid;
  gap: var(--esp-5);
}

.lista-marcada {
  display: grid;
  gap: 0.75rem;
  margin-top: var(--esp-3);
}

.lista-marcada li {
  position: relative;
  padding-left: 1.75rem;
  font-size: 1.125rem;
}

/* Viñeta: bloque amarillo como una zapata de oruga */
.lista-marcada li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 12px;
  height: 8px;
  background: var(--c-amarillo);
}

.aviso-propuesta {
  display: inline-block;
  margin-bottom: var(--esp-4);
  padding: 0.3rem 0.75rem;
  border: 2px solid var(--c-amarillo);
  color: var(--c-amarillo);
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.mision-vision {
  display: grid;
  gap: var(--esp-4);
}

.mision-vision p,
.valores p {
  color: #C9CED4;
  font-size: 1.125rem;
}

.valores__titulo {
  margin-top: var(--esp-5);
}

.valores {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--esp-3);
}

.valores li {
  padding: var(--esp-3);
  border: 1px solid #2B3540;
  border-top: 4px solid var(--c-amarillo);
}

.valores h3 {
  margin-bottom: var(--esp-1);
}

.valores p {
  margin: 0;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--esp-3);
}

.cta h2 {
  margin: 0;
}

@media (min-width: 900px) {
  .presentacion,
  .columnas,
  .mision-vision {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
