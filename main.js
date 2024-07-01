import { $ } from './modules/utils.js'
import { potenciaFrigorifica } from './modules/potenciaFrigorifica.js'
import { ampsToKw, selectKwAmps } from './modules/ampsToKw.js'
import { search } from './modules/buscador.js'
// const $ = (el) => document.querySelector(el)
//const format = (n, decimals) => String(n.toFixed(decimals).replace('.', ','))

/* const deltaT = $('.delta-t')
const m3 = $('.m3')
const kwConsumidos = $('.potencia-consumida')

const kwCalculados = $('.valor-potencia-frigorifica')
const errCop = $('.valor-cop-err') */

$('.calcular-potencia-frigorifica').addEventListener('click', () => potenciaFrigorifica())

/* if (!deltaT.value) {
    deltaT.style.border = '1px solid red'
    return
  }

  if (!m3.value) {
    m3.style.border = '1px solid red'
    return
  }

  deltaT.style.border = '1px solid transparent'
  m3.style.border = '1px solid transparent'

  const potencia = m3.value * deltaT.value * 0.86
  kwCalculados.textContent = format(potencia, 2) + ' kW'

  if (kwConsumidos.value) {
    const cop = potencia / kwConsumidos.value
    errCop.textContent = format(cop, 2) + ' k'
  } */
//})

/* const kwAmps = $('.kw-amps')
const pf = $('.pf')
const voltaje = $('.voltaje')

const unidadMedida = $('.select-kw-amps') // false = kW, true = Amps
const titleAmpKw = $('.title-amps-kw')
const textAmpKw = $('.text-amp-kw') */

$('.calcular-amps').addEventListener('click', () => ampsToKw())
/* e.preventDefault()

  if (!kwAmps.value) {
    kw.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  if (!pf.value) {
    pf.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  if (!voltaje.value) {
    voltaje.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  kwAmps.style.border = '1px solid transparent'
  pf.style.border = '1px solid transparent'
  voltaje.style.border = '1px solid transparent'

  if (unidadMedida.checked) {
    const corriente = (kwAmps.value * 1000) / (Math.sqrt(3) * voltaje.value * pf.value)
    $('.valor-amperaje').textContent = format(corriente, 2) + ' A'
    return
  } else {
    const potenciaActiva = Math.sqrt(3) * voltaje.value * kwAmps.value * pf.value
    const potenciaKW = potenciaActiva / 1000
    $('.valor-amperaje').textContent = format(potenciaKW, 2) + ' kW'
  } */
/* // Calcular potencia activa
  const potenciaActiva = Math.sqrt(3) * voltaje * corriente * pf
  // Convertir a kilovatios
  const potenciaKW = potenciaActiva / 1000

  // Calcular corriente
  const corriente = (kw * 1000) / (Math.sqrt(3) * voltaje * pf)

  $('.valor-amperaje').textContent = format(potenciaKW, 2) + ' A' */
//})

$('.select-kw-amps').addEventListener('click', (e) => selectKwAmps(e))
/* const status = e.target.checked

  kwAmps.value = null
  pf.value = null
  voltaje.value = null

  if (status) {
    titleAmpKw.textContent = 'Calculo kW -> Amps'
    kwAmps.placeholder = 'Kilovatios'
    textAmpKw.textContent = 'Amperaje'
    $('.valor-amperaje').textContent = '0,00 A'
  } else {
    titleAmpKw.textContent = 'Calculo Amps -> kW'
    textAmpKw.textContent = 'Kilovatios'
    kwAmps.placeholder = 'Amperaje'
    $('.valor-amperaje').textContent = '0,00 kW'
  } */
/* if (value === 'kw') {
    kwAmps.textContent = 'kW'
  } else {
    kwAmps.textContent = 'A'
  } */
//})

$('.search').addEventListener('keydown', (event) => search(event))
