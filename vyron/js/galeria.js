document.addEventListener("DOMContentLoaded", function () {
    const botoesFiltro = document.querySelectorAll(".btn-filter");
    const itensGaleria = document.querySelectorAll(".gallery-item");

    if (botoesFiltro.length === 0) return;

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            // Remove classe ativa de todos os botões
            botoesFiltro.forEach(b => b.classList.remove("active"));
            
            // Adiciona classe ativa ao botão clicado
            this.classList.add("active");

            const categoria = this.getAttribute("onclick") ? 
                this.getAttribute("onclick").replace("filterGallery('", "").replace("')", "") : "todos";

            // Aplica visibilidade nos itens da galeria
            itensGaleria.forEach(function (item) {
                const itemCategoria = item.getAttribute("data-category");
                if (categoria === "todos" || itemCategoria === categoria) {
                    item.style.display = "block";
                    item.style.opacity = "1";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});
3. Atualização no orcamento.html
Substituição do botão simples pelo type="submit" correto para disparar as validações
:
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VYRON | Solicitar Orçamento</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <header class="cabecalho">
        <div class="logo"><a href="index.html">VYRON</a></div>
        <nav class="menu">
            <a href="index.html">Início</a>
            <a href="sobrenos.html">Sobre Nós</a>
            <a href="servicos.html">Serviços</a>
            <a href="galeria.html">Galeria</a>
            <a href="orcamento.html" class="ativo">Orçamento</a>
            <a href="fornecedores.html">Fornecedores</a>
        </nav>
    </header>

    <main class="principal">
        <section class="cdivpai">
            <div class="cdivesquerda" style="flex: 1;">
                <h2>Solicite seu Orçamento</h2>
                <form id="form-orcamento">
                    <label for="orc-nome">Nome Completo *</label>
                    <input type="text" id="orc-nome" placeholder="Digite seu nome" required>

                    <label for="orc-email">E-mail *</label>
                    <input type="email" id="orc-email" placeholder="seuemail@exemplo.com" required>

                    <label for="orc-telefone">Telefone / WhatsApp *</label>
                    <input type="tel" id="orc-telefone" placeholder="(51) 99999-9999" required>

                    <label for="orc-servico">Serviço Desejado *</label>
                    <select id="orc-servico" required>
                        <option value="">Selecione o serviço</option>
                        <option value="Lavagem Detalhada">Lavagem Detalhada</option>
                        <option value="Montagem">Montagem</option>
                        <option value="Manutenção Mecânica">Manutenção Mecânica</option>
                        <option value="Pintura Automotiva">Pintura Automotiva</option>
                        <option value="Polimento">Polimento</option>
                        <option value="Cristalização">Cristalização</option>
                    </select>

                    <label for="orc-mensagem">Mensagem / Detalhes do Veículo</label>
                    <textarea id="orc-mensagem" rows="4" placeholder="Informe o modelo do carro/moto e observações"></textarea>

                    <button type="submit" class="botao full-width">Enviar Mensagem</button>
                </form>
            </div>

            <div class="cdivdireita" style="flex: 1;">
                <h2>Nossa Localização</h2>
                <div class="map-placeholder" style="height: 200px; background: #051124; border: 2px solid #4f83f1; border-radius: 6px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
                    <span>📍 Canoas-RS</span>
                </div>
                <p><strong>Endereço:</strong> Av. Getúlio Vargas, 123 - Centro, Canoas - RS, 92010-240</p>
                <br>
                <a href="https://wa.me/5551999999999" target="_blank" class="btn-whatsapp">💬 Falar no WhatsApp</a>
            </div>
        </section>
    </main>

    <footer>
        <p>© 2026 VYRON - Vision in Motion. Todos os direitos reservados.</p>
    </footer>

    <script src="js/validacao.js"></script>
</body>
</html>
