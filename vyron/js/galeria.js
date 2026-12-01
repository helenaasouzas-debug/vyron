document.addEventListener("DOMContentLoaded", function () {
    const botoesFiltro = document.querySelectorAll(".btn-filter");
    const itensGaleria = document.querySelectorAll(".gallery-item");

    if (botoesFiltro.length === 0) return;

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            botoesFiltro.forEach(b => b.classList.remove("active"));
            this.classList.add("active");

            const categoria = this.getAttribute("data-category");

            itensGaleria.forEach(function (item) {
                const itemCategoria = item.getAttribute("data-category");
                if (categoria === "todos" || itemCategoria === categoria) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});
