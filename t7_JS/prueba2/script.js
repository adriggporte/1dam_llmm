const h1 = document.getElementById("home");
h1.style.color="red";

const paragrafList =  document.getElementsByClassName("paragraf");
console.log(paragrafList);

Array.from(paragrafList).forEach(p => {
    p.classList.remove('paragraf')
    p.classList.add('paragraf2')
})

