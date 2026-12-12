// ==========================================
//   LÓGICA DE LA GALERÍA DE IMÁGENES
// ==========================================

// Referencias a los elementos principales
const mainImage = document.getElementById("main-image");
const mainCaption = document.getElementById("main-caption");
const thumbs = document.querySelectorAll(".thumb");
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
let indice = 0;

// Recorremos todas las miniaturas y les añadimos un listener
thumbs.forEach((thumb, index) => {
// index nos indica la posicion en la que se indica x elemento (thumb) dentro de la lista thumbs
    // Añadir evento de clic a cada miniatura
    thumb.addEventListener("click", (event) => {
        // Aquí declaramos que el índice de la imagen principal va a ser el mismo que el index que nos devuelve cada thumb gracias al forEach
        indice = index;
    // Dentro del evento de click de cada miniatura
    // ---> 1) Quitar la clase 'active' de todas las miniaturas
        thumbs.forEach((t) => {
            t.classList.remove('active')
        })
    // ---> 2) Añadir la clase 'active' solo a la miniatura clicada

        event.target.classList.add('active');

    // ---> 3) Cambiar la imagen principal
        mainImage.src = event.target.dataset.full; // dataset full sirve para renderizar el src de forma correcta
        // ---> Obtener la nueva fuente y título desde los atributos data
        const altImg = event.target.alt.split(":") // el split separa un string en dos con :, así cojo la parte despues de miniatura x
        mainImage.alt = "Imagen principal:"+ altImg[1];
        mainCaption.textContent = event.target.dataset.title;
    })
});

// Feature botones
// Para cada botón le metemos una escucha y con un índice utilizando la lista thumbs que nos devuelve la línea 8 podemos recorrerlos
// Solo falta actualizar la imagen principal con el valor del indice cambiado para que indique a esa
btnLeft.addEventListener('click', (event) => {
    if (indice === 0) {
        indice = thumbs.length-1;
    } else {
        indice--;
    }
    actualizarIndice()
})

btnRight.addEventListener('click', (event) => {
    if (indice === thumbs.length-1) {
        indice = 0;
    } else {
        indice++;
    }
    actualizarIndice()
})

// Esta función es lo mismo que en las miniaturas seleccionables pero cambiando el target del evento por el indice de la lista de thumbs
function actualizarIndice() {
    thumbs.forEach((t) => {
        t.classList.remove('active')
    })
    thumbs[indice].classList.add('active');
    mainImage.src = thumbs[indice].dataset.full;
    const altImg = thumbs[indice].alt.split(":")
    mainImage.alt = "Imagen principal:"+ altImg[1];
    mainCaption.textContent = thumbs[indice].dataset.title;
}