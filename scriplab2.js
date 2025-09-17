document.getElementById("red").textContent = "Adiós";


document.querySelector("h2").style.color = "orange";

let nuevoEncabezado = document.createElement("h2");
nuevoEncabezado.textContent = "Haz clic aquí para cambiar a marrón";
document.body.appendChild(nuevoEncabezado);


nuevoEncabezado.addEventListener("click", function() {
    nuevoEncabezado.style.color = "brown";
});