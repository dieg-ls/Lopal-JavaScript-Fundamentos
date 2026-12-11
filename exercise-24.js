// 24. Poupança programada. Leia o depósito mensal e a quantidade de meses. O rendimento é de 0,5% ao mês. Exiba o saldo mês a mês e o total rendido no final.
let deposito = Number(prompt("Digite o valor do deposito mensal (R$): "));
let meses = Number(prompt("Digite a quantidade de meses: "));

let taxa = 0.005;
let saldo = 0;
let totalinvestido = 0;

for (let mes = 1; mes <= meses; mes++) {
    saldo += deposito;
    totalinvestido += deposito;

    let rendimentomes = saldo * taxa;
    saldo += rendimentomes;

    console.log(`Mes ${mes}: Saldo = R$ ${saldo.toFixed(2)} (rendimento do mes: R$ ${rendimentomes.toFixed(2)})`);
}

let totalrendido = saldo - totalinvestido;

console.log(`Total investido: R$ ${totalinvestido.toFixed(2)}`);
console.log(`Total rendido: R$ ${totalrendido.toFixed(2)}`);
console.log(`Saldo final: R$ ${saldo.toFixed(2)}`);
