// 9. Saudação pelo horário. Leia hora e minuto. Valide se o horário existe. Se existir, exiba Boa madrugada, Bom dia, Boa tarde ou Boa noite.
let hora = Number(prompt("Digite somente a hora: "));
let minuto = Number(prompt("Digite somente os minutos: "));

if(hora >= 0 && hora < 24){
    if(minuto >= 0 && minuto < 60){
        if (hora >= 0 && hora < 6) {
            console.log("Boa madrugada");
        }else if(hora >= 6 && hora < 12){
            console.log("Bom dia");
        }else if(hora >= 12 && hora < 18){
            console.log("Boa tarde")
        }else if(hora >= 18 && hora < 24){
            console.log("Boa noite")
        }
    }else{
        console.log("Minutos invalidos.")
    }
}else{
    console.log("Horas invalidas")
}
