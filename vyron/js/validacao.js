document.addEventListener("DOMContentLoaded", function () {
    // -------------------------------------------------------------
    // SELEÇÃO AUTOMÁTICA DA PÁGINA ATUAL NO HEADER
    // -------------------------------------------------------------
    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
    const linksHeader = document.querySelectorAll(".menu a");

    linksHeader.forEach(link => {
        const hrefLink = link.getAttribute("href");
        if (hrefLink === paginaAtual) {
            link.classList.add("ativo");
        } else {
            link.classList.remove("ativo");
        }
    });

    // (Mantenha aqui o restante das validações de formulário que já tínhamos feito)
});
    // -------------------------------------------------------------
    // 1. MÁSCARA AUTOMÁTICA DE TELEFONE / WHATSAPP
    // -------------------------------------------------------------
    const campoTelefone = document.getElementById("orc-telefone");
    if (campoTelefone) {
        campoTelefone.addEventListener("input", function (e) {
            let valor = e.target.value.replace(/\D/g, ""); // Remove não dígitos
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

    // -------------------------------------------------------------
    // 2. VALIDAÇÃO DO FORMULÁRIO DE ORÇAMENTO (orcamento.html)
    // -------------------------------------------------------------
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

    // -------------------------------------------------------------
    // 3. VALIDAÇÃO DO FORMULÁRIO DE FORNECEDORES (fornecedores.html)
    // -------------------------------------------------------------
    const formFornecedor = document.getElementById("form-fornecedor");
    if (formFornecedor) {
        formFornecedor.addEventListener("submit", function (e) {
            e.preventDefault();
            const empresa = document.getElementById("forn-empresa").value.trim();
            const contato = document.getElementById("forn-contato").value.trim();
            const materiais = document.getElementById("forn-materiais").value.trim();
            const precos = document.getElementById("forn-precos").value.trim();

            if (!empresa || !contato || !materiais || !precos) {
                alert("⚠️ Por favor, preencha todas as informações sobre sua empresa e os materiais a fornecer.");
                return;
            }

            if (materiais.length < 5) {
                alert("⚠️ Por favor, detalhe melhor os materiais/insumos que sua empresa deseja fornecer.");
                return;
            }

            alert(`✅ Proposta da empresa "${empresa}" recebida com sucesso!\nNossa equipe comercial em Canoas-RS analisará a tabela de preços enviada.`);
            formFornecedor.reset();
        });
    }
});
