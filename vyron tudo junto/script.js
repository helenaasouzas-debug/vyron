// Navegação entre páginas/seções (SPA)
function navigate(pageId) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove classe ativa dos links de navegação
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // Ativa a seção selecionada
    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Rola para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filtro da Galeria de Fotos
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.btn-filter');

    // Atualiza botões
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filtra itens
    items.forEach(item => {
        if (category === 'todos' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Submissão do Formulário de Orçamento
function handleBudgetSubmit(event) {
    event.preventDefault();
    const nome = document.getElementById('orc-nome').value;
    alert(`Obrigado, ${nome}! Solicitação de orçamento enviada com sucesso. Entraremos em contato em breve.`);
    document.getElementById('form-orcamento').reset();
}

// Submissão do Formulário de Fornecedores
function handleSupplierSubmit(event) {
    event.preventDefault();
    const empresa = document.getElementById('forn-empresa').value;
    alert(`Cadastro da empresa "${empresa}" realizado com sucesso! Nossa equipe comercial analisará sua proposta.`);
    document.getElementById('form-fornecedor').reset();
}
