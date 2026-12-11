// 18. Casa de câmbio. Leia um valor em reais e o código da moeda (USD, EUR, ARS, JPY). Use cotações fixas e cobre 2% de taxa. Exiba quanto a pessoa recebe.
let reais = Number(prompt("Digite o valor em reais (R$): "));
let moeda = prompt("Digite o codigo da moeda (USD, EUR, ARS, JPY): ").toUpperCase();

let cotacao = 0;

switch (moeda) {
    case "USD":
        cotacao = 5.80;
        break;
    case "EUR":
        cotacao = 6.20;
        break;
    case "ARS":
        cotacao = 0.0055;
        break;
    case "JPY":
        cotacao = 0.038;
        break;
    default:
        console.log("Codigo de moeda invalido.");
        break;
}

if (cotacao > 0) {
    let taxa = reais * 0.02;
    let valorliquido = reais - taxa;
    let recebe = valorliquido / cotacao;
    console.log(`Taxa de servico (2%): R$ ${taxa.toFixed(2)}`);
    console.log(`Valor convertido: ${recebe.toFixed(2)} ${moeda}`);
}
