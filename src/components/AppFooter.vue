<script setup>
import LogoPresiv from './LogoPresiv.vue'
import { empresa, enlacesMenu, enlaceTelefono, enlaceWhatsApp } from '../data/empresa'

const anio = new Date().getFullYear()

const servicios = [
  'Desmontes',
  'Romplaneo y nivelación',
  'Movimiento de tierras',
  'Apertura de caminos',
  'Limpieza de terrenos',
  'Preparación de terrenos agrícolas',
]
</script>

<template>
  <footer class="footer seccion--oscura">
    <div class="huella-oruga" aria-hidden="true"></div>

    <div class="contenedor footer__columnas">
      <div class="footer__marca">
        <LogoPresiv variant="claro" :width="170" />
        <p>Prestación de servicios de orugas y transporte en {{ empresa.ubicacion }}.</p>
      </div>

      <nav aria-labelledby="footer-paginas">
        <h2 id="footer-paginas" class="footer__titulo">Páginas</h2>
        <ul class="footer__lista">
          <li v-for="enlace in enlacesMenu" :key="enlace.ruta">
            <RouterLink :to="enlace.ruta">{{ enlace.nombre }}</RouterLink>
          </li>
          <li><RouterLink to="/cotizar">Solicitar cotización</RouterLink></li>
        </ul>
      </nav>

      <div>
        <h2 class="footer__titulo">Servicios</h2>
        <ul class="footer__lista">
          <li v-for="s in servicios" :key="s">{{ s }}</li>
        </ul>
      </div>

      <div>
        <h2 class="footer__titulo">Contacto</h2>
        <ul class="footer__lista">
          <li v-for="tel in empresa.telefonos" :key="tel">
            <a :href="enlaceTelefono(tel)">Tel. {{ tel }}</a>
            · <a :href="enlaceWhatsApp(tel)" target="_blank" rel="noopener noreferrer">WhatsApp<span class="sr-only"> al {{ tel }} (se abre en una pestaña nueva)</span></a>
          </li>
          <li><a :href="`mailto:${empresa.correo}`" class="footer__correo">{{ empresa.correo }}</a></li>
          <li>{{ empresa.direccion }}</li>
        </ul>
      </div>
    </div>

    <div class="contenedor footer__pie">
      <p>© {{ anio }} {{ empresa.nombre }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding-top: calc(var(--esp-6) + 14px);
}

.footer .huella-oruga {
  top: 0;
  bottom: auto;
}

.footer__columnas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--esp-5) var(--esp-4);
  padding-bottom: var(--esp-5);
}

.footer__marca p {
  margin-top: var(--esp-3);
  max-width: 32ch;
  color: #C9CED4;
}

.footer__titulo {
  margin-bottom: var(--esp-2);
  font-size: 1.125rem;
  letter-spacing: 0.1em;
  color: var(--c-amarillo);
}

.footer__lista {
  display: grid;
  gap: 0.6rem;
  color: #C9CED4;
}

.footer__lista a {
  color: var(--c-blanco);
  text-decoration: none;
}

.footer__lista a:hover {
  text-decoration: underline;
}

.footer__correo {
  word-break: break-all;
}

.footer__pie {
  padding-block: var(--esp-3);
  border-top: 1px solid #2B3540;
  font-size: 0.9375rem;
  color: #C9CED4;
}

.footer__pie p {
  margin: 0;
}

/* Espacio extra para que el botón flotante de WhatsApp no tape el pie */
@media (max-width: 700px) {
  .footer__pie {
    padding-bottom: 96px;
  }
}

@media (min-width: 1000px) {
  .footer__columnas {
    grid-template-columns: 1.4fr 1fr 1.2fr 1.3fr;
  }
}
</style>
