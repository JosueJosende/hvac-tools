import { $ } from './utils.js'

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
