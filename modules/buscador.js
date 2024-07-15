// import { $, format } from './utils.js'

export const search = (event) => {
  const { motor, blank } = JSON.parse(localStorage.getItem('buscador'))

  const { key, target } = event
  const { value } = target

  if (key === 'Enter') {
    // window.location.href = `${motor}${value}`
    window.open(`${motor}${value}`, blank ? '_blank' : '_self')
  }
}
