import { $, viewCalendar } from './modules/utils.js'
import { potenciaFrigorifica } from './modules/potenciaFrigorifica.js'
import { ampsToKw, selectKwAmps } from './modules/ampsToKw.js'
import { tankCalc } from './modules/tankCalc.js'
import { search } from './modules/buscador.js'
import { config } from './modules/config.js'
import { currentTheme } from './modules/themeSelector.js'
import { links } from './services/data.js'

document.documentElement.className = currentTheme

document.addEventListener('DOMContentLoaded', function () {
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
  // Recuperar bookmarks
  /* chrome.bookmarks.getTree(function (bookmarkTreeNodes) {
    displayBookmarks(bookmarkTreeNodes)
  }) */
})

/* const localStorage = await getConfigLocalStorage()

if (localStorage.vacaciones && localStorage.worker !== '') {
  const calendar = await api(`/api/holidays/${localStorage.worker}`, 'get')
  const { vacaciones, exceso, calendario } = calendar

  holidays({ vacaciones, exceso, calendario })
} */

viewCalendar()

/* const buscadorSeleccionado = JSON.parse(localStorage.getItem('buscador'))
$('.icon-search').innerHTML = buscadorSeleccionado['motor-icon']

$('.search-selected').classList.remove('search-selected')
$(`.${buscadorSeleccionado['motor-name']}`).classList.add('search-selected') */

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
