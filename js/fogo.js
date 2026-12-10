
// ===== POKÉMON DA COLEÇÃO FOGO =====

const pokemonIds = [4, 37, 58, 77, 126, 136];

const cards = document.querySelector("#cards-pokemon");

const mensagem = document.querySelector("#mensagem");

const quantidade = document.querySelector("#quantidade");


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

async function buscarPokemon() {

    try {

        mensagem.textContent = "Carregando Pokémon...";

        // Realiza seis consultas ao mesmo tempo
        const respostas = await Promise.all(

            pokemonIds.map(id =>

                fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

            )

        );

        // Verifica se ocorreu algum erro
        if (respostas.some(resposta => !resposta.ok)) {

            throw new Error("Erro ao buscar Pokémon.");

        }

        // Transforma as respostas em JSON
        const pokemons = await Promise.all(

            respostas.map(resposta => resposta.json())

        );

        // Limpa a mensagem de carregamento
        mensagem.textContent = "";

        quantidade.textContent =
            `${pokemons.length} Pokémon encontrados na coleção!`;

        // Limpa os cards anteriores
        cards.innerHTML = "";

        // Cria os cards
        pokemons.forEach(pokemon => {

            // Nome em letras maiúsculas
            const nome = pokemon.name.toUpperCase();

            // Número de identificação
            const numero = String(pokemon.id).padStart(3, "0");

            // Imagem oficial
            const imagem =
                pokemon.sprites.other["official-artwork"].front_default;

            // Conversão da altura
            const altura = pokemon.height / 10;

            // Conversão do peso
            const peso = pokemon.weight / 10;

            // Busca o HP
            const hp = pokemon.stats.find(

                atributo => atributo.stat.name === "hp"

            ).base_stat;

            // Busca os tipos
            const tipos = pokemon.types.map(

                item => traduzirTipo(item.type.name)

            );

            // Criação do elemento
            const card = document.createElement("article");

            card.classList.add("card-pokemon");

            // Conteúdo do card
            card.innerHTML = `

                <span class="numero">#${numero}</span>

                <h3>${nome}</h3>

                <img
                    src="${imagem}"
                    alt="${nome}"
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

        });

    } catch (erro) {

        mensagem.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão e tente novamente.";

        quantidade.textContent = "";

        console.error("Erro:", erro);

    }

}


// ===== INICIAR PROGRAMA =====

buscarPokemon();
