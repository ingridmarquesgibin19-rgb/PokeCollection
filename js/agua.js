
// elementos do HTML

const container = document.getElementById("pokemon-container");
const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("carregar-mais");


// lista de pokemons do tipo agua

const pokemonAgua = [
    "squirtle",
    "wartortle",
    "blastoise",
    "psyduck",
    "golduck",
    "lapras",
    "magikarp",
    "gyarados",
    "vaporeon",
    "totodile",
    "croconaw",
    "feraligatr",
    "mudkip",
    "marshtomp",
    "swampert",
    "feebas",
    "milotic",
    "piplup",
    "prinplup",
    "empoleon",
    "oshawott",
    "dewott",
    "samurott",
    "froakie",
    "frogadier",
    "greninja"
];


// controlar os pokemons carregados

let quantidadeCarregada = 6;


// função para buscar os dados do pokemon na API

async function buscarPokemon(nome) {

    const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome}`
    );

    if (!resposta.ok) {
        throw new Error("Erro ao buscar Pokémon.");
    }

    return await resposta.json();
}


// função para criar a carta do pokemon

function criarCarta(pokemon) {

    const numero = String(pokemon.id).padStart(3, "0");

    const nome = pokemon.name.toUpperCase();

    const imagem =
        pokemon.sprites.other["official-artwork"].front_default ||
        pokemon.sprites.front_default;

    const altura = pokemon.height / 10;

    const peso = pokemon.weight / 10;

    const hp = pokemon.stats.find(
        atributo => atributo.stat.name === "hp"
    ).base_stat;

    const tipos = pokemon.types.map(tipo => {

        return `
            <span class="badge">
                ${tipo.type.name.toUpperCase()}
            </span>
        `;

    }).join("");

    return `

        <article class="carta">

            <section class="numero">
                #${numero}
            </section>

            <h3>${nome}</h3>

            <img
                class="imagem-pokemon"
                src="${imagem}"
                alt="${nome}"
                loading="lazy"
            >

            <section class="badges">
                ${tipos}
            </section>

            <section class="informacoes">

                <section class="info">
                    <strong>ALTURA</strong>
                    ${altura.toFixed(1).replace(".", ",")} m
                </section>

                <section class="info">
                    <strong>PESO</strong>
                    ${peso.toFixed(1).replace(".", ",")} kg
                </section>

                <section class="info">
                    <strong>HP</strong>
                    ${hp}
                </section>

            </section>

        </article>

    `;
}


// FUNÇÃO PRINCIPAL PARA CARREGAR OS POKEMONS

async function carregarPokemon() {

    try {

        mensagem.textContent = "Carregando Pokémon...";

        mensagem.classList.remove("erro");

        const novosPokemons = pokemonAgua.slice(
            0,
            quantidadeCarregada
        );

        const resultados = await Promise.all(
            novosPokemons.map(nome => buscarPokemon(nome))
        );

        container.innerHTML = resultados
            .map(pokemon => criarCarta(pokemon))
            .join("");

        mensagem.textContent =
            `${resultados.length} Pokémon encontrados na coleção!`;

    } catch (erro) {

        console.error("Erro:", erro);

        mensagem.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão e tente novamente.";

        mensagem.classList.add("erro");

    }

}


// FUNÇÃO PARA CARREGAR MAIS 6 POKEMONS

async function carregarMaisPokemon() {

    if (quantidadeCarregada >= pokemonAgua.length) {

        mensagem.textContent = "Todos os Pokémon já foram carregados!";

        botao.disabled = true;

        return;
    }

    botao.disabled = true;

    try {

        mensagem.textContent = "Carregando mais Pokémon...";

        const inicio = quantidadeCarregada;
        const fim = quantidadeCarregada + 6;

        const novosPokemons = pokemonAgua.slice(inicio, fim);

        const resultados = await Promise.all(
            novosPokemons.map(nome => buscarPokemon(nome))
        );

        container.innerHTML += resultados
            .map(pokemon => criarCarta(pokemon))
            .join("");

        quantidadeCarregada = fim;

        mensagem.textContent =
            `${quantidadeCarregada} Pokémon encontrados na coleção!`;

        if (quantidadeCarregada >= pokemonAgua.length) {

            botao.disabled = true;

            botao.textContent = "Todos os Pokémon foram carregados";

        }

    } catch (erro) {

        console.error("Erro:", erro);

        mensagem.textContent =
            "Erro ao carregar mais Pokémon.";

        mensagem.classList.add("erro");

    }

    botao.disabled = quantidadeCarregada >= pokemonAgua.length;

}


// EVENTO DO BOTÃO

botao.addEventListener("click", carregarMaisPokemon);


// EXECUTAR A FUNÇÃO

carregarPokemon();
