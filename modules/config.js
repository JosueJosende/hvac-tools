import { $, $$ } from './utils.js'
import { google, bing, duckduckgo, ecosia, wikipedia, yahoo } from './icons.js'

let status = 'closed'

let getConfig = JSON.parse(localStorage.getItem('config'))
const getConfigSearching = JSON.parse(localStorage.getItem('buscador'))

if (!getConfig) {
  localStorage.setItem(
    'config',
    JSON.stringify({
      buscador: true,
      links: true,
      favoritos: false
    })
  )

  getConfig = JSON.parse(localStorage.getItem('config'))
}

/* if (!getConfigSearching) {
  localStorage.setItem(
    'buscador',
    JSON.stringify({
      motor: 'https://www.google.com/search?q=',
      icon: google
    })
  )
} */

const schemeConfig = {
  buscador: getConfig?.buscador ?? true,
  links: getConfig?.links ?? true,
  favoritos: getConfig?.favoritos ?? false
}

const saveConfig = (config) => {
  localStorage.setItem('config', JSON.stringify(config))
}

const applyConfig = (config) => {
  $('.buscador').style.display = config.buscador ? 'flex' : 'none'
  $('.links').style.display = config.links ? 'flex' : 'none'
  $('.favoritos').style.display = config.favoritos ? 'flex' : 'none'
}

if (!getConfig) {
  saveConfig(schemeConfig)
  applyConfig(schemeConfig)
}

const acView = $$('.ac-views')
for (const ac of acView) {
  schemeConfig[ac.name] = ac.checked
  ac.checked = getConfig[ac.name]

  ac.addEventListener('click', (e) => {
    schemeConfig[e.target.name] = e.target.checked

    // console.log(schemeConfig)
    saveConfig(schemeConfig)
    applyConfig(schemeConfig)
  })
}

if (getConfig) {
  applyConfig(getConfig)
} else {
  saveConfig(schemeConfig)
}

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

const schemeMotor = {
  ecosia: {
    motor: 'https://www.ecosia.org/search?method=index&q=',
    icon: ecosia
  },
  google: {
    motor: 'https://www.google.com/search?q=',
    icon: google
  },
  duckduckgo: {
    motor: 'https://duckduckgo.com/?q=',
    icon: duckduckgo
  },
  bing: {
    motor: 'https://www.bing.com/search?q=',
    icon: bing
  },
  yahoo: {
    motor: 'https://search.yahoo.com/search?p=',
    icon: yahoo
  },
  wikipedia: {
    motor: 'https://es.wikipedia.org/wiki/',
    icon: wikipedia
  }
}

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
console.log(buscador['motor-name'], buscador)
$(`.${buscador['motor-name']}`).classList.add('search-selected')

const $motor = $$('.motor-search')
for (const motor of $motor) {
  motor.addEventListener('click', (e) => {
    const { target } = e
    const { name, value } = target
    console.log(name, value)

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
