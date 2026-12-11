// 15. Rodízio de São Paulo. Leia o final da placa, o dia da semana e a hora. Informe se o carro pode circular.
let placa = Number(prompt("Digite o final da placa (0 a 9): "));
let semana = prompt("Digite o dia da semana (segunda, terca, quarta, quinta, sexta, sabado, domingo): ").toLowerCase();
let hora = Number(prompt("Digite a hora atual (0 a 23): "));

let diarestrito = false;
let horarestrito = (hora >= 7 && hora < 10) || (hora >= 17 && hora < 20);

switch (semana) {
    case "segunda":
        if (placa === 1 || placa === 2) {
            diarestrito = true;
        }
        break;
    case "terca":
        if (placa === 3 || placa === 4) {
            diarestrito = true;
        }
        break;
    case "quarta":
        if (placa === 5 || placa === 6) {
            diarestrito = true;
        }
        break;
    case "quinta":
        if (placa === 7 || placa === 8) {
            diarestrito = true;
        }
        break;
    case "sexta":
        if (placa === 9 || placa === 0) {
            diarestrito = true;
        }
        break;
    default:
        diarestrito = false;
        break;
}

if (diarestrito && horarestrito) {
    console.log(`O carro de final ${placa} NAO pode circular agora (${semana}, ${hora}h).`);
} else {
    console.log(`O carro de final ${placa} PODE circular normalmente (${semana}, ${hora}h).`);
}
