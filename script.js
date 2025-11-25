let cardContainer = document.querySelector(".card-container");

async function iniciarBusca() {
    const termoBusca = document.querySelector('input[type="text"]').value.toLowerCase();
    cardContainer.innerHTML = ''; // Limpa os resultados anteriores

    try {
        const resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error(`Erro ao carregar o arquivo de dados: ${resposta.statusText}`);
        }
        const todosOsDados = await resposta.json(); // Renomeado para evitar conflito e clareza

        const resultados = todosOsDados.filter(item =>
            item.nome.toLowerCase().includes(termoBusca) ||
            item.descricao.toLowerCase().includes(termoBusca) // Adiciona busca na descrição
        );

        if (resultados.length === 0) {
            cardContainer.innerHTML = '<p>Nenhum resultado encontrado para sua busca.</p>';
        } else {
            renderizarCards(resultados);
        }
    } catch (error) {
        console.error('Falha na busca:', error);
        cardContainer.innerHTML = '<p>Ocorreu um erro ao realizar a busca. Tente novamente mais tarde.</p>';
    }
}

function renderizarCards(items) { // Renomeado parâmetro para 'items' para clareza
    items.forEach(item => {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p>${item.data_criacao}</p>
            <p>${item.descricao}</p>
            <p>${item.tags}</p>
            <a href="${item.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    });
}

// Adiciona um listener para a tecla "Enter" no campo de busca
document.querySelector('input[type="text"]').addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        iniciarBusca();
    }
});
