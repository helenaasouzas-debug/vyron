const detalhesVyron = {
    missao: {
        titulo: "Missão — Precisão em Cada Detalhe",
        texto: "Unir estética automotiva e manutenção técnica em Canoas-RS com processos cuidadosos, equipamentos modernos e transparência do início ao fim do serviço."
    },
    visao: {
        titulo: "Visão — Referência em Qualidade e Sustentabilidade",
        texto: "Ser reconhecida nacionalmente pelo alto padrão de acabamento, confiança dos clientes e uso responsável de insumos e recursos."
    },
    valores: {
        titulo: "Valores — Compromisso com Você e Seu Veículo",
        texto: "Compromisso com prazos e resultados, integridade nas recomendações, paixão pelo universo automotivo e respeito total a cada cliente."
    }
};

const cardsVyron = document.querySelectorAll(".card[data-chave]");
const painelDetalhes = document.getElementById("painelDetalhes");
const painelTitulo = document.getElementById("painelTitulo");
const painelTexto = document.getElementById("painelTexto");
const fecharPainel = document.getElementById("fecharPainel");

function mostrarDetalhe(chave, cardClicado) {
    const dados = detalhesVyron[chave];
    if (!dados) return;

    const jaEstavaAtivo = cardClicado.classList.contains("ativo-card");
    cardsVyron.forEach((c) => c.classList.remove("ativo-card"));

    if (jaEstavaAtivo && painelDetalhes.classList.contains("aberto")) {
        painelDetalhes.classList.remove("aberto");
        return;
    }

    cardClicado.classList.add("ativo-card");
    painelTitulo.textContent = dados.titulo;
    painelTexto.textContent = dados.texto;
    painelDetalhes.classList.add("aberto");
}

cardsVyron.forEach((card) => {
    const chave = card.dataset.chave;
    card.addEventListener("click", () => mostrarDetalhe(chave, card));
});

if (fecharPainel) {
    fecharPainel.addEventListener("click", () => {
        painelDetalhes.classList.remove("aberto");
        cardsVyron.forEach((c) => c.classList.remove("ativo-card"));
    });
}
9. js/servicos.js (Script do Carrossel)
Controla a transição e passagem dos slides da página de serviços
.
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
