import { $ } from './modules/utils.js'
import { potenciaFrigorifica } from './modules/potenciaFrigorifica.js'
import { ampsToKw, selectKwAmps } from './modules/ampsToKw.js'
import { search } from './modules/buscador.js'

// Escucha el evento click en el botón de calcular potencia frigorífica
$('.calcular-potencia-frigorifica').addEventListener('click', () => potenciaFrigorifica())

// Escucha el evento click en el botón de calcular amperaje o potencia
$('.calcular-amps').addEventListener('click', () => ampsToKw())
// Escucha el evento click en el input de selección de unidad de medida
$('.select-kw-amps').addEventListener('click', (e) => selectKwAmps(e))

// Escucha el evento de la tecla ENTER presionada en el input de búsqueda
$('.search-input').focus()
$('.search').addEventListener('keydown', (event) => search(event))

$('.config').addEventListener('click', () => {
    $('.configuracion').style.display = 'block'
})
