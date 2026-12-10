// ===== EFEITO NOS CARDS =====
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

// ===== NAVEGAÇÃO ATIVA =====
const links = document.querySelectorAll(".navbar nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(item => {
            item.classList.remove("ativo");
        });


        link.classList.add("ativo");
    });
});



// ===== ANIMAÇÃO AO ROLAR A PÁGINA =====
const secoes = document.querySelectorAll(
    ".banner, .colecoes, .sobre-api"
);


const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.15
});


secoes.forEach(secao => {
    observador.observe(secao);
});



