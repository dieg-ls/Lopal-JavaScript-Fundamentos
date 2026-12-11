// 27. Bateria do celular. A bateria começa em 100%. Leia quanto ela gasta por hora. Simule hora a hora: ao chegar em 15%, entra o modo economia e o consumo cai pela metade. Exiba em que hora o modo economia ligou e em quantas horas a bateria acabou.
let consumo = Number(prompt("Digite quanto a bateria gasta por hora (%): "));

let bateria = 100;
let horas = 0;
let horaeconomia = 0;
let modoeconomia = false;

if (consumo <= 0) {
    console.log("O consumo por hora deve ser maior que zero.");
} else {
    while (bateria > 0) {
        horas++;

        if (modoeconomia) {
            bateria -= consumo / 2;
        } else {
            bateria -= consumo;
        }

        if (bateria < 0) {
            bateria = 0;
        }

        if (!modoeconomia && bateria <= 15 && bateria > 0) {
            modoeconomia = true;
            horaeconomia = horas;
        }
    }

    if (horaeconomia > 0) {
        console.log(`Modo economia ligou na hora: ${horaeconomia}h`);
    } else {
        console.log("A bateria descarregou diretamente sem ativar o modo economia.");
    }
    console.log(`A bateria acabou completamente em: ${horas} hora(s)`);
}
