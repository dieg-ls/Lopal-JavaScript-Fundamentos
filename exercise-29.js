// 29. O computador adivinha. O usuário pensa em um número de 1 a 100. O programa chuta e o usuário responde maior, menor ou acertou. O programa deve sempre chutar o meio do intervalo restante. Exiba em quantas tentativas acertou.
let min = 1;
let max = 100;
let tentativas = 0;
let resposta = "";

while (resposta !== "acertou" && min <= max) {
    let chute = Math.floor((min + max) / 2);
    tentativas++;

    resposta = prompt(`Tentativa ${tentativas}: O numero pensado e ${chute}? (maior / menor / acertou): `).trim().toLowerCase();

    if (resposta === "maior") {
        min = chute + 1;
    } else if (resposta === "menor") {
        max = chute - 1;
    } else if (resposta === "acertou") {
        console.log(`Acertei! O numero e ${chute} e levei ${tentativas} tentativa(s).`);
    } else {
        console.log("Resposta invalida. Digite apenas 'maior', 'menor' ou 'acertou'.");
        tentativas--;
    }
}

if (min > max && resposta !== "acertou") {
    console.log("Intervalo esgotado! Houve alguma contradicao nas respostas 'maior' e 'menor'.");
}
