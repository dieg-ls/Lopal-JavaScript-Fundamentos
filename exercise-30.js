// 30. Desafio integrador: máquina de snacks. A máquina fica ligada até o usuário digitar sair. A cada compra: escolher o produto (switch), inserir dinheiro até cobrir o preço (while), calcular o troco e baixar o estoque. Produto esgotado não pode ser vendido. Ao desligar, exiba o faturamento total e quantas vendas foram feitas.
let estoquea1 = 3;
let estoquea2 = 2;
let estoqueb1 = 2;
let estoqueb2 = 1;

let faturamento = 0;
let vendas = 0;

while (true) {
    let menu = `MAQUINA DE SNACKS\n` +
               `[A1] Agua - R$ 3.50 (Estoque: ${estoquea1})\n` +
               `[A2] Refrigerante - R$ 6.00 (Estoque: ${estoquea2})\n` +
               `[B1] Salgadinho - R$ 7.50 (Estoque: ${estoqueb1})\n` +
               `[B2] Chocolate - R$ 5.00 (Estoque: ${estoqueb2})\n` +
               `Digite o codigo do produto ou 'sair' para desligar:`;

    let opcao = prompt(menu).trim().toUpperCase();

    if (opcao === "SAIR") {
        break;
    }

    let preco = 0;
    let produto = "";
    let disponivel = false;

    switch (opcao) {
        case "A1":
            if (estoquea1 > 0) {
                produto = "Agua";
                preco = 3.50;
                disponivel = true;
            } else {
                console.log("Produto A1 (Agua) esgotado!");
            }
            break;
        case "A2":
            if (estoquea2 > 0) {
                produto = "Refrigerante";
                preco = 6.00;
                disponivel = true;
            } else {
                console.log("Produto A2 (Refrigerante) esgotado!");
            }
            break;
        case "B1":
            if (estoqueb1 > 0) {
                produto = "Salgadinho";
                preco = 7.50;
                disponivel = true;
            } else {
                console.log("Produto B1 (Salgadinho) esgotado!");
            }
            break;
        case "B2":
            if (estoqueb2 > 0) {
                produto = "Chocolate";
                preco = 5.00;
                disponivel = true;
            } else {
                console.log("Produto B2 (Chocolate) esgotado!");
            }
            break;
        default:
            console.log("Codigo de produto invalido.");
            break;
    }

    if (disponivel) {
        let pago = 0;

        while (Number(pago.toFixed(2)) < preco) {
            let falta = preco - pago;
            let valor = Number(prompt(`${produto} (R$ ${preco.toFixed(2)}) | Inserido: R$ ${pago.toFixed(2)} | Falta: R$ ${falta.toFixed(2)}. Insira o dinheiro (R$): `));

            if (valor > 0) {
                pago += valor;
            } else {
                console.log("Insira um valor valido maior que zero.");
            }
        }

        let troco = pago - preco;

        switch (opcao) {
            case "A1":
                estoquea1--;
                break;
            case "A2":
                estoquea2--;
                break;
            case "B1":
                estoqueb1--;
                break;
            case "B2":
                estoqueb2--;
                break;
        }

        faturamento += preco;
        vendas++;

        console.log(`Compra concluida: ${produto} liberado! Troco: R$ ${troco.toFixed(2)}`);
    }
}

console.log(`Maquina desligada.`);
console.log(`Total de vendas realizadas: ${vendas}`);
console.log(`Faturamento total: R$ ${faturamento.toFixed(2)}`);
