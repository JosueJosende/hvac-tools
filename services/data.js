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
    group: 'CAREL',
    children: [
      {
        title: 'Tera',
        url: 'https://hiplus.teraportal.com/custom-login/cl/login.html',
        info: ''
      },
      {
        title: 'KSA',
        url: 'https://ksa.carel.com',
        info: ''
      },
      {
        title: 'c.Suite',
        url: 'https://csuitedocs.carel.com/',
        info: ''
      }
    ]
  },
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
    group: 'HERRAMIENTAS',
    children: [
      {
        title: 'gitmind',
        url: 'https://gitmind.com/es/',
        info: ''
      }
    ]
  },
  {
    group: 'RECURSOS HUMANOS',
    children: [
      {
        title: 'Workday',
        url: 'https://wd103.myworkday.com/bdrthermea/d/home.htmld',
        info: ''
      },
      {
        title: 'Vacaciones',
        url: 'file:///T:/_GENERAL/RRHH/09_VACACIONES/2024',
        info: '',
        icon: '🏖️ '
      },
      {
        title: 'Hoja de vacaciones',
        url: 'file:///T:/_GENERAL/RRHH/09_VACACIONES',
        info: '',
        icon: '📅 '
      }
    ]
  },
  {
    group: 'MICROSOFT',
    children: [
      {
        title: 'Sharepoint',
        url: 'https://bdrtg.sharepoint.com/_layouts/15/sharepoint.aspx',
        info: ''
      },
      {
        title: 'Teams',
        url: 'https://teams.microsoft.com/v2/',
        info: ''
      },
      {
        title: 'Correo',
        url: 'https://outlook.office.com/mail/',
        info: ''
      },
      {
        title: 'Trello',
        url: 'https://trello.com/',
        info: ''
      }
    ]
  },
  {
    group: 'Dto. Informático ADQA',
    children: [
      {
        title: 'Incidencias',
        url: 'https://erp.adqa.com/',
        info: '',
        icon: '🔧 '
      }
    ]
  },
  {
    group: 'VIAJES Y GASTOS',
    children: [
      {
        title: 'Notas de gastos',
        url: 'file:///T:/_GENERAL/FINANZAS',
        info: '',
        icon: '💵 '
      }
    ]
  }
]
