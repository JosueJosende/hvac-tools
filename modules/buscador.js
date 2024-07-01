// import { $, format } from './utils.js'

export const search = (event) => {
  const { key, target } = event
  const { value } = target

  if (key === 'Enter') {
    window.location.href = `https://www.ecosia.org/search?method=index&q=${value}`
  }
}
