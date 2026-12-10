const listaPokemon = document.querySelector("#lista-pokemon");
const carregando = document.querySelector("#carregando");
const erro = document.querySelector("#erro");




// TRADUZIR OS TIPOS DOS POKÉMON


const nomesTipos = {
    electric: "Elétrico",
    water: "Água",
    fire: "Fogo",
    fairy: "Fada"
};




// BUSCAR OS POKÉMON ELÉTRICOS


async function buscarPokemon() {


    try {


        // BUSCAR O TIPO ELÉTRICO NA API


        const resposta = await fetch(
            "https://pokeapi.co/api/v2/type/electric"
        );


        if (!resposta.ok) {
            throw new Error("Não foi possível acessar a API.");
        }


        const dados = await resposta.json();




        // SELECIONAR OS SEIS PRIMEIROS POKÉMON


        const pokemonSelecionados = dados.pokemon.slice(0, 6);




        // BUSCAR AS INFORMAÇÕES DE CADA POKÉMON


        const detalhesPokemon = await Promise.all(


            pokemonSelecionados.map(async (item) => {


                const respostaPokemon = await fetch(item.pokemon.url);


                if (!respostaPokemon.ok) {
                    throw new Error("Erro ao buscar os Pokémon.");
                }


                return await respostaPokemon.json();


            })


        );




        // MOSTRAR OS SEIS CARDS


        detalhesPokemon.forEach((pokemon) => {


            criarCard(pokemon);


        });




        carregando.style.display = "none";


    }


    catch (error) {


        carregando.style.display = "none";


        erro.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão com a internet e tente novamente.";


        console.log(error);


    }


}




// CRIAR OS CARDS


function criarCard(pokemon) {


    // NOME EM LETRAS MAIÚSCULAS


    const nome = pokemon.name.toUpperCase();




    // NÚMERO DO POKÉMON


    const numero = pokemon.id.toString().padStart(3, "0");




    // IMAGEM OFICIAL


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




// EXECUTAR A BUSCA


buscarPokemon();
