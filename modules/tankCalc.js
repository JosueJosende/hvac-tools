import { $, format, tankCalcTemp } from './utils.js'

export const tankCalc = () => {
  const deltaT = $('.delta-t-tank')
  const volumen = $('.litros-tank')
  const potencia = $('.potencia-tank')

  const viewResult = $('.tank-result')

  if (!deltaT.value) {
    deltaT.style.border = '1px solid red'
    return
  }

  if (!volumen.value) {
    volumen.style.border = '1px solid red'
    return
  }

  if (!potencia.value) {
    potencia.style.border = '1px solid red'
    return
  }

  deltaT.style.border = '1px solid transparent'
  volumen.style.border = '1px solid transparent'
  potencia.style.border = '1px solid transparent'

  const { minutesRemaining, hours } = tankCalcTemp(deltaT.value, volumen.value, potencia.value)

  viewResult.innerHTML = `
    <div>
    <div style="font-size: 1.4rem; font-weight: 600; line-height: 130%">${hours} horas</div>
    <div style="font-size: 1.4rem; font-weight: 600; line-height: 130%">${minutesRemaining.toFixed(0)} min.</div>
    </div>
  `
}
