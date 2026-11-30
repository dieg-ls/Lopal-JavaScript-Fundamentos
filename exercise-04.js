let troco = Number(prompt("Digite o valor do troco: "));
let cem = Math.floor((troco / 100))
let sobra = troco % 100
let cinquenta = Math.floor((sobra / 50));
sobra = sobra % 50
let vinte = Math.floor((sobra / 20))
sobra = sobra % 20
let dez = Math.floor((sobra / 10))
sobra = sobra % 10
let cinco = Math.floor((sobra / 5))
sobra = sobra % 5
let dois = Math.floor((sobra / 2))
sobra = sobra % 2
let um = Math.floor((sobra / 1))



console.log(`Troco: Notas de cem: ${cem}, Notas de cinquenta: ${cinquenta}, Notas de vinte: ${vinte}, Notas de dez: ${dez}, Notas de cinco: ${cinco}, Notas de dois: ${dois}, Moedas de um: ${um}`);



