// Selector de elementos del DOM
export const $ = (el) => document.querySelector(el)
export const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector))

import { holidays } from './holidays.js'
import { api, getConfigLocalStorage } from '../services/api.js'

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

export const viewCalendar = async () => {
  const localStorage = await getConfigLocalStorage()

  if (localStorage.vacaciones && localStorage.worker !== '') {
    const calendar = await api(`/api/holidays/${localStorage.worker}`, 'get')

    if (calendar) {
      const { vacaciones, exceso, calendario } = calendar
      holidays({ vacaciones, exceso, calendario })
    }
  }
}

export const tankCalcTemp = (deltaT, volumen, potencia) => {
  const densidadCalorifica = 4.184 / 60
  const volDelPot = (volumen * deltaT) / potencia
  const minutes = volDelPot * densidadCalorifica

  const hours = Math.floor(minutes / 60)
  const minutesRemaining = minutes % 60

  return { minutesRemaining, hours }
}

export const ohmiosATemperatura = (resistencia, value = 10, beta) => {
  const T0 = 298.15; // Temperatura nominal en Kelvin (25°C)

  // Cálculo de la temperatura usando la ecuación de Steinhart-Hart simplificada
  const steinhart = Math.log((Number(value) * 1000) / resistencia) / beta + 1 / T0;
  const temperaturaCelsius = (1 / steinhart) - 273.15;

  return temperaturaCelsius.toFixed(1);
}

export const temperaturaAOhmios = (resistencia, value = 25, beta) => {  

  const T0 = 298.15; // Temperatura nominal en Kelvin

  const temperaturaKelvin = Number(value) + 273.15;
  const ohomios = resistencia * Math.exp(beta * (1/temperaturaKelvin - 1/T0));

  return (ohomios / 1000).toFixed(1);
}