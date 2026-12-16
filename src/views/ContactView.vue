<script setup>
import PageHeader from '../components/PageHeader.vue'
import BotonWhatsApp from '../components/BotonWhatsApp.vue'
import { empresa, enlaceTelefono, enlaceMapa } from '../data/empresa'
</script>

<template>
  <PageHeader
    antetitulo="Hablemos"
    titulo="Contacto"
    texto="Llámenos o escríbanos por WhatsApp. También puede enviarnos su solicitud de cotización."
  />

  <section class="seccion" aria-label="Datos de contacto">
    <div class="contenedor grilla">
      <!-- WhatsApp -->
      <article class="tarjeta-contacto tarjeta-contacto--destacada">
        <h2>WhatsApp</h2>
        <p>Respuesta directa desde su celular.</p>
        <div class="botones">
          <BotonWhatsApp
            v-for="n in empresa.whatsapp"
            :key="n"
            :numero="n"
            :texto="n"
          />
        </div>
      </article>

      <!-- Teléfonos -->
      <article class="tarjeta-contacto">
        <h2>Teléfonos</h2>
        <ul class="lista">
          <li v-for="t in empresa.telefonos" :key="t">
            <a :href="enlaceTelefono(t)" class="enlace-grande">{{ t }}</a>
          </li>
        </ul>
      </article>

      <!-- Correo -->
      <article class="tarjeta-contacto">
        <h2>Correo electrónico</h2>
        <a :href="`mailto:${empresa.correo}`" class="enlace-grande correo">{{ empresa.correo }}</a>
      </article>

      <!-- Dirección -->
      <article class="tarjeta-contacto">
        <h2>Dirección</h2>
        <address>
          {{ empresa.direccion }}<br />
          Santa Cruz, Bolivia
        </address>
        <a :href="enlaceMapa" target="_blank" rel="noopener noreferrer" class="btn btn--oscuro btn--chico">
          Ver en Google Maps
          <span class="sr-only">(se abre en una pestaña nueva)</span>
        </a>
      </article>
    </div>
  </section>

  <section class="seccion seccion--amarilla" aria-labelledby="contacto-cta">
    <div class="contenedor cta">
      <div>
        <h2 id="contacto-cta">¿Prefiere detallar su trabajo por escrito?</h2>
        <p>Complete el formulario y le respondemos con una cotización.</p>
      </div>
      <RouterLink to="/cotizar" class="btn btn--oscuro">Solicitar cotización</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--esp-3);
}

.tarjeta-contacto {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--esp-2);
  padding: var(--esp-4) var(--esp-3);
  background: var(--c-gris);
  border-top: 6px solid var(--c-tinta);
}

.tarjeta-contacto--destacada {
  border-top-color: #25D366;
}

.tarjeta-contacto h2 {
  margin: 0;
  font-size: 1.75rem;
}

.tarjeta-contacto p,
.tarjeta-contacto address {
  margin: 0;
  font-style: normal;
  color: var(--c-acero);
  font-size: 1.125rem;
}

.botones {
  display: grid;
  gap: var(--esp-1);
  width: 100%;
}

.lista {
  display: grid;
  gap: var(--esp-1);
}

.enlace-grande {
  font-family: var(--f-titulos);
  font-size: 1.75rem;
  font-weight: 700;
  text-decoration: none;
  border-bottom: 3px solid var(--c-amarillo);
}

.enlace-grande:hover {
  border-bottom-color: var(--c-tinta);
}

.correo {
  font-size: 1.25rem;
  word-break: break-all;
}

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
</style>
