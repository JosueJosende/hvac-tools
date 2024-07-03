import { $, format, calculateAmpsKw } from './utils.js'

// Declaramos las variables que vamos a utilizar
// dentro del ambito global del módulo, para poder
// acceder a ellas desde cualquier función.
const kwAmps = $('.kw-amps')
const pf = $('.pf')
const voltaje = $('.voltaje')

const unidadMedida = $('.select-kw-amps') // false = kW, true = Amps
const titleAmpKw = $('.title-amps-kw')
const textAmpKw = $('.text-amp-kw')

// Función para transformar la potencia en kW en Amperios
// y viceversa.
export const ampsToKw = () => {
  // Validamos que los campos no estén vacíos
  // si lo están, establecemos un borde rojo
  if (!kwAmps.value) {
    kwAmps.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  if (!voltaje.value) {
    voltaje.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  if (!pf.value) {
    pf.style.border = '1px solid red'
    throw new Error('Los parámetros deben ser números válidos')
  }

  // Si los campos no están vacíos, reestablecemos
  // el borde a transparente para que no se vea
  kwAmps.style.border = '1px solid transparent'
  pf.style.border = '1px solid transparent'
  voltaje.style.border = '1px solid transparent'

  // Llamamos a la función calculateAmpsKw que se
  // encarga de realizar el cálculo.
  const { corriente, potenciaKW } = calculateAmpsKw(unidadMedida.checked, kwAmps.value, pf.value, voltaje.value)

  // Mostramos el resultado en el DOM
  if (unidadMedida.checked) {
    $('.valor-amperaje').textContent = format(corriente, 2) + ' A'
  } else {
    $('.valor-amperaje').textContent = format(potenciaKW, 2) + ' kW'
  }
}

// Función para seleccionar la unidad de medida que
// queremos transformar.
export const selectKwAmps = (element) => {
  const { target } = element
  const { checked } = target

  kwAmps.value = null
  pf.value = null
  voltaje.value = null

  if (checked) {
    titleAmpKw.textContent = 'Calculo kW -> Amps'
    kwAmps.placeholder = 'Kilovatios'
    textAmpKw.textContent = 'Amperaje'
    $('.valor-amperaje').textContent = '0,00 A'
  } else {
    titleAmpKw.textContent = 'Calculo Amps -> kW'
    textAmpKw.textContent = 'Kilovatios'
    kwAmps.placeholder = 'Amperaje'
    $('.valor-amperaje').textContent = '0,00 kW'
  }
}
