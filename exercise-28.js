// 28. Quando o dinheiro dobra? Leia o valor investido e a taxa de rendimento mensal. Exiba quantos meses são necessários para o valor dobrar.
let valorinicial = Number(prompt("Digite o valor investido (R$): "));
let taxapercent = Number(prompt("Digite a taxa de rendimento mensal (%): "));

let taxa = taxapercent / 100;
let meta = valorinicial * 2;
let saldo = valorinicial;
let meses = 0;

if (valorinicial <= 0 || taxa <= 0) {
    console.log("O valor investido e a taxa devem ser maiores que zero.");
} else {
    while (saldo < meta) {
        saldo += saldo * taxa;
        meses++;
    }

    console.log(`Valor inicial: R$ ${valorinicial.toFixed(2)}`);
    console.log(`Meta (dobro): R$ ${meta.toFixed(2)}`);
    console.log(`Foram necessarios ${meses} mes(es) para dobrar o valor (saldo final: R$ ${saldo.toFixed(2)}).`);
}
