// ==========================================
//   LÓGICA DE LA GALERÍA DE IMÁGENES
// ==========================================

// Referencias a los elementos principales
const mainImage = document.getElementById("main-image");
const mainCaption = document.getElementById("main-caption");
const thumbs = document.querySelectorAll(".thumb");

// Recorremos todas las miniaturas y les añadimos un listener
thumbs.forEach((thumb) => {

    // Añadir evento de clic a cada miniatura
    thumb.addEventListener("click", (event) => {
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