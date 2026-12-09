// 13. Nota com bônus de presença. Leia duas notas e a frequência em %. Com frequência abaixo de 75%, reprova direto. Com frequência acima de 90%, a média ganha +0,5 (sem passar de 10). Depois aplique: 6 ou mais aprovado, abaixo disso reprovado.

let notaum = Number(prompt("Digite a primeira nota(0 a 10): "));
let notadois = Number(prompt("Digite a segunda nota(0 a 10): "));
let freq = Number(prompt("Digite a sua frequencia(0 a 100): "));
let media = ((notaum + notadois)/2).toFixed(1);
if(freq < 75){
    console.log("Reprovado por baixa frquencia.");
}else if(freq > 90){
    media = media + 0.5;
    if(media > 10){
        media = 10;
    }
}

if(media >= 6){
    console.log(`Aprovado com ${media} de media`)
}else{
    console.log(`Reprovado com ${media} de media`)
}