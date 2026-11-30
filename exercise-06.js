// 6. Etanol ou gasolina? Leia o preço dos dois combustíveis. Se o etanol custar até 70% do preço da gasolina, ele compensa. Exiba qual abastecer e a diferença percentual.
let etanol = Number(prompt("Digite o preço do etanol: "))
let gasolina = Number(prompt("Digite o preço da gasolina: "))
let gaspercent = gasolina * 0.7
let percentual = (etanol / gasolina * 100).toFixed(2)
let diferenca = (100 - percentual).toFixed(2)
if (etanol <= gaspercent) {
    console.log(`O etanol custa ${percentual} porcento da gasolina. \nA diferença percentual é ${diferenca}. \nO etanol esta compensando mais.`)
}else {
    console.log(`O etanol custa ${percentual} porcento da gasolina. \nA diferença percentual é ${diferenca}. \nA gasolina esta compensando mais.`)
}
