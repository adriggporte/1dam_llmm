// ==========================
//   ESTADO DE LA CALCULADORA
// ==========================
let expression = "";   // lo que el usuario va construyendo, ejemplo: "12+3.5*2"
let result = "0";      // lo que mostramos como resultado

// Referencias al DOM
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

// ==========================
//   UTILIDADES
// ==========================
function updateDisplay() {
    expressionEl.textContent = expression;
    resultEl.textContent = result;
}

function isOperator(ch) {
    return ch === "+" || ch === "-" || ch === "*" || ch === "/";
}

function lastChar() {
    return expression.length > 0 ? expression[expression.length - 1] : "";
}

// Devuelve el "trozo" del último número escrito (desde el último operador)
function getCurrentNumberChunk() {
    // Buscamos el último operador y nos quedamos con lo que haya a la derecha

    // si idx=-1 devuelve todo
}

// ==========================
//   ACCIONES
// ==========================
function clearAll() {
    expression = "";
    result = "0";
    updateDisplay();
}

function backspace() {

}

function appendNumber(n) {
    // Evitar que empiece con múltiples ceros tipo "0002"

    // Mientras escriben, podemos mostrar el mismo contenido como "result"
}

function appendOperator(op) {
    // Si no hay nada, solo permitimos empezar por "-"

    // No permitir dos operadores seguidos

}

function appendDecimal() {
    // Si está vacío, empezamos por "0."

    // Si el último es operador, añadimos "0."

    // Evitar 2 puntos decimales en el mismo número

}

function calculate() {
    // No calcular si termina en operador

    // Evaluación segura "básica" porque:
    // - Solo permitimos números, + - * / y puntos controlados.
    // - Aun así, en proyectos reales usarías un parser propio.

    // División por cero (Infinity) o resultado no válido

    // Redondeo suave para evitar números larguísimos por decimales

}

// ==========================
//   EVENTOS
// ==========================
numberButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        appendNumber(btn.dataset.number);
    });
});

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        appendOperator(btn.dataset.operator);
    });
});

actionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const action = btn.dataset.action;

        if (action === "clear") clearAll();
        if (action === "backspace") backspace();
        if (action === "decimal") appendDecimal();
        if (action === "equals") calculate();
    });
});

// Pantalla inicial
updateDisplay();