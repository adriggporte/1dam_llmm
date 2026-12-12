// ===========================
//  LISTA DE TAREAS
// ===========================

// Referencias a elementos del DOM
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');
const taskCounter =  document.getElementById('task-counter');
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
// Con este evento lo que hacemos es que para cada evento dentro de taskList
// cada click (evento)
taskList.addEventListener('click', (event) => {
    // Guardamos en la variable li para cada evento (click que haga el usuario),
    // el elemento más cercano al click con nombre (obligatoriamente) de clase task-item
    // SOLO funciona cuando clica sobre encima, no a los lados
    const li = event.target.closest('.task-item')

    if (!li) return;

    // Recoger el ID del elemento li casteado a entero en vez de string
    const id = Number(li.dataset.id);


    // Aquí comprobamos el tipo de elemento sobre el que se ha hecho click en el evento

    if (event.target.type === 'checkbox') {
        taskCompleted(id);
    }

    // if (event.target.type === 'button') es lo mismo pero uno busca por tipo de elemento
    // y el otro por el nombre de la clase sobre la que ha hecho click
    if (event.target.classList.contains('delete-btn')) {
        deleteTask(id);
    }
})

// ----- 5. Marcar tarea como completada -----
function taskCompleted(id) {
    // Para cada tarea de la lista de tareas, si el ID de la tarea que recorre coincide con el
    // ID introducido, el atributo completed será igual a lo contrario que tiene actualmente
    tasks.forEach((task) => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
    })

    // Lo mismo que antes, pero con la función .map la cual nos permite para cada elemento
    // devolverlo a su lista original modificado
    /*tasks = tasks.map((task) => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            }
        }
        return task;
    })*/

    renderTasks();
}

// ----- 6. Borrar tarea -----
function deleteTask(id) {
    // Recrear una lista nueva con .filter que devuelve la lista sin los elementos que no cumplan
    // la condicion
    // En este caso las tareas cuyo ID no coincida con el ID introducido, estarán en la nueva
    // lista filtrada
    tasks = tasks.filter((task) => task.id !== id )
    // Esto es lo mismo que lo anterior
    /*tasks = tasks.filter((task) => {
        // Cuando usamos las funciones felcha con ámbito {} debemos de usar rreturn para indicarle
        // el valor que no cumple la condición
        return task.id !== id;
    })*/
    renderTasks();
}

// ----- 7. Borrar todas las tareas -----
clearTasksBtn.addEventListener('click', (event) => {
    // Pedir confirmación de borrado, parecido a alert pero con true o false
    if (confirm('¿Estás seguro de borrar todas las tareas?')) {
        tasks = [];
        renderTasks();
    }
})