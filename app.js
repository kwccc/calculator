const calculator = (() => {
    const display = {
        firstNumber: 0,
        operation: '',
        secondNumber: null,
    }

    const getDisplay = () => display.firstNumber + display.operation + (display.secondNumber ?? '')

    const inputFirstNumber = (number) => {
        if (display.firstNumber === 0) {
            display.firstNumber = number
            return
        }
        display.firstNumber += number
    }

    const inputSecondNumber = (number) => {
        if (display.secondNumber === 0) {
            display.secondNumber = number
            return
        }
        display.secondNumber += number
    }

    return {
        getDisplay,
        inputFirstNumber,
    }
})()

const display = document.getElementById('display')

display.textContent = calculator.getDisplay()

const numbers = document.querySelectorAll('.number')

numbers.forEach(num => {
    num.addEventListener('click', e => {
        calculator.inputFirstNumber(e.target.value)
    })
});

const debug = document.getElementById('debug')

debug.addEventListener('click', e => console.log(calculator.getDisplay()))