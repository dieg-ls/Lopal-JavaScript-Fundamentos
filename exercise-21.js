// 21. Escada de blocos. Leia uma altura N e desenhe uma escada com # alinhada à direita. Proibido usar repeat().
let altura = Number(prompt("Digite a altura N da escada: "));

for (let linha = 1; linha <= altura; linha++) {
    let texto = "";

    for (let espaco = 1; espaco <= altura - linha; espaco++) {
        texto += " ";
    }

    for (let bloco = 1; bloco <= linha; bloco++) {
        texto += "#";
    }

    console.log(texto);
}
