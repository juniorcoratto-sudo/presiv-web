<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import LogoPresiv from './LogoPresiv.vue'
import { enlacesMenu } from '../data/empresa'

const route = useRoute()
const menuAbierto = ref(false)

function alternarMenu() {
  menuAbierto.value = !menuAbierto.value
}

// Cerrar el menú móvil al cambiar de página
watch(() => route.fullPath, () => {
  menuAbierto.value = false
})

// Cerrar el menú con la tecla Escape
function alPresionarTecla(e) {
  if (e.key === 'Escape') menuAbierto.value = false
}
onMounted(() => document.addEventListener('keydown', alPresionarTecla))
onBeforeUnmount(() => document.removeEventListener('keydown', alPresionarTecla))
</script>

<template>
  <header class="navbar">
    <div class="contenedor navbar__interior">
      <RouterLink to="/" class="navbar__logo" aria-label="PRESIV S.R.L., ir al inicio">
        <LogoPresiv variant="oscuro" :width="132" />
      </RouterLink>

      <button
        type="button"
        class="navbar__boton"
        :aria-expanded="menuAbierto"
        aria-controls="menu-principal"
        @click="alternarMenu"
      >
        <span class="sr-only">{{ menuAbierto ? 'Cerrar menú' : 'Abrir menú' }}</span>
        <span class="hamburguesa" :class="{ 'hamburguesa--abierta': menuAbierto }" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
      </button>

      <nav
        id="menu-principal"
        class="navbar__menu"
        :class="{ 'navbar__menu--abierto': menuAbierto }"
        aria-label="Menú principal"
      >
        <ul class="navbar__lista">
          <li v-for="enlace in enlacesMenu" :key="enlace.ruta">
            <RouterLink :to="enlace.ruta" class="navbar__enlace">{{ enlace.nombre }}</RouterLink>
          </li>
        </ul>
        <RouterLink to="/cotizar" class="btn btn--primario navbar__cta">Cotizar</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--c-blanco);
  border-bottom: 1px solid var(--c-borde);
}

.navbar__interior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--esp-3);
  min-height: 76px;
}

.navbar__logo {
  display: block;
  flex: 0 0 auto;
}

/* ---------- Enlaces ---------- */
.navbar__menu {
  display: flex;
  align-items: center;
  gap: var(--esp-3);
}

.navbar__lista {
  display: flex;
  gap: var(--esp-1);
}

.navbar__enlace {
  position: relative;
  display: block;
  padding: 0.5rem 0.6rem;
  font-family: var(--f-titulos);
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--c-acero);
  transition: color 0.15s;
}

.navbar__enlace:hover {
  color: var(--c-tinta);
}

/* Página actual: RouterLink pone aria-current="page" en el enlace exacto */
.navbar__enlace[aria-current='page'] {
  color: var(--c-tinta);
}

.navbar__enlace[aria-current='page']::after {
  content: '';
  position: absolute;
  left: 0.6rem;
  right: 0.6rem;
  bottom: 0;
  height: 4px;
  background: var(--c-amarillo);
}

.navbar__cta {
  min-height: 44px;
  padding-inline: 1.25rem;
}

/* ---------- Botón hamburguesa (solo móvil) ---------- */
.navbar__boton {
  display: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 2px solid var(--c-tinta);
  border-radius: var(--radio);
  background: transparent;
  cursor: pointer;
}

.hamburguesa {
  position: relative;
  display: block;
  width: 22px;
  height: 16px;
}

.hamburguesa span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--c-tinta);
  transition: transform 0.2s, opacity 0.2s, top 0.2s;
}

.hamburguesa span:nth-child(1) { top: 0; }
.hamburguesa span:nth-child(2) { top: 6.5px; }
.hamburguesa span:nth-child(3) { top: 13px; }

.hamburguesa--abierta span:nth-child(1) { top: 6.5px; transform: rotate(45deg); }
.hamburguesa--abierta span:nth-child(2) { opacity: 0; }
.hamburguesa--abierta span:nth-child(3) { top: 6.5px; transform: rotate(-45deg); }

@media (max-width: 1024px) {
  .navbar__boton {
    display: inline-flex;
  }

  .navbar__menu {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: var(--esp-2);
    padding: var(--esp-2) var(--esp-3) var(--esp-3);
    background: var(--c-blanco);
    border-bottom: 4px solid var(--c-amarillo);
  }

  .navbar__menu--abierto {
    display: flex;
  }

  .navbar__lista {
    flex-direction: column;
    gap: 0;
  }

  .navbar__enlace {
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--c-borde);
    font-size: 1.25rem;
  }

  .navbar__enlace[aria-current='page']::after {
    left: 0;
    right: auto;
    top: 0.85rem;
    bottom: 0.85rem;
    width: 4px;
    height: auto;
  }

  .navbar__enlace[aria-current='page'] {
    padding-left: var(--esp-2);
  }

  .navbar__cta {
    width: 100%;
  }
}
</style>
