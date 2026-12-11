// ===========================
//  LISTA DE TAREAS
// ===========================

// Referencias a elementos del DOM
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const clearTasksBtn = document.getElementById('clear-tasks-btn');

// Array donde guardaremos las tareas en memoria
let tasks = [];

// ----- 1. Manejar envío del formulario (añadir tarea) -----
form.addEventListener('submit', (event) => {
    // Parar la recarga de la página
    event.preventDefault();

    // Metemos el resultado (value) del envío (input) en una variable para poder trabajar con ella
    const text = input.value;

    if (text==='') {
        return;
    }

    // Creamos los valores de la tarea que recibimos en un diccionario
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    }

    // Añadir la tarea recién creada a la lista de tareas creada al inicio con la función .push()
    tasks.push(task);

    // Reiniciamos el valor del input, ya que ya lo tenemos guardado en la lista anterior (task)
    input.value = '';

    // Llamamos a la función de que renderiza todas las tareas en el DOM
    renderTasks();
})

// ----- 2. Renderizar todas las tareas en el DOM -----
function renderTasks() {
    // Vacia el contenido HTML (innerHTML) del ul donde se meterán las tareas
    taskList.innerHTML = '';

    // Bucle que itera para cada elemento de la lista tasks, cada elemento se llamará task
    tasks.forEach((task) => {
        // Con createElement estamos asignando a una variable un nuevo elemento de etiqueta html
        const li = document.createElement('li');
        // className cambia la clase a la que pertenece
        li.className = 'task-item'
        // Asociarle a cada elemento de la lista un ID único para la futura función de borrado de tarea específica
        li.dataset.id = task.id;

        const leftDiv = document.createElement('div');
        leftDiv.className = 'task-left';

        const checkBox = document.createElement('input');
        // Le decimos el tipo de input que es
        checkBox.type = 'checkbox';
        // Asignamos el estado del check
        checkBox.checked = task.completed;

        const  p = document.createElement('p');
        p.className = 'task-text';
        // textContent escribe dentro de las etiquetas del objeto
        p.textContent = task.text;

        if (task.completed) {
            p.classList.add('completed');
        }

        // Añadimos elementos hijos a un elemento padre con appendChild
        leftDiv.appendChild(checkBox);
        leftDiv.appendChild(p);

        const  deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Borrar';

        li.appendChild(leftDiv);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    })

    // Llamamos a la función que actualiza el contador de tareas
    updateCounter();
}

// ----- 3. Contador de tareas -----
function updateCounter() {
    // Guarda en variable de total, la longitud de tasks, es decir, la cantidad de elementos
    const  total = tasks.length;

    // Operacion ternaria (como un if), si total es igual a 1, mostrar 1 tarea,
    // else (que es el :), mostrar la variable total ( formateada con ${} )
    const texto = total === 1 ? "1 tarea" : `${total} tareas`

    // Actualiza el contenido del contador de tareas con la variable texto
    taskCounter.textContent = texto;
}

// ----- 4. Manejar clicks en la lista (event delegation) -----


// ----- 5. Marcar tarea como completada -----


// ----- 6. Borrar tarea -----


// ----- 7. Borrar todas las tareas -----
