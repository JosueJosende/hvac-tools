import { $, format } from './utils.js'

let transducer = 34.6

const $volts = $('.volts')
const $bars = $('.bars')

export const voltsToBar = (val) => {
  if (val < 0.5 || val > 4.5) {
    return 'Fuera de rango'
  }

  const result = ((val - 0.5) / (4.5 - 0.5)) * transducer

  $volts.textContent = format(val, 1)
  $bars.textContent = format(result, 2)
}

export const changeTransducer = () => {
  const $transducerRange = $('.transducer-range')

  if (transducer === 34.6) {
    transducer = 45.0
    $transducerRange.textContent = '45,0'
  } else {
    transducer = 34.6
    $transducerRange.textContent = '34,6'
  }

  const $rangeValue = $('.range-bar')
  voltsToBar(Number($rangeValue.value))
}
