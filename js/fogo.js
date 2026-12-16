
 // ===== POKÉMON DA COLEÇÃO FOGO =====

const pokemonIds = [
    4, 37, 58, 77, 126, 136,
    5, 6, 38, 59, 78, 146,
    155, 156, 157, 218, 219, 240,
    244, 255, 256, 257, 390, 391,
    392, 467, 485, 498, 499, 500
];

const cards = document.querySelector("#cards-pokemon");
const mensagem = document.querySelector("#mensagem");
const quantidade = document.querySelector("#quantidade");
const botao = document.querySelector("#carregar-mais");

let quantidadeCarregada = 6;


// ===== FUNÇÃO PARA TRADUZIR OS TIPOS =====

function traduzirTipo(tipo) {

    const tipos = {
        fire: "Fogo",
        flying: "Voador",
        normal: "Normal",
        ground: "Terra",
        rock: "Pedra",
        fighting: "Lutador",
        poison: "Veneno",
        bug: "Inseto",
        ghost: "Fantasma",
        steel: "Aço",
        electric: "Elétrico",
        water: "Água",
        grass: "Planta",
        ice: "Gelo",
        psychic: "Psíquico",
        dragon: "Dragão",
        dark: "Sombrio",
        fairy: "Fada"
    };

    return tipos[tipo] || tipo;
}


// ===== BUSCAR POKÉMON NA API =====

async function buscarPokemon(id) {

    const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
    );

    if (!resposta.ok) {
        throw new Error("Erro ao buscar Pokémon.");
    }

    return await resposta.json();
}


// ===== CRIAR CARD DO POKÉMON =====

function criarCard(pokemon) {

    const nome = pokemon.name.toUpperCase();

    const numero = String(pokemon.id).padStart(3, "0");

    const imagem =
        pokemon.sprites.other["official-artwork"].front_default ||
        pokemon.sprites.front_default;

    const altura = pokemon.height / 10;

    const peso = pokemon.weight / 10;

    const hp = pokemon.stats.find(
        atributo => atributo.stat.name === "hp"
    ).base_stat;

    const tipos = pokemon.types.map(
        item => traduzirTipo(item.type.name)
    );

    const card = document.createElement("article");

    card.classList.add("card-pokemon");

    card.innerHTML = `

        <span class="numero">#${numero}</span>

        <h3>${nome}</h3>

        <img
            src="${imagem}"
            alt="${nome}"
            loading="lazy"
        >

        <div class="badges">

            ${tipos.map(tipo =>
                `<span class="badge">${tipo}</span>`
            ).join("")}

        </div>

        <div class="informacoes">

            <p>Altura: ${altura.toFixed(1)} m</p>

            <p>Peso: ${peso.toFixed(1)} kg</p>

            <p>HP: ${hp}</p>

        </div>

    `;

    cards.appendChild(card);
}


// ===== ATUALIZAR QUANTIDADE =====

function atualizarQuantidade() {

    quantidade.textContent =
        `${quantidadeCarregada} Pokémon encontrados na coleção!`;

}


// ===== CARREGAR PRIMEIROS POKÉMON =====

async function buscarPokemons() {

    try {

        mensagem.textContent = "Carregando Pokémon...";

        const primeirosIds = pokemonIds.slice(
            0,
            quantidadeCarregada
        );

        const pokemons = await Promise.all(
            primeirosIds.map(id => buscarPokemon(id))
        );

        cards.innerHTML = "";

        pokemons.forEach(pokemon => {
            criarCard(pokemon);
        });

        mensagem.textContent = "";

        atualizarQuantidade();

    } catch (erro) {

        mensagem.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão e tente novamente.";

        console.error("Erro:", erro);

    }

}


// ===== CARREGAR MAIS 6 POKÉMON =====

async function carregarMaisPokemon() {

    if (quantidadeCarregada >= pokemonIds.length) {

        mensagem.textContent =
            "Todos os Pokémon já foram carregados!";

        botao.disabled = true;

        return;
    }

    botao.disabled = true;

    try {

        mensagem.textContent = "Carregando mais Pokémon...";

        const inicio = quantidadeCarregada;

        const fim = Math.min(
            inicio + 6,
            pokemonIds.length
        );

        const novosIds = pokemonIds.slice(inicio, fim);

        const novosPokemons = await Promise.all(
            novosIds.map(id => buscarPokemon(id))
        );

        novosPokemons.forEach(pokemon => {
            criarCard(pokemon);
        });

        quantidadeCarregada = fim;

        atualizarQuantidade();

        mensagem.textContent = "";

        if (quantidadeCarregada >= pokemonIds.length) {

            botao.textContent = "Todos os Pokémon foram carregados";

        }

    } catch (erro) {

        mensagem.textContent =
            "Não foi possível carregar mais Pokémon.";

        console.error("Erro:", erro);

    }

    botao.disabled = quantidadeCarregada >= pokemonIds.length;

}


// ===== EVENTO DO BOTÃO =====

botao.addEventListener("click", carregarMaisPokemon);


// ===== INICIAR PROGRAMA =====

buscarPokemons();
