import { $, format } from './utils.js'

const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

export const holidays = async ({ vacaciones, exceso, calendario }) => {
  const currentYear = calendario.E[1]
  delete calendario.E

  $('.vacaciones').innerHTML = `<span class="vacaciones-totales">${format(vacaciones.NJ, 2)}</span> días de vacaciones`
  $('.exceso').innerHTML = `<span class="exceso-totales">${format(exceso.NJ, 2)}</span> días de exceso`

  /* $('.days-enjoyed-holiday').textContent = format(vacaciones.NH, 2)
  $('.days-enjoyed-excess').textContent = format(exceso.NH, 2) */

  $('.vacaciones-resto').innerHTML = `<span class="libres vacaciones-totales">${format(vacaciones.NK, 2)}</span> días de vacaciones restantes`
  $('.exceso-resto').innerHTML = `<span class="libres exceso-totales">${format(exceso.NK, 2)}</span> días de exceso restantes`

  const sortHolidays = await sortingHolidays(vacaciones, calendario)
  const sortExcess = await sortingHolidays(exceso, calendario)

  $('.dias-vacaciones').innerHTML = ''
  $('.dias-exceso').innerHTML = ''

  Object.entries(sortHolidays).forEach(([month, holidays]) => {
    const element = setDaysHoliday(month, holidays, currentYear)
    $('.dias-vacaciones').appendChild(element)
  })

  Object.entries(sortExcess).forEach(([month, holidays]) => {
    const element = setDaysHoliday(month, holidays, currentYear)
    $('.dias-exceso').appendChild(element)
  })
}

const sortingHolidays = async (object, calendar) => {
  const sortHolidays = {}

  for (const day in object) {
    if (calendar[day]) {
      const monthIndex = calendar[day][0]
      const holidayName = calendar[day][1]

      if (!sortHolidays[months[monthIndex]]) {
        sortHolidays[months[monthIndex]] = []
      }

      sortHolidays[months[monthIndex]].push(holidayName)
    } else {
      continue
    }
  }

  return sortHolidays
}

const setDaysHoliday = (month, holidays, currentYear) => {
  const findIdMonth = months.findIndex((m) => m === month)

  const contenedor = document.createElement('div')
  contenedor.classList.add('contenedor-vacaciones')

  const mes = document.createElement('div')
  mes.classList.add('mes-vacaciones')
  mes.textContent = month
  contenedor.appendChild(mes)

  const ul = document.createElement('ul')

  const currentDay = new Date().getTime()

  holidays.forEach((holiday) => {
    const holidayDay = new Date(`${findIdMonth + 1}/${holiday}/${currentYear}`).getTime()

    const li = document.createElement('li')
    if (holidayDay < currentDay) {
      li.style.background = 'var(--background-body)'
      li.style.color = 'var(--highlight)'
    }
    li.textContent = holiday
    ul.appendChild(li)
  })

  contenedor.appendChild(ul)

  return contenedor
}
