console.log("Arquivo script.js externo carregado com sucesso!");

const titulo = document.getElementById("titulo-principal");
titulo.addEventListener("mouseover", () => {
    titulo.style.color = "#0066cc";
});
titulo.addEventListener("mouseout", () => {
    titulo.style.color = "#000000";
});
