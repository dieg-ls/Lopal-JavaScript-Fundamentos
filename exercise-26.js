// 26. Carrinho de compras. Leia preços até o usuário digitar fim. Exiba a quantidade de itens, o item mais caro e o total. Acima de R$ 300, aplique 10% de desconto.
let quantidade = 0;
let total = 0;
let maiscaro = 0;

let entrada = prompt("Digite o preco do item (ou 'fim' para encerrar): ").trim().toLowerCase();

while (entrada !== "fim") {
    let preco = Number(entrada);

    if (preco > 0) {
        quantidade++;
        total += preco;

        if (preco > maiscaro) {
            maiscaro = preco;
        }
    } else {
        console.log("Valor invalido. Digite um preco positivo ou 'fim'.");
    }

    entrada = prompt("Digite o preco do proximo item (ou 'fim' para encerrar): ").trim().toLowerCase();
}

let desconto = 0;
if (total > 300) {
    desconto = total * 0.10;
}
let totalfinal = total - desconto;

console.log(`Quantidade de itens: ${quantidade}`);
console.log(`Item mais caro: R$ ${maiscaro.toFixed(2)}`);
console.log(`Subtotal: R$ ${total.toFixed(2)}`);
if (desconto > 0) {
    console.log(`Desconto (10%): R$ ${desconto.toFixed(2)}`);
}
console.log(`Total a pagar: R$ ${totalfinal.toFixed(2)}`);
