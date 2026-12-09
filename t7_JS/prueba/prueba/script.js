document.getElementById("boton").addEventListener("click", () => {
  alert("Has hecho click!");
});

document.getElementById("nombre").addEventListener("input", (e) => {
  console.log("Escribiendo:", e.target.value);
});

const titulo = document.getElementById("titulo");
const boton = document.getElementById("cambiar");

boton.addEventListener("click", () => {
  titulo.innerText = "Texto cambiado con JavaScript";
  titulo.style.color = "blue";
});