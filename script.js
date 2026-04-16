const displayElement = document.getElementById("display");
const expressionElement = document.getElementById("expression");
const keysContainer = document.querySelector(".keys");

const state = {
  currentInput: "0",
  firstOperand: null,
  operator: null,
  waitingForSecondOperand: false,
  expression: ""
};

const operatorSymbols = {
  "/": "÷",
  "*": "×",
  "-": "−",
  "+": "+",
  "%": "%"
};

function render() {
  displayElement.textContent = state.currentInput;
  expressionElement.textContent = state.expression;
}

function inputDigit(digit) {
  if (state.waitingForSecondOperand) {
    state.currentInput = digit;
    state.waitingForSecondOperand = false;
    return;
  }

  state.currentInput = state.currentInput === "0" ? digit : state.currentInput + digit;
}

function inputDecimal() {
  if (state.waitingForSecondOperand) {
    state.currentInput = "0.";
    state.waitingForSecondOperand = false;
    return;
  }

  if (!state.currentInput.includes(".")) {
    state.currentInput += ".";
  }
}

function setOperator(nextOperator) {
  const inputValue = Number(state.currentInput);

  if (state.operator && !state.waitingForSecondOperand) {
    const result = calculate(state.firstOperand, inputValue, state.operator);
    state.currentInput = String(result);
    state.firstOperand = result;
  } else if (state.firstOperand === null) {
    state.firstOperand = inputValue;
  }

  state.operator = nextOperator;
  state.waitingForSecondOperand = true;
  state.expression = `${trimNumber(state.firstOperand)} ${operatorSymbols[nextOperator]}`;
}

function calculate(first, second, operator) {
  switch (operator) {
    case "+":
      return roundResult(first + second);
    case "-":
      return roundResult(first - second);
    case "*":
      return roundResult(first * second);
    case "/":
      return second === 0 ? "Error" : roundResult(first / second);
    case "%":
      return second === 0 ? "Error" : roundResult(first % second);
    default:
      return second;
  }
}

function roundResult(number) {
  return Number(Number(number).toFixed(12));
}

function trimNumber(number) {
  return String(roundResult(number));
}

function clearAll() {
  state.currentInput = "0";
  state.firstOperand = null;
  state.operator = null;
  state.waitingForSecondOperand = false;
  state.expression = "";
}

function backspace() {
  if (state.waitingForSecondOperand) {
    return;
  }

  if (state.currentInput.length <= 1 || state.currentInput === "Error") {
    state.currentInput = "0";
    return;
  }

  state.currentInput = state.currentInput.slice(0, -1);
}

function toggleSign() {
  if (state.currentInput === "0" || state.currentInput === "Error") {
    return;
  }

  state.currentInput = state.currentInput.startsWith("-")
    ? state.currentInput.slice(1)
    : `-${state.currentInput}`;
}

function evaluateResult() {
  if (!state.operator || state.waitingForSecondOperand) {
    return;
  }

  const secondOperand = Number(state.currentInput);
  const result = calculate(state.firstOperand, secondOperand, state.operator);
  state.expression = `${trimNumber(state.firstOperand)} ${operatorSymbols[state.operator]} ${trimNumber(secondOperand)} =`;

  state.currentInput = String(result);
  state.firstOperand = result === "Error" ? null : Number(result);
  state.operator = null;
  state.waitingForSecondOperand = true;
}

function handleAction(action) {
  switch (action) {
    case "clear":
      clearAll();
      break;
    case "backspace":
      backspace();
      break;
    case "toggle-sign":
      toggleSign();
      break;
    case "equals":
      evaluateResult();
      break;
    default:
      break;
  }
}

keysContainer.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const { value, action } = target.dataset;

  if (action) {
    handleAction(action);
    render();
    return;
  }

  if (value === ".") {
    inputDecimal();
  } else if (Object.hasOwn(operatorSymbols, value)) {
    setOperator(value);
  } else {
    inputDigit(value);
  }

  render();
});

window.addEventListener("keydown", (event) => {
  const { key } = event;

  if (/^[0-9]$/.test(key)) {
    inputDigit(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    setOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    evaluateResult();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return;
  }

  render();
});

render();
