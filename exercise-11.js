// **11. Qual plano de celular?**

// - Plano A: R$ 55 fixo, até 20 GB
// - Plano B: R$ 30 com 5 GB, mais R$ 3 por GB extra

// Leia quantos GB a pessoa usa por mês e informe o plano mais barato e a economia. Se usar mais de 20 GB, o plano A não serve.

let planoa = "Plano A: R$55 fixo, até 20 GB";
let planob = "Plano B: R$30 com 5GB, mais R$ 3 por GB extra"
console.log(planoa);
console.log(planob);

let gb = Number(prompt("Digite quantos gb voce usa por mes: "));
let contab = 30 + gb *3
if(gb > 20){
    console.log(`Voce deve usar o ${planob}, pois ultrapassou 20 GB`)
}else if(contab < 55){
    console.log(`Voce deve usar o ${planob}. Com o plano B fica: ${contab}`)
}else{
    console.log(`Voce deve usar o ${planoa}. Com o plano B fica: ${contab}`)
}