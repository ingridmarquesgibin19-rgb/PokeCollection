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

