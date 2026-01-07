// Instruções para entrega
// # 1️⃣ Desafio Classificador de nível de Herói

// **O Que deve ser utilizado**
// - Variáveis
// - Operadores
// - Laços de repetição
// - Estruturas de decisões

// ## Objetivo

// Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:
// Se XP for menor do que 1.000 = Ferro
// Se XP for entre 1.001 e 2.000 = Bronze
// Se XP for entre 2.001 e 5.000 = Prata
// Se XP for entre 5.001 e 7.000 = Ouro
// Se XP for entre 7.001 e 8.000 = Platina
// Se XP for entre 8.001 e 9.000 = Ascendente
// Se XP for entre 9.001 e 10.000= Imortal
// Se XP for maior ou igual a 10.001 = Radiante

// ## Saída
// Ao final deve se exibir uma mensagem:
// "O Herói de nome **{nome}** está no nível de **{nivel}**"


// Bons estudos 😉


let nameHero = "Astonishing Blaze";
let xpHero = 5892;
let levelHero = 'Ferro';

if (xpHero <= 1000) {
    levelHero = "Ferro";
} else if (xpHero >= 1001 && xpHero <= 2000) {
    levelHero = "Bronze";
} else if (xpHero >= 2001 && xpHero <= 5000) {
    levelHero = "Prata";
} else if (xpHero >= 5001 && xpHero <= 7000) {
    levelHero = "Ouro";
} else if (xpHero >= 7001 && xpHero <= 9000) {
    levelHero = "Platina";
} else if (xpHero >= 9001 && xpHero <= 10000) {
    levelHero = "Ascendente";
} else if (xpHero >= 10001) {
    levelHero = "Imortal";
} else {
    levelHero = "Radiante";
}

console.log('O Herói de nome ' + nameHero + ' está no nível de ' + levelHero);