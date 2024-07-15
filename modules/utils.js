// Selector de elementos del DOM
export const $ = (el) => document.querySelector(el)
export const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector))

// Formateo de números
export const format = (n, decimals) => String(n.toFixed(decimals).replace('.', ','))

// Función para calcular la potencia frigorífica y eficiencia
export const calcCooligPower = (deltaT, m3h, kw) => {
  let potencia = 0
  let err = 0

  potencia = (m3h * deltaT) / 0.86
  kw ? (err = potencia / kw) : (err = 0)

  return { potencia, err }
}

// Función para calcular la potencia en kW en Amperios
// y viceversa.
export const calculateAmpsKw = (unidadMedida, kwAmps, pf, voltaje) => {
  let corriente = 0
  let potenciaActiva = 0
  let potenciaKW = 0

  if (unidadMedida) {
    corriente = (kwAmps * 1000) / (Math.sqrt(3) * voltaje * pf)
  } else {
    potenciaActiva = Math.sqrt(3) * voltaje * kwAmps * pf
    potenciaKW = potenciaActiva / 1000
  }

  return { corriente, potenciaKW }
}
