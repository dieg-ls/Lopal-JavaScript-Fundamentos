// 5. Custo da viagem. Leia a distância até o destino em km, o consumo do carro em km/l e o preço do litro. Exiba o custo de ida e volta e o custo por km.

let distancia = Number(prompt("Digite a distancia até o destino em km: "));
let consumo = Number(prompt("Qual o consumo do carro em km por litro: "))
let precolitro = Number(prompt("Qual o preço do litro: "))
let custotot = distancia * 2 / consumo * precolitro
let custokm = (distancia / custotot).toFixed(2)
console.log(`O custo de ida e volta é: ${custotot} reais, e o custo por km é: ${custokm} reais.`)
