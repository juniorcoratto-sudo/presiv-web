// Reglas de validación de los formularios (cotización y panel administrativo).
// Cada regla recibe el valor y devuelve un mensaje de error, o '' si está bien.
// Son funciones puras: no dependen de Vue, así se pueden reutilizar y probar.

export function requerido(valor, nombreCampo) {
  return String(valor ?? '').trim() ? '' : `Ingrese ${nombreCampo}.`
}

export function longitudMinima(valor, minimo, nombreCampo) {
  const largo = String(valor ?? '').trim().length
  return largo === 0 || largo >= minimo ? '' : `${nombreCampo} debe tener al menos ${minimo} caracteres.`
}

// Quita espacios, guiones, paréntesis y el prefijo de Bolivia (+591 / 591)
export function normalizarTelefono(valor) {
  return String(valor ?? '')
    .replace(/[\s\-().]/g, '')
    .replace(/^\+?591/, '')
}

// Bolivia: celulares de 8 dígitos (empiezan con 6 o 7) o fijos de 7 dígitos
export function telefonoBoliviano(valor) {
  const numero = normalizarTelefono(valor)
  if (!numero) return ''
  return /^([67]\d{7}|\d{7})$/.test(numero)
    ? ''
    : 'Ingrese un número válido de 7 u 8 dígitos (ej.: 71234567).'
}

// El correo es opcional: solo se valida si se escribió algo
export function correoOpcional(valor) {
  const correo = String(valor ?? '').trim()
  if (!correo) return ''
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)
    ? ''
    : 'Revise el correo electrónico (ej.: nombre@correo.com).'
}

// Números como el "orden" de un servicio: enteros de 0 en adelante (vacío = sin error)
export function enteroNoNegativo(valor, nombreCampo) {
  if (valor === '' || valor === null || valor === undefined) return ''
  const numero = Number(valor)
  return Number.isInteger(numero) && numero >= 0
    ? ''
    : `${nombreCampo} debe ser un número entero (0 o más).`
}

// Devuelve el primer error encontrado entre varias reglas
export function primerError(...errores) {
  return errores.find(Boolean) || ''
}
