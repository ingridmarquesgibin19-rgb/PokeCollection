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

    }}


    // Verifica se ocorreu algum erro
        if (respostas.some(resposta => !resposta.ok)) {


            throw new Error("Erro ao buscar Pokémon.");


        }


        // Transforma as respostas em JSON
        const pokemons = await Promise.all(


            respostas.map(resposta => resposta.json())


        );



