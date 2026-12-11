// 20. Agenda de horários. Exiba todos os horários de atendimento entre 08:00 e 12:00, de 15 em 15 minutos, no formato 08:15 (com zero à esquerda).
for (let hora = 8; hora <= 12; hora++) {
    for (let minuto = 0; minuto < 60; minuto += 15) {
        if (hora === 12 && minuto > 0) {
            break;
        }

        let horatexto = "";
        if (hora < 10) {
            horatexto = "0" + hora;
        } else {
            horatexto = "" + hora;
        }

        let minutotexto = "";
        if (minuto < 10) {
            minutotexto = "0" + minuto;
        } else {
            minutotexto = "" + minuto;
        }

        console.log(`${horatexto}:${minutotexto}`);
    }
}
