// Normaliza un texto para comparar en búsquedas:
// minúsculas y sin tildes, así "nivelacion" encuentra "Nivelación".
export function normalizar(texto = '') {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

// true si alguno de los campos contiene el texto buscado
export function coincide(busqueda, ...campos) {
  const b = normalizar(busqueda)
  if (!b) return true
  return campos.some((c) => normalizar(c).includes(b))
}
