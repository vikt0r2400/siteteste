// ================================
// BOTÃO DE TEMA
// ================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀️ Tema claro";

    } else {

        themeButton.textContent = "🌙 Tema escuro";

    }

});


// ================================
// ANIMAÇÃO DOS CARDS
// ================================

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {

        card.style.transition = "opacity 0.5s ease, transform 0.5s ease";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, 100 * index);

});
