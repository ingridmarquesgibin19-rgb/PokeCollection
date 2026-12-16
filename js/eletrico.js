
const listaPokemon = document.querySelector("#lista-pokemon");
const carregando = document.querySelector("#carregando");
const erro = document.querySelector("#erro");
const botao = document.querySelector("#carregar-mais");
const quantidade = document.querySelector("#quantidade");


// TRADUZIR OS TIPOS DOS POKÉMON

const nomesTipos = {
    electric: "Elétrico",
    water: "Água",
    fire: "Fogo",
    fairy: "Fada",
    normal: "Normal",
    flying: "Voador",
    ground: "Terra",
    rock: "Pedra",
    fighting: "Lutador",
    poison: "Veneno",
    bug: "Inseto",
    ghost: "Fantasma",
    steel: "Aço",
    grass: "Planta",
    ice: "Gelo",
    psychic: "Psíquico",
    dragon: "Dragão",
    dark: "Sombrio"
};


// CONTROLE DOS POKÉMON

let todosPokemons = [];
let quantidadeCarregada = 0;
const limite = 6;


// BUSCAR OS POKÉMON DO TIPO ELÉTRICO

async function buscarPokemon() {

    try {

        carregando.style.display = "block";
        erro.textContent = "";

        const resposta = await fetch(
            "https://pokeapi.co/api/v2/type/electric"
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível acessar a API.");
        }

        const dados = await resposta.json();

        // Guardar todos os Pokémon do tipo elétrico
        todosPokemons = dados.pokemon.map(item => item.pokemon);

        // Organizar por número da Pokédex
        todosPokemons.sort((a, b) => {
            const idA = Number(a.url.split("/").filter(Boolean).pop());
            const idB = Number(b.url.split("/").filter(Boolean).pop());

            return idA - idB;
        });

        // Carregar os primeiros 6
        await carregarMaisPokemon();

    } catch (error) {

        carregando.style.display = "none";

        erro.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão com a internet e tente novamente.";

        console.log(error);

    }

}


// BUSCAR OS DETALHES DOS POKÉMON

async function buscarDetalhesPokemon(item) {

    const respostaPokemon = await fetch(item.url);

    if (!respostaPokemon.ok) {
        throw new Error("Erro ao buscar os Pokémon.");
    }

    return await respostaPokemon.json();

}


// CRIAR OS CARDS

function criarCard(pokemon) {

    const nome = pokemon.name.toUpperCase();

    const numero = pokemon.id.toString().padStart(3, "0");

    const imagem =
        pokemon.sprites.other["official-artwork"].front_default
        || pokemon.sprites.front_default;

    // TIPOS DO POKÉMON

    const tipos = pokemon.types.map((item) => {

        return nomesTipos[item.type.name] || item.type.name;

    });

    // ALTURA E PESO

    const altura = (pokemon.height / 10).toFixed(1).replace(".", ",");

    const peso = (pokemon.weight / 10).toFixed(1).replace(".", ",");

    // PONTOS DE VIDA (HP)

    const hp = pokemon.stats.find((item) => {

        return item.stat.name === "hp";

    }).base_stat;

    // ADICIONAR O CARD NA PÁGINA

    listaPokemon.innerHTML += `

        <div class="card-pokemon">

            <p class="numero-pokemon">
                #${numero}
            </p>

            <img
                class="imagem-pokemon"
                src="${imagem}"
                alt="${nome}"
                loading="lazy"
            >

            <h3 class="nome-pokemon">
                ${nome}
            </h3>

            <div class="tipos-pokemon">

                ${tipos.map((tipo) => `
                    <span class="tipo">${tipo}</span>
                `).join("")}

            </div>

            <div class="informacoes-pokemon">

                <div>
                    <span>Altura</span>
                    <strong>${altura} m</strong>
                </div>

                <div>
                    <span>Peso</span>
                    <strong>${peso} kg</strong>
                </div>

                <div>
                    <span>HP</span>
                    <strong>${hp}</strong>
                </div>

            </div>

        </div>
    `;

}


// CARREGAR MAIS 6 POKÉMON

async function carregarMaisPokemon() {

    if (quantidadeCarregada >= todosPokemons.length) {

        botao.disabled = true;
        botao.textContent = "Todos os Pokémon foram carregados!";

        return;
    }

    botao.disabled = true;
    carregando.style.display = "block";
    erro.textContent = "";

    try {

        const inicio = quantidadeCarregada;
        const fim = Math.min(inicio + limite, todosPokemons.length);

        const selecionados = todosPokemons.slice(inicio, fim);

        const detalhesPokemon = await Promise.all(

            selecionados.map(item => buscarDetalhesPokemon(item))

        );

        detalhesPokemon.forEach(pokemon => {
            criarCard(pokemon);
        });

        quantidadeCarregada = fim;

        quantidade.textContent =
            `${quantidadeCarregada} Pokémon encontrados na coleção!`;

        carregando.style.display = "none";

        if (quantidadeCarregada >= todosPokemons.length) {

            botao.disabled = true;
            botao.textContent = "Todos os Pokémon foram carregados!";

        } else {

            botao.disabled = false;

        }

    } catch (error) {

        carregando.style.display = "none";

        erro.textContent =
            "Não foi possível carregar mais Pokémon. Tente novamente.";

        botao.disabled = false;

        console.log(error);

    }

}


// EVENTO DO BOTÃO

botao.addEventListener("click", carregarMaisPokemon);


// INICIAR PROGRAMA

buscarPokemon();
