

// elementos do HTML


const container = document.getElementById("pokemon-container");


const mensagem = document.getElementById("mensagem");




// lista de pokemons do tipo agua


const pokemonAgua = [
    "squirtle",
    "wartortle",
    "blastoise",
    "psyduck",
    "golduck",
    "lapras"
];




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


                <section class="info">
                    <strong>TIPO</strong>
                    ÁGUA
                </section>


            </section>


        </article>


    `;
}




// FUNÇÃO PRINCIPAL PARA CARREGAR A COLEÇÃO


async function carregarPokemon() {


    try {


        mensagem.textContent = "Carregando Pokémon...";


        mensagem.classList.remove("erro");


        container.innerHTML = "";


        const resultados = await Promise.all(


            pokemonAgua.map(nome => buscarPokemon(nome))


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




// EXECUTAR A FUNÇÃO


carregarPokemon();
