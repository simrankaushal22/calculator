alert("My JavaScript file is connected!");
// --- Get DOM Elements ---
const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const mainDisplay = calculator.querySelector('#main-display');
const historyDisplay = calculator.querySelector('#history-display');

// --- State Variables ---
let currentDisplayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

/**
 * Updates the main display with the current value.
 */
function updateDisplay() {
    mainDisplay.textContent = currentDisplayValue;
}

/**
 * Handles number button clicks.
 * @param {string} number The number that was clicked.
 */
function inputNumber(number) {
    if (waitingForSecondOperand) {
        currentDisplayValue = number;
        waitingForSecondOperand = false;
    } else {
        currentDisplayValue = currentDisplayValue === '0' ? number : currentDisplayValue + number;
    }
}

/**
 * Handles the decimal point button click.
 */
function inputDecimal() {
    if (!currentDisplayValue.includes('.')) {
        currentDisplayValue += '.';
    }
}

/**
 * Handles operator button clicks (+, -, ×, ÷).
 * @param {string} nextOperator The operator that was clicked.
 */
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentDisplayValue);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)}`;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        currentDisplayValue = `${parseFloat(result.toFixed(7))}`;
        firstOperand = result;
    }
    
    waitingForSecondOperand = true;
    operator = nextOperator;
    historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)}`;
}

/**
 * Converts operator action to its symbol.
 */
function getOperatorSymbol(op) {
    switch(op) {
        case 'add': return '+';
        case 'subtract': return '−';
        case 'multiply': return '×';
        case 'divide': return '÷';
        default: return '';
    }
}

/**
 * Performs the calculation.
 * @param {number} first The first operand.
 * @param {number} second The second operand.
 * @param {string} op The operator.
 * @returns {number} The result of the calculation.
 */
function calculate(first, second, op) {
    if (op === 'add') return first + second;
    if (op === 'subtract') return first - second;
    if (op === 'multiply') return first * second;
    if (op === 'divide') return first / second;
    return second;
}

/**
 * Resets the calculator to its initial state.
 */
function resetCalculator() {
    currentDisplayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    historyDisplay.textContent = '';
}

// --- Event Listener for all button clicks ---
keys.addEventListener('click', (event) => {
    const { target } = event;
    const { action } = target.dataset;
    const keyContent = target.textContent;

    // Exit if the clicked element is not a button
    if (!target.matches('button')) {
        return;
    }

    if (!action) {
        inputNumber(keyContent);
    } else if (
        action === 'add' ||
        action === 'subtract' ||
        action === 'multiply' ||
        action === 'divide'
    ) {
        handleOperator(action);
    } else if (action === 'decimal') {
        inputDecimal();
    } else if (action === 'clear') {
        resetCalculator();
    } else if (action === 'delete') {
        currentDisplayValue = currentDisplayValue.slice(0, -1) || '0';
    } else if (action === 'percent') {
         currentDisplayValue = (parseFloat(currentDisplayValue) / 100).toString();
    } else if (action === 'calculate') {
        if (operator && !waitingForSecondOperand) {
            const secondOperand = parseFloat(currentDisplayValue);
            const result = calculate(firstOperand, secondOperand, operator);
            historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)} ${secondOperand} =`;
            currentDisplayValue = `${parseFloat(result.toFixed(7))}`;
            firstOperand = null; // Reset for next calculation
            operator = null;
            waitingForSecondOperand = true;
        }
    }
    
    updateDisplay();
});

// Initialize display
updateDisplay();
