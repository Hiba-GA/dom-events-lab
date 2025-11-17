const calculator = document.querySelector('#calculator')
const display = document.querySelector('.display')

let firstNumber = ''
let operator = ''
let secondNumber = ''

calculator.addEventListener('click', function(event) {
  const value = event.target.innerText

  if (event.target.classList.contains('number')) {
    if (operator === '') {
      firstNumber += value
      display.textContent = firstNumber
    } else {
      secondNumber += value
      display.textContent = secondNumber
    }
  }

  if (event.target.classList.contains('operator')) {
    operator = value
    display.textContent = operator
  }

  if (event.target.classList.contains('equals')) {
    let result = 0
    if (operator === '+') result = Number(firstNumber) + Number(secondNumber)
    if (operator === '-') result = Number(firstNumber) - Number(secondNumber)
    if (operator === '*') result = Number(firstNumber) * Number(secondNumber)
    if (operator === '/') result = Number(firstNumber) / Number(secondNumber)

    display.textContent = result
    firstNumber = ''
    operator = ''
    secondNumber = ''
  }
})
