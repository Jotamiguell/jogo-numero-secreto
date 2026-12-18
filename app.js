alert("Boas-vindas ao jogo do número secreto!");

let numeroMaximo = parseInt(prompt("Digite o número máximo para o jogo:"));

// Correção 3: enquanto o número máximo for inválido, pede de novo
while (isNaN(numeroMaximo) || numeroMaximo < 1) {
    numeroMaximo = parseInt(prompt("Valor inválido! Digite um número inteiro maior que zero:"));
}

let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;
let desistiu = false;

while (chute != numeroSecreto) {
    let resposta = prompt(`Digite um número entre 1 e ${numeroMaximo}`);

    // Correção 2: se clicar em Cancelar, sai do jogo
    if (resposta === null) {
        desistiu = true;
        break;
    }

    // Correção 1: converte o chute para número
    chute = parseInt(resposta);

    // Correção 4: avisa quando o chute não é um número (e não conta tentativa)
    if (isNaN(chute)) {
        alert("Isso não é um número. Tente de novo.");
    } else if (chute == numeroSecreto) {
        break;
    } else {
        // Correção 6: mensagens mais claras
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        tentativas++;
    }
}

if (desistiu) {
    alert(`Que pena! O número secreto era ${numeroSecreto}.`);
} else {
    // Correção 5: singular ou plural com o operador ternário
    let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
    alert(`Parabéns! Você acertou o número secreto ${numeroSecreto} em ${tentativas} ${palavraTentativa}!`);
}