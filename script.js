// Variáveis do Herói
const nomeHeroi = "Lyra, A Guardiã da Luz";
const xpHeroi = 9500; // Mude este valor para testar: 500, 3000, 7500, 10001, etc.

let nivel; // Variável para armazenar o nível

// Estrutura de Decisão (Classificação)
if (xpHeroi < 1000) {
    nivel = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
    nivel = "Bronze";
} else if (xpHeroi >= 2001 && xpHeroi <= 5000) {
    nivel = "Prata";
} else if (xpHeroi >= 5001 && xpHeroi <= 7000) {
    nivel = "Ouro";
} else if (xpHeroi >= 7001 && xpHeroi <= 8000) {
    nivel = "Platina";
} else if (xpHeroi >= 8001 && xpHeroi <= 9000) {
    nivel = "Ascendente";
} else if (xpHeroi >= 9001 && xpHeroi <= 10000) {
    nivel = "Imortal";
} else { 
    nivel = "Radiante";
}

// Encontra o elemento HTML onde o resultado será exibido
const elementoResultado = document.getElementById("resultado-heroi");

// Constrói e insere a mensagem final no HTML
elementoResultado.innerHTML = `
    <p>O Herói de nome <strong>${nomeHeroi}</strong> com <strong>${xpHeroi} XP</strong></p>
    <p>está no nível de <span class="nivel-classificacao">${nivel}</span></p>
`;

// Opcional: Adiciona uma classe para estilização específica do nível
elementoResultado.classList.add(nivel.toLowerCase());