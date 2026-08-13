const imagenes  = ["img/1.jpg", "img/2.jpg", "img/3.jpg", "img/4.jpg"];
let indiceActual = 0;

function cambiarImagen(direccion) {
    indiceActual += direccion;

    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1;
    }else if (indiceActual >= imagenes.length){
        indiceActual = 0;
    }
    document.getElementById("banner-img").src = imagenes[indiceActual];
}
setInterval(() => cambiarImagen(1), 9000);