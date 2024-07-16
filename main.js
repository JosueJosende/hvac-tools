import { $ } from './modules/utils.js'
import { potenciaFrigorifica } from './modules/potenciaFrigorifica.js'
import { ampsToKw, selectKwAmps } from './modules/ampsToKw.js'
import { search } from './modules/buscador.js'
import { config } from './modules/config.js'
import { currentTheme } from './modules/themeSelector.js'

document.documentElement.className = currentTheme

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

// Escucha el evento de la tecla ENTER presionada en el input de búsqueda
$('.search').addEventListener('keydown', (event) => search(event))

$('.config').addEventListener('click', () => config())
