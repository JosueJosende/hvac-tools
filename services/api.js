const API_URL = 'http://localhost:2500'

export const api = async (path, action = 'get') => {
  const url = `${API_URL}${path}`
  const options = {
    method: action,
    headers: {
      'Content-Type': 'application/json'
    }
  }

  return await fetch(url, options)
    .then((res) => res.json())
    .catch((error) => console.error('Error:', error))
}

export const getConfigLocalStorage = async () => {
  // Recuperamos la configuración del localStorage
  let getConfig = await JSON.parse(localStorage.getItem('config'))

  // Si no existe la configuración la creamos
  if (!getConfig) {
    getConfig = {
      buscador: true,
      links: true,
      favoritos: false,
      vacaciones: false,
      worker: ''
    }

    localStorage.setItem('config', JSON.stringify(getConfig))
  }
  return getConfig
}

export const setConfigLocalStorage = async (schemeConfig) => {
  localStorage.setItem('config', JSON.stringify(schemeConfig))
}
