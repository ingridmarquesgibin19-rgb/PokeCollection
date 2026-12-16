
const listaPokemon = document.getElementById("lista-pokemon");
const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("carregar-mais");

// Pokémon escolhidos para a coleção Fada
const pokemonsFada = [
    "clefairy",
    "gardevoir",
    "jigglypuff",
    "wigglytuff",
    "sylveon",
    "togetic",
    "clefable",
    "togekiss",
    "flabebe",
    "floette",
    "florges",
    "swirlix",
    "slurpuff",
    "spritzee",
    "aromatisse",
    "dedenne",
    "mawile",
    "primarina",
    "comfey",
    "mimikyu",
    "hatterene",
    "alcremie",
    "impidimp",
    "morgrem",
    "grimmsnarl",
    "zacian"
];

// Controla a quantidade de Pokémon carregados
let quantidadeCarregada = 6;

// Busca os dados de cada Pokémon
async function buscarPokemon(nome) {

    const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome}`
    );

    if (!resposta.ok) {
        throw new Error("Não foi possível buscar os Pokémon.");
    }

    return await resposta.json();
}

// Mostra os Pokémon na tela
function mostrarPokemon(poke) {

    const imagem =
        poke.sprites.other["official-artwork"].front_default ||
        poke.sprites.front_default;

    const tipos = poke.types.map(tipo => {
        return `<span class="badge">${tipo.type.name}</span>`;
    }).join("");

    const hp = poke.stats.find(atributo => {
        return atributo.stat.name === "hp";
    }).base_stat;

    const numero = String(poke.id).padStart(3, "0");

    const altura = (poke.height / 10).toFixed(1);
    const peso = (poke.weight / 10).toFixed(1);

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
        <p class="numero">#${numero}</p>

        <img src="${imagem}" alt="${poke.name}">

        <h3>${poke.name.toUpperCase()}</h3>

        <div class="badges">
            ${tipos}
        </div>

        <div class="informacoes">
            <p>Altura: ${altura} m</p>
            <p>Peso: ${peso} kg</p>
            <p>HP: ${hp}</p>
        </div>
    `;

    listaPokemon.appendChild(card);
}

// Carrega os primeiros Pokémon
async function carregarPokemon() {

    try {

        mensagem.textContent = "Carregando Pokémon...";

        const resultados = await Promise.all(
            pokemonsFada.slice(0, quantidadeCarregada)
                .map(nome => buscarPokemon(nome))
        );

        listaPokemon.innerHTML = "";

        resultados.forEach(poke => {
            mostrarPokemon(poke);
        });

        mensagem.textContent = "";

    } catch (erro) {

        mensagem.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão.";

        mensagem.classList.add("erro");

        console.error(erro);
    }
}

// Carrega mais 6 Pokémon a cada clique
async function carregarMaisPokemon() {

    if (quantidadeCarregada >= pokemonsFada.length) {

        mensagem.textContent = "Todos os Pokémon já foram carregados!";

        botao.disabled = true;

        return;
    }

    botao.disabled = true;

    try {

        mensagem.textContent = "Carregando mais Pokémon...";

        const inicio = quantidadeCarregada;
        const fim = Math.min(inicio + 6, pokemonsFada.length);

        const novosPokemons = pokemonsFada.slice(inicio, fim);

        const resultados = await Promise.all(
            novosPokemons.map(nome => buscarPokemon(nome))
        );

        resultados.forEach(poke => {
            mostrarPokemon(poke);
        });

        quantidadeCarregada = fim;

        mensagem.textContent = "";

        if (quantidadeCarregada >= pokemonsFada.length) {

            botao.textContent = "Todos os Pokémon foram carregados";
            botao.disabled = true;

        }

    } catch (erro) {

        mensagem.textContent = "Erro ao carregar mais Pokémon.";

        mensagem.classList.add("erro");

        console.error(erro);

    }

    if (quantidadeCarregada < pokemonsFada.length) {
        botao.disabled = false;
    }
}

// Evento do botão
botao.addEventListener("click", carregarMaisPokemon);

// Inicia o carregamento
carregarPokemon();
