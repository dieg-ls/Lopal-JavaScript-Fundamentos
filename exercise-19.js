// 19. Conta de luz. Leia o consumo em kWh e a bandeira (verde, amarela, vermelha1, vermelha2). Tarifa base: R$ 0,80/kWh. Adicional por kWh: amarela R$ 0,02, vermelha1 R$ 0,04, vermelha2 R$ 0,08. Exiba o total.
let consumo = Number(prompt("Digite o consumo em kWh: "));
let bandeira = prompt("Digite a bandeira tarifaria (verde, amarela, vermelha1, vermelha2): ").toLowerCase();

let tarifabase = 0.80;
let adicional = 0;
let bandeiravalida = true;

switch (bandeira) {
    case "verde":
        adicional = 0;
        break;
    case "amarela":
        adicional = 0.02;
        break;
    case "vermelha1":
        adicional = 0.04;
        break;
    case "vermelha2":
        adicional = 0.08;
        break;
    default:
        bandeiravalida = false;
        console.log("Bandeira tarifaria invalida.");
        break;
}

if (bandeiravalida) {
    let total = consumo * (tarifabase + adicional);
    console.log(`Bandeira ${bandeira} | Consumo: ${consumo} kWh | Total a pagar: R$ ${total.toFixed(2)}`);
}

