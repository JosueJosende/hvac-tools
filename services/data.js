import { google, bing, duckduckgo, ecosia, wikipedia, yahoo } from '../modules/icons.js'

export const schemeMotor = {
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

export const schemeWorkers = ['GUZMAN CAMPROVIN, MIQUEL', 'CABALLERO PLATA, JOSE CARLOS', 'MISAS CHACON, JOAQUIN', 'OLMO LOPEZ, SERGIO', 'JOSENDE RODRIGUEZ, JOSUE']

export const links = [
  {
    group: 'ESQUEMAS',
    children: [
      {
        title: 'Nuevos',
        url: 'file:///T:/_GENERAL/PRODUCCION/00_DOCUMENTACI%C3%93N%20SERIES/',
        info: 'Botón derecho mouse, abrir en otra pestaña',
        icon: '📝 '
      },
      {
        title: 'Antiguos',
        url: 'file:///T:/OFICINA%20TECNICA-LABORATORIO/DOCUMENTOS%20T%C3%89CNICOS%20O.T/ESQUEMA%20ELECTRICOS/NOTAS%20TECNICAS%20pdf/HITECSA/200000/',
        info: 'Botón derecho mouse, abrir en otra pestaña',
        icon: '📄 '
      }
    ]
  },
  {
    group: 'RECURSOS HUMANOS',
    children: [
      {
        title: 'Hoja de vacaciones',
        url: 'file:///T:/_GENERAL/RRHH/09_VACACIONES',
        info: '',
        icon: '📅 '
      },
      {
        title: 'Notas de gastos',
        url: 'file:///T:/_GENERAL/FINANZAS',
        info: '',
        icon: '💵 '
      }
    ]
  }
]
