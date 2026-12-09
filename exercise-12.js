// **12. Prioridade do chamado.** Leia a urgência (1 a 3) e o impacto (1 a 3) de um chamado de suporte. Classifique:

// - urgência 3 e impacto 3: `P1 Crítico`
// - soma 5: `P2 Alto`
// - soma 3 ou 4: `P3 Médio`
// - demais: `P4 Baixo`

let urgencia = Number(prompt("Digite o numero da urgencia de 1 a 3(3 mais urgente): "));
let impacto = Number(prompt("Digite o numero do impacto de 1 a 3(3 mais impacto): "));
let soma = urgencia + impacto;
if(soma === 6 ){
    console.log("P1 Crítico");
}else if(soma === 5){
    console.log("P2 Alto");
}else if(soma === 3 || soma === 4){
    console.log("P3 Médio")
}else if(soma === 2){
    console.log("P4 Baixo")
}else{
    console.log("Erro, digite somente numeros entre 1 e 3");
}