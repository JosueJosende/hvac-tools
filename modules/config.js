import { $, $$, viewCalendar } from './utils.js'
import { schemeMotor, schemeWorkers } from '../services/data.js'
import { getConfigLocalStorage, setConfigLocalStorage } from '../services/api.js'

// Bloque de configuración superior
let status = 'closed'

export const config = () => {
  if (status === 'closed') {
    $('.configuracion').style.height = '140px'
    $('.content-config').style.display = 'flex'
    status = 'open'
  } else {
    $('.configuracion').style.height = '0px'
    $('.content-config').style.display = 'none'
    status = 'closed'
  }
}

// Bloque de configuración inferior

// Añade trabajadores al select en el dom
schemeWorkers.forEach((worker) => {
  const option = document.createElement('option')
  option.value = worker
  option.textContent = worker

  $('.select-worker').appendChild(option)
})

// Capturamos el evento de selección de trabajadores
$('.select-worker').addEventListener('change', (e) => {
  schemeConfig.worker = e.target.value
  saveConfig()
  applyConfig()
  viewCalendar()
})

const schemeConfig = await getConfigLocalStorage()
//const { buscador, links, favoritos, vacaciones, worker } = schemeConfig

const saveConfig = () => setConfigLocalStorage(schemeConfig)

const applyConfig = () => {
  $('.buscador').style.display = schemeConfig.buscador ? 'flex' : 'none'
  $('.links').style.display = schemeConfig.links ? 'flex' : 'none'
  $('.favoritos').style.display = schemeConfig.favoritos ? 'flex' : 'none'
  $('.other-tools').style.display = schemeConfig.vacaciones && schemeConfig.worker !== '' ? 'flex' : 'none'
}

const selectWorker = $('.select-worker')
const acView = $$('.ac-views')

for (const ac of acView) {
  ac.checked = schemeConfig[ac.name]

  if (ac.name === 'vacaciones') {
    selectWorker.style.display = schemeConfig[ac.name] ? 'flex' : 'none'
    selectWorker.value = schemeConfig.worker
  }

  ac.addEventListener('click', (e) => {
    schemeConfig[e.target.name] = e.target.checked

    if (e.target.name === 'vacaciones') {
      selectWorker.style.display = schemeConfig[e.target.name] ? 'flex' : 'none'
      selectWorker.value = schemeConfig.worker
    }

    saveConfig()
    applyConfig()
  })
}

const $btnConfigView = $('.btn-config-view')
const $btnConfigSearch = $('.btn-config-search')
const $configView = $('#config-view')
const $configSearch = $('#config-browser')

$btnConfigView.addEventListener('click', (e) => {
  $btnConfigSearch.classList.remove('btn-config-selected')
  $btnConfigView.classList.add('btn-config-selected')
  $configView.style.display = 'block'
  $configSearch.style.display = 'none'
})

$btnConfigSearch.addEventListener('click', (e) => {
  $btnConfigView.classList.remove('btn-config-selected')
  $btnConfigSearch.classList.add('btn-config-selected')
  $configSearch.style.display = 'block'
  $configView.style.display = 'none'
})

let buscador = JSON.parse(localStorage.getItem('buscador'))
if (!buscador) {
  localStorage.setItem(
    'buscador',
    JSON.stringify({
      'motor-name': 'google',
      'motor-icon': schemeMotor.google.icon,
      motor: schemeMotor.google.motor,
      blank: false
    })
  )

  buscador = JSON.parse(localStorage.getItem('buscador'))
} else {
  $('._blank').checked = buscador.blank
}

$('.icon-search').innerHTML = buscador['motor-icon']

$('.search-selected').classList.remove('search-selected')

$(`.${buscador['motor-name']}`).classList.add('search-selected')

const $motor = $$('.motor-search')
for (const motor of $motor) {
  motor.addEventListener('click', (e) => {
    const { target } = e
    const { name, value } = target

    $('.search-selected').classList.remove('search-selected')
    target.parentNode.classList.add('search-selected')

    localStorage.setItem(
      'buscador',
      JSON.stringify({
        'motor-name': value,
        'motor-icon': schemeMotor[value].icon,
        motor: schemeMotor[value].motor,
        blank: $('._blank').checked
      })
    )

    $('.icon-search').innerHTML = schemeMotor[value].icon
  })
}

$('._blank').addEventListener('click', (e) => {
  localStorage.setItem(
    'buscador',
    JSON.stringify({
      ...buscador,
      blank: e.target.checked
    })
  )
})
