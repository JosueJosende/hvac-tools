import { $, format, ohmiosATemperatura, temperaturaAOhmios } from './utils.js'

let beta = 3435
let resistenciaNominal = 10000
let calc = 'ohms' // ohms, temp
let probe = '10k'

// Declaramos las variables que vamos a utilizar
// dentro del ambito global del módulo, para poder
// acceder a ellas desde cualquier función.
const titleOhmsTemp = $('.title-temp2ohms')
const titleProbe = $('select-probe-temp')

const titleInput = $('.title-input')
const inputTempOhms = $('.input-temp-ohms')
const result = $('.resultado-temp-ohms')

const typeProbe = $('.type-probe')

export const calcTempOhms = (input) => {
  const { target } = input
  const { value } = target

  console.log(calc)

  if (calc === 'ohms') {
    result.textContent = temperaturaAOhmios(resistenciaNominal, value, beta) + ' kΩ'
  } else {
    result.textContent = ohmiosATemperatura(resistenciaNominal, value, beta) + ' ºC'
  }
}

// Función para seleccionar la unidad de medida que
// queremos transformar.
export const selectTempOhms = (element) => {
  const { target } = element
  const { checked } = target

  if (checked) {
    titleOhmsTemp.textContent = 'kΩ → Temperatura'
    titleInput.textContent = 'kiloohmios (kΩ)'
    inputTempOhms.value = 10.0
    calc = 'temp'
  } else {
    titleOhmsTemp.textContent = 'Temperatura → kΩ'
    titleInput.textContent = 'Temperatura'
    inputTempOhms.value = 25.0
    calc = 'ohms'
  }

  // llamar a funcion segun el tipo de calculo
  if (calc === 'ohms') {
    result.textContent = temperaturaAOhmios(resistenciaNominal, inputTempOhms.value, beta) + ' kΩ'
  } else {
    result.textContent = ohmiosATemperatura(resistenciaNominal, inputTempOhms.value, beta) + ' ºC'
  }
}

export const selectProbeTemp = () => {
  if (probe === '10k') {
    beta = 3977
    resistenciaNominal = 50000
    typeProbe.textContent = 'NTC 50K@25ºC / β 3977'
    probe = '50k'
  } else if (probe === '50k') {
    beta = 3435
    resistenciaNominal = 10000
    typeProbe.textContent = 'NTC 10K@25ºC / β 3435'
    probe = '10k'
  }

  if (calc === 'ohms') {
    result.textContent = temperaturaAOhmios(resistenciaNominal, inputTempOhms.value, beta) + ' kΩ'
  } else {
    result.textContent = ohmiosATemperatura(resistenciaNominal, inputTempOhms.value, beta) + ' ºC'
  }
}
