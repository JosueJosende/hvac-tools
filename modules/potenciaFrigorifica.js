import { $, format, calcCooligPower } from './utils.js'

export const potenciaFrigorifica = () => {
  // Guardamos los elementos del DOM en variables
  // para mas tarde poder acceder a sus valores
  // y modificar sus propiedades.
  const deltaT = $('.delta-t')
  const m3 = $('.m3')
  const kwConsumidos = $('.potencia-consumida')

  // Validamos que los campos no estén vacíos
  // si lo están, establecemos un borde rojo
  if (!deltaT.value) {
    deltaT.style.border = '1px solid red'
    return
  }

  if (!m3.value) {
    m3.style.border = '1px solid red'
    return
  }

  // Si los campos no están vacíos, reestablecemos
  // el borde a transparente para que no se vea
  deltaT.style.border = '1px solid transparent'
  m3.style.border = '1px solid transparent'

  // Llamamos a la función calcCooligPower que se
  // encarga de hacer los cálculos necesarios para
  // obtener la potencia frigorífica y la eficiencia
  const { potencia, err } = calcCooligPower(deltaT.value, m3.value, kwConsumidos.value)

  // Mostramos los resultados en el DOM
  $('.valor-potencia-frigorifica').textContent = format(potencia, 2) + ' kW'

  if (kwConsumidos.value) {
    $('.valor-cop-err').textContent = format(err, 2) + ' k'
  }
}
