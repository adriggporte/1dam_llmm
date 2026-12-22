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
let decimalActiv = false;
const contenedorHistorial = document.getElementById("historyPanel")
let listaHistorial = [];
const historyList = document.getElementById("historyList");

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
    decimalActiv = false;
    expression = "";
    result = "0";
    updateDisplay();
}

function backspace() {
    if (expression[expression.length-1] === ".") {
        decimalActiv = false;
    }
    expression = expression.slice(0, expression.length-1)
    updateDisplay()
}

function appendNumber(n) {
    // Evitar que empiece con múltiples ceros tipo "0002"
    if (expression[0] === "0" && expression[1] !== ".") {
        expression = n;
        updateDisplay()
        return;
    }
    // Mientras escriben, podemos mostrar el mismo contenido como "result"
    expression += n;
    updateDisplay()

}

function appendOperator(op) {
    // Si no hay nada, solo permitimos empezar por "-"
    if (op !== "-" && expression === "") {
        return;
    }
    // No permitir dos operadores seguidos
    if (isOperator(expression[expression.length-1])) {
        return;
    }

    expression += op;
    decimalActiv = false;
    updateDisplay()
}

function appendDecimal() {
    // Comprueba que ya hemos puesto decimal en el operador actual
    // Evitar 2 puntos decimales en el mismo número
    if (decimalActiv) {
        return;
    }
    // Si está vacío, empezamos por "0."
    // Si el último es operador, añadimos "0."
    if (expression === "" || isOperator(expression[expression.length-1])) {
        expression += "0."
        decimalActiv = true;
        updateDisplay()
        return;
    }

    expression += "."
    decimalActiv = true;
    updateDisplay()
}

function actualizarHistorial() {
    historyList.innerHTML = "";
    listaHistorial.forEach(h => {
        const elemento = document.createElement("div");
        elemento.textContent = h;
        elemento.className = "history-item";
        historyList.appendChild(elemento);
    })
}

function mostrarHistorial() {
    contenedorHistorial.classList.toggle("visible");
}

function calculate() {
    // No calcular si termina en operador
    if (isOperator(expression[expression.length-1]) || expression === "") {
        result = "ERROR";
        updateDisplay();
        return;
    }
    // Evaluación segura "básica" porque:
    // - Solo permitimos números, + - * / y puntos controlados.
    // - Aun así, en proyectos reales usarías un parser propio.
    result = eval(expression);

    // División por cero (Infinity) o resultado no válido
    if (!isFinite(result)) {
        result = "ERROR";
        expression = "";
        updateDisplay();
        return;
    }
    // Redondeo suave para evitar números larguísimos por decimales
    result = Math.round(result*100)/100;
    // Como round y eval la convierten a número volvemos a pasar a string
    result = result.toString();
    if (listaHistorial.length === 5) {
        listaHistorial.shift();
    }
    listaHistorial.push(expression+" = "+result);
    actualizarHistorial();

    expression = result;
    updateDisplay();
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
        if (action === "hist") mostrarHistorial();
    });
});

// Feature escucha de botones teclado
document.addEventListener("keydown", (event) => {
    const tecla = event.key;

    if (/^[0-9]$/.test(tecla)) {
        appendNumber(tecla)
    }
    if (['+', '-', '*', '/'].includes(tecla)) {
        appendOperator(tecla);
    }
    if (tecla === '.' || tecla === ',') {
        appendDecimal();
    }
    if (tecla === 'Enter' || tecla === '=') {
        calculate();
    }
    if (tecla === 'Backspace') {
        backspace();
    } else if (tecla === 'Escape' || tecla.toLowerCase() === 'c') {
        clearAll();
    }
})

// Pantalla inicial
updateDisplay();