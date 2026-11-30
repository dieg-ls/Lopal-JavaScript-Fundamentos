// Bilheteria do cinema. Ingresso de R$ 40. Leia idade, se é estudante (s/n) e o dia da semana. Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante. Às terças, todos pagam meia. Exiba o valor final.
let ingresso = 40;
let idade = Number(prompt("Digite a sua idade: "));
let estudante = prompt("Digite se voce é estudante (s/n): ");
let semana = prompt("Digite o dia da semana: (domingo, segunda, terca, quarta, quinta, sexta, sabado");
if(idade < 12 || idade >= 60 || estudante == "s" || semana == "terca"){
    console.log(`Voce vai pode pagar meia. O valor é: ${ingresso / 2}`);
}else{
    console.log(`Voce não pode pagar meia. O valor é: ${ingresso}`);
}