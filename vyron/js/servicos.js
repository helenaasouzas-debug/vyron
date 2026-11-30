document.addEventListener("DOMContentLoaded", function () {
    const trilho = document.getElementById("carrosselTrilho");
    const btnAnterior = document.getElementById("btnSlideAnterior");
    const btnProximo = document.getElementById("btnSlideProximo");

    if (!trilho) return;

    const slides = Array.from(trilho.children);
    const total = slides.length;
    let indice = 0;

    function mostrarSlide(novoIndice) {
        indice = ((novoIndice % total) + total) % total;
        trilho.style.transform = "translateX(-" + (indice * 100) + "%)";
    }

    if (btnAnterior) {
        btnAnterior.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarSlide(indice - 1);
        });
    }

    if (btnProximo) {
        btnProximo.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarSlide(indice + 1);
        });
    }

    mostrarSlide(0);
});
