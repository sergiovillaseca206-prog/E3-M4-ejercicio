const imagenPrincipal = document.querySelector("#imagen-principal");
const contendorImagen = document.querySelector("#imagen-principal-container");
const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {

        const nuevaSrc = thumbnail.src;
        const nuevoAlt = thumbnail.alt;

        imagenPrincipal.src = nuevaSrc;
        imagenPrincipal.alt = nuevoAlt;

        const pieExistente = document.querySelector("#pie-de-foto");
        if (pieExistente) {
            pieExistente.remove();
        }

        const pieDeFoto = document.createElement("p");
        pieDeFoto.id = "pie-de-foto";
        pieDeFoto.textContent = nuevoAlt;

        contendorImagen.appendChild(pieDeFoto);



        const flechaReset = document.querySelector("#flecha-reset");

        flechaReset.addEventListener("click", () => {
            location.reload();
        });

    });
});



