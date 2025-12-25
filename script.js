let paso = 0;

const mensaje = document.getElementById("mensaje");
const imagen = document.getElementById("imagen");
const btnRepetir = document.getElementById("btnRepetir");

mensaje.classList.add("visible");

function siguiente() {

    mensaje.classList.add("oculto");
    imagen.classList.add("oculto");

    setTimeout(() => {
        paso++;

        if (paso === 1) {
            mensaje.innerText = "Gracias por este año tan maravilloso 💕";
            imagen.style.display = "none";
            btnRepetir.style.display = "none";
        } 
        else if (paso === 2) {
            mensaje.innerText = "Espero que te guste por que...✨";
            imagen.style.display = "none";
            btnRepetir.style.display = "none";
        } 
        else if (paso === 3) {
            mensaje.innerText = "Nos vamos a ver a JBalvin 🥰🥰🥰";
            imagen.style.display = "block";
            btnRepetir.style.display = "none";
        } 
        else {
            mensaje.innerText = " Te amo con todo mi corazon vida mia    ❤️❤️❤️";
            imagen.style.display = "block";
            btnRepetir.style.display = "inline-block"; // 👈 aparece aquí
        }

        mensaje.classList.remove("oculto");
        mensaje.classList.add("visible");

        if (imagen.style.display === "block") {
            imagen.classList.remove("oculto");
            imagen.classList.add("visible");
        }

    }, 300);
}

function repetir() {
    mensaje.classList.add("oculto");
    imagen.classList.add("oculto");

    setTimeout(() => {
        paso = 0;
        mensaje.innerText = "Tengo algo que decirte 💖";
        imagen.style.display = "none";
        btnRepetir.style.display = "none";

        mensaje.classList.remove("oculto");
        mensaje.classList.add("visible");
    }, 300);
}
