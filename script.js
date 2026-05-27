const button = document.getElementById("btn");

button.addEventListener("click", () => {
    button.innerText = "Carregando...";

    button.style.transform = "scale(0.95)";

    setTimeout(() => {
        button.innerText = "Bem-vindo!";
        button.style.transform = "scale(1)";
    }, 1000);
});