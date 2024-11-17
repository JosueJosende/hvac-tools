import { $, viewCalendar } from './modules/utils.js'
import { potenciaFrigorifica } from './modules/potenciaFrigorifica.js'
import { ampsToKw, selectKwAmps } from './modules/ampsToKw.js'
import { selectTempOhms, selectProbeTemp, calcTempOhms } from './modules/tempToOhms.js'
import { tankCalc } from './modules/tankCalc.js'
import { voltsToBar, changeTransducer } from './modules/voltsToBar.js'
import { search } from './modules/buscador.js'
import { config } from './modules/config.js'
import { currentTheme } from './modules/themeSelector.js'
import { links } from './services/data.js'
import { displayBookmarks } from './modules/bookmarks.js'
import { api } from './services/api.js'

document.addEventListener('DOMContentLoaded', function () {
  // Recuperar bookmarks
  chrome.bookmarks.getTree(function (bookmarkTreeNodes) {
    displayBookmarks(bookmarkTreeNodes)
  })
})

document.documentElement.className = currentTheme

document.addEventListener('DOMContentLoaded', function () {
  // Mostrar "tool" por defecto
  // $('.view-tools').style.display = 'flex'

  // Recuperar links
  links.forEach((link) => {
    const group = document.createElement('div')
    group.style.display = 'flex'
    group.style.flexDirection = 'column'
    group.style.gap = '4px'

    group.innerHTML = `<div>${link.group}</div>`

    link.children.forEach((child) => {
      const img = document.createElement('img')
      img.src = `https://s2.googleusercontent.com/s2/favicons?domain=${child.url}`

      const a = document.createElement('a')
      a.style.display = 'flex'
      a.style.alignItems = 'center'
      a.style.gap = '6px'
      a.href = child.url
      a.textContent = child.title
      a.title = child.info

      if (child.icon) {
        a.prepend(child.icon)
      } else {
        a.prepend(img)
      }
      group.appendChild(a)
    })

    $('.links').appendChild(group)
  })
})

// viewCalendar()

// Escucha el evento click en el botón de calcular potencia frigorífica
$('.calcular-potencia-frigorifica').addEventListener('click', () => potenciaFrigorifica())

// Escucha el evento click en el botón de calcular amperaje o potencia
$('.calcular-amps').addEventListener('click', () => ampsToKw())
// Escucha el evento click en el input de selección de unidad de medida
$('.select-kw-amps').addEventListener('click', (e) => selectKwAmps(e))

// Escucha el evento click en el botón de calcular tiempo de deposito
$('.tank-calc').addEventListener('click', () => tankCalc())

// Escucha el evento de la tecla ENTER presionada en el input de búsqueda
$('.search').addEventListener('keydown', (event) => search(event))

$('.config').addEventListener('click', () => config())

// Escucha el evento del click al presionar el botón de la herramienta de modbus
/*$('#modbus-tool').addEventListener('click', () => {
  // Mostrar el contenido de la herramienta de modbus
  $('.view-modbus').style.display = 'flex'
  // Ocultar el contenido de la herramienta de calculadora
  $('.view-tools').style.display = 'none'

  // Cerramos el modal de configuración 
  config()

  // Llamamos a la función que se encaraga de gestionar el contenido de la herramienta de modbus
})*/

$('.select-temp2ohms').addEventListener('click', (e) => selectTempOhms(e))
$('.select-probe-temp').addEventListener('click', (e) => selectProbeTemp(e))
$('.input-temp-ohms').addEventListener('change', (e) => calcTempOhms(e))

$('.range-bar').addEventListener('change', (e) => voltsToBar(Number(e.target.value)))
$('.transducer').addEventListener('click', () => changeTransducer())

const $rps = $('.ia-rps')
const $text = $('.ia-text')
const $tent = $('.ia-tent')

const $valRps = $('.value-ia-rps')
const $valText = $('.value-ia-text')
const $valTent = $('.value-ia-tent')

$rps.addEventListener('change', () => {
  $valRps.textContent = $rps.value
  resultPredict()
})

$text.addEventListener('change', () => {
  $valText.textContent = $text.value
  resultPredict()
})

$tent.addEventListener('change', () => {
  $valTent.textContent = $tent.value
  resultPredict()
})

const resultPredict = () => {
  api(`/api/results?rps=${$rps.value}&tmpExt=${$text.value}&tempWater=${$tent.value}`)
}
