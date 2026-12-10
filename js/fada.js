const listaPokemon = document.getElementById("lista-pokemon");
const mensagem = document.getElementById("mensagem");


// Pokémon escolhidos para a coleção Fada
const pokemonsFada = [
    "clefairy",
    "gardevoir",
    "jigglypuff",
    "wigglytuff",
    "sylveon",
    "togetic"
];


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


// Carrega todos os Pokémon
async function carregarPokemon() {


    try {


        mensagem.textContent = "Carregando Pokémon...";


        const resultados = await Promise.all(
            pokemonsFada.map(nome => buscarPokemon(nome))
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


// Inicia o carregamento
carregarPokemon();


