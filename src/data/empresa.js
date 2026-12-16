// Datos fijos de la empresa, en un solo lugar para no repetirlos en cada componente.
// ⚠ PENDIENTE: teléfonos, correo y dirección salen de la tarjeta empresarial
// y deben VERIFICARSE con la empresa antes de publicar el sitio (etapa 9).

export const empresa = {
  nombre: 'PRESIV S.R.L.',
  nombreCompleto: 'PRESIV S.R.L. – Prestación de Servicios de Orugas y Transporte',
  ubicacion: 'San Ignacio de Velasco, Santa Cruz, Bolivia',
  direccion: 'Calle Rudecindo Mendia, barrio 27 de Mayo, San Ignacio de Velasco',
  telefonos: ['76076182', '76388384'],
  // Ambos números tienen WhatsApp (confirmado por la empresa)
  whatsapp: ['76076182', '76388384'],
  correo: 'welingtonpcj@hotmail.com',
}

// Código de país de Bolivia para enlaces tel: y WhatsApp
const CODIGO_PAIS = '591'

export function enlaceTelefono(numero) {
  return `tel:+${CODIGO_PAIS}${numero}`
}

// Abre WhatsApp con un mensaje inicial ya escrito
export function enlaceWhatsApp(numero, mensaje = 'Hola PRESIV, quisiera información sobre sus servicios.') {
  return `https://wa.me/${CODIGO_PAIS}${numero}?text=${encodeURIComponent(mensaje)}`
}

// Búsqueda de la dirección en Google Maps (sin incrustar un mapa: carga más rápido)
export const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Calle Rudecindo Mendia, San Ignacio de Velasco, Bolivia',
)}`

// Enlaces del menú público (los usan Navbar y Footer)
export const enlacesMenu = [
  { nombre: 'Inicio', ruta: '/' },
  { nombre: 'Nosotros', ruta: '/nosotros' },
  { nombre: 'Servicios', ruta: '/servicios' },
  { nombre: 'Maquinaria', ruta: '/maquinaria' },
  { nombre: 'Proyectos', ruta: '/proyectos' },
  { nombre: 'Contacto', ruta: '/contacto' },
]
