// 25. Apuração da eleição do grêmio. Leia a quantidade de votos e depois cada voto (1, 2 ou 3 para candidatos, 0 para nulo). Exiba o total de cada um, os nulos, o vencedor ou se houve empate.
let qtdvotos = Number(prompt("Digite a quantidade de votos: "));

let cand1 = 0;
let cand2 = 0;
let cand3 = 0;
let nulos = 0;

for (let i = 1; i <= qtdvotos; i++) {
    let voto = Number(prompt(`Voto ${i} de ${qtdvotos} (1, 2, 3 para candidatos ou 0 para nulo): `));

    switch (voto) {
        case 1:
            cand1++;
            break;
        case 2:
            cand2++;
            break;
        case 3:
            cand3++;
            break;
        case 0:
            nulos++;
            break;
        default:
            console.log("Voto invalido (nao contabilizado).");
            break;
    }
}

console.log(`Candidato 1: ${cand1} voto(s)`);
console.log(`Candidato 2: ${cand2} voto(s)`);
console.log(`Candidato 3: ${cand3} voto(s)`);
console.log(`Votos nulos: ${nulos} voto(s)`);

if (cand1 > cand2 && cand1 > cand3) {
    console.log(`Vencedor: Candidato 1 com ${cand1} voto(s)!`);
} else if (cand2 > cand1 && cand2 > cand3) {
    console.log(`Vencedor: Candidato 2 com ${cand2} voto(s)!`);
} else if (cand3 > cand1 && cand3 > cand2) {
    console.log(`Vencedor: Candidato 3 com ${cand3} voto(s)!`);
} else if (cand1 === 0 && cand2 === 0 && cand3 === 0) {
    console.log("Nenhum candidato recebeu votos validos.");
} else if (cand1 === cand2 && cand2 === cand3) {
    console.log(`Houve empate triplo entre os candidatos 1, 2 e 3 com ${cand1} voto(s) cada!`);
} else if (cand1 === cand2 && cand1 > cand3) {
    console.log(`Houve empate entre Candidato 1 e Candidato 2 com ${cand1} voto(s) cada!`);
} else if (cand1 === cand3 && cand1 > cand2) {
    console.log(`Houve empate entre Candidato 1 e Candidato 3 com ${cand1} voto(s) cada!`);
} else {
    console.log(`Houve empate entre Candidato 2 e Candidato 3 com ${cand2} voto(s) cada!`);
}
