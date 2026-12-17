const keypad = document.querySelector("#keypad");
const expressionDisplay = document.querySelector("#expression-display");
const resultDisplay = document.querySelector("#result-display");
let expression = "12+8*3";
let hasResult = true;

function updateDisplay(result = null) {
  expressionDisplay.textContent = expression || "0";
  resultDisplay.textContent = result ?? (expression || "0");
}

expressionDisplay.textContent = "12 + 8 × 3";
resultDisplay.textContent = "36";

function calculate(source) {
  const tokens = source.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g) || [];
  if (tokens.join("") !== source.replace(/\s/g, "")) {
    throw new Error("Biểu thức không hợp lệ");
  }

  let position = 0;
  const value = parseExpression();
  if (position !== tokens.length) throw new Error("Biểu thức không hợp lệ");
  if (!Number.isFinite(value)) throw new Error("Kết quả không hợp lệ");
  return Number(value.toPrecision(10)).toString();

  function parseExpression() {
    let result = parseTerm();
    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const right = parseTerm();
      result = operator === "+" ? result + right : result - right;
    }
    return result;
  }

  function parseTerm() {
    let result = parseFactor();
    while (["*", "/", "%"].includes(tokens[position])) {
      const operator = tokens[position++];
      const right = parseFactor();
      if ((operator === "/" || operator === "%") && right === 0) {
        throw new Error("Không thể chia cho 0");
      }
      result =
        operator === "*"
          ? result * right
          : operator === "/"
            ? result / right
            : result % right;
    }
    return result;
  }

  function parseFactor() {
    if (tokens[position] === "+" || tokens[position] === "-") {
      const sign = tokens[position++] === "-" ? -1 : 1;
      return sign * parseFactor();
    }
    if (tokens[position] === "(") {
      position += 1;
      const result = parseExpression();
      if (tokens[position++] !== ")") throw new Error("Thiếu dấu ngoặc đóng");
      return result;
    }
    const number = tokens[position++];
    if (!number || !/^(?:\d+\.?\d*|\.\d+)$/.test(number)) {
      throw new Error("Biểu thức không hợp lệ");
    }
    return Number(number);
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action, value } = button.dataset;
  if (action === "clear") {
    expression = "";
    hasResult = false;
    updateDisplay();
    return;
  }
  if (action === "parentheses") {
    if (hasResult) expression = "";
    hasResult = false;
    const openingCount = (expression.match(/\(/g) || []).length;
    const closingCount = (expression.match(/\)/g) || []).length;
    expression += openingCount > closingCount ? ")" : "(";
    updateDisplay();
    return;
  }
  if (action === "equals") {
    try {
      const result = calculate(expression);
      expressionDisplay.textContent = `${expression} =`;
      resultDisplay.textContent = result;
      expression = result;
      hasResult = true;
    } catch (error) {
      resultDisplay.textContent = error.message;
    }
    return;
  }

  if (!value) return;
  if (hasResult && /[\d.]/.test(value)) expression = "";
  hasResult = false;
  if (value === "." && /(?:^|[+\-*/%(])\d*\.\d*$/.test(expression)) return;
  if (/^[+*/%]$/.test(value) && !expression) return;
  if (/^[+\-*/%]$/.test(value) && /[+\-*/%]$/.test(expression)) {
    expression = expression.slice(0, -1);
  }
  expression += value;
  updateDisplay();
});
