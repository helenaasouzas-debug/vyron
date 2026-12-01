document.addEventListener("DOMContentLoaded", function () {
    const botoesFiltro = document.querySelectorAll(".btn-filter");
    const itensGaleria = document.querySelectorAll(".gallery-item");

    if (botoesFiltro.length === 0) return;

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            // 1. Remove a classe 'active' de todos os botões
            botoesFiltro.forEach(b => b.classList.remove("active"));
            
            // 2. Adiciona a classe 'active' apenas ao botão clicado
            this.classList.add("active");

            // 3. Obtém a categoria do atributo data-category
            const categoria = this.getAttribute("data-category") || "todos";

            // 4. Exibe ou oculta os cards da galeria conforme a categoria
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
