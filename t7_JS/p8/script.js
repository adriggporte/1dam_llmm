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
const contador = document.getElementById('task-counter')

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

        // Aplicar el fade zoom
        aplicarFadeZoom(mainImage)

        actualizarContador()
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
    aplicarFadeZoom(mainImage)
    actualizarContador()
})

btnRight.addEventListener('click', (event) => {
    if (indice === thumbs.length-1) {
        indice = 0;
    } else {
        indice++;
    }
    actualizarIndice()
    aplicarFadeZoom(mainImage)
    actualizarContador()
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

// Feature fade/zoom
function aplicarFadeZoom(img) {
    // El metodo .animate() es una función nativa que permite indicarle
    // al navegador una animacion que vamos a hacer sobre x imagen

    img.animate(
// En el keyframe [] debemos de poner los valores por el que
// va a pasar el objeto que se va a animar, decimos que
// tiene opacity 0 para que empiece transparente y con un tamaño
// un 10% mayor que el original (con transform scale)
// Luego le decimos el valor final que debe de tener la imagen
// tras la transicion, que es opacidad completa y su tamaño original
// Aqui el navegador lo que entiende es que va a ir menguando y opacandose
        [
            { opacity: 0, transform: 'scale(1.1)' }, // Estado inicial (0%)
            { opacity: 1, transform: 'scale(1)' }    // Estado final (100%)
        ],

// Las options {} sirven para darle indicaciones al navegador sobre la
// animacion, duration es el tiempo que va a durar la animación,
// easing es la forma en la que hará la animación, ease-out significa
// que empezará mas rápido y se ira relentizando
// fill indica que pasa tras la duracion finalice, en este caso, forwards
// indica que la imagen debe de mantener los valores finales de la animacion

        {
            duration: 800,
            easing: 'ease-out',
            fill: 'forwards'
        }
    )
}

// Feature de contador
function actualizarContador() {
    let index = indice+1
    contador.textContent = "Imagen "+index+" de "+thumbs.length
}