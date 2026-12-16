// Datos fijos de la empresa, en un solo lugar para no repetirlos en cada componente.
// ⚠ PENDIENTE: teléfonos, correo y dirección salen de la tarjeta empresarial
// y deben VERIFICARSE con la empresa antes de publicar el sitio (etapa 9).

export const empresa = {
  nombre: 'PRESIV S.R.L.',
  nombreCompleto: 'PRESIV S.R.L. – Prestación de Servicios de Orugas y Transporte',
  ubicacion: 'San Ignacio de Velasco, Santa Cruz, Bolivia',
  direccion: 'Calle Rudecindo Mendia, barrio 27 de Mayo, San Ignacio de Velasco',
  telefonos: ['76076182', '76388384'],
  correo: 'welingtonpcj@hotmail.com',
}

// Enlaces del menú público (los usan Navbar y Footer)
export const enlacesMenu = [
  { nombre: 'Inicio', ruta: '/' },
  { nombre: 'Nosotros', ruta: '/nosotros' },
  { nombre: 'Servicios', ruta: '/servicios' },
  { nombre: 'Maquinaria', ruta: '/maquinaria' },
  { nombre: 'Proyectos', ruta: '/proyectos' },
  { nombre: 'Contacto', ruta: '/contacto' },
]
