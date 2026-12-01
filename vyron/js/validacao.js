document.addEventListener("DOMContentLoaded", function () {
    // 1. MÁSCARA AUTOMÁTICA DE TELEFONE
    const campoTelefone = document.getElementById("orc-telefone");
    if (campoTelefone) {
        campoTelefone.addEventListener("input", function (e) {
            let valor = e.target.value.replace(/\D/g, "");
            if (valor.length > 11) valor = valor.slice(0, 11);

            if (valor.length > 6) {
                valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
            } else if (valor.length > 2) {
                valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
            } else if (valor.length > 0) {
                valor = `(${valor}`;
            }
            e.target.value = valor;
        });
    }

    // 2. VALIDAÇÃO DO FORMULÁRIO DE ORÇAMENTO
    const formOrcamento = document.getElementById("form-orcamento");
    if (formOrcamento) {
        formOrcamento.addEventListener("submit", function (e) {
            e.preventDefault();
            const nome = document.getElementById("orc-nome").value.trim();
            const email = document.getElementById("orc-email").value.trim();
            const telefone = document.getElementById("orc-telefone").value.trim();
            const servico = document.getElementById("orc-servico").value;

            if (!nome || !email || !telefone || !servico) {
                alert("⚠️ Por favor, preencha todos os campos obrigatórios (*).");
                return;
            }

            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert("⚠️ Informe um endereço de e-mail válido.");
                return;
            }

            if (telefone.replace(/\D/g, "").length < 10) {
                alert("⚠️ Informe um número de telefone com DDD válido.");
                return;
            }

            alert(`✅ Obrigado, ${nome}! Sua solicitação para "${servico}" foi enviada com sucesso.\nEntraremos em contato via WhatsApp/E-mail em breve.`);
            formOrcamento.reset();
        });
    }
});
