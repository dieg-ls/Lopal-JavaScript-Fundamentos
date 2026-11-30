// **Frete da loja virtual.** Leia o valor da compra e o peso do pacote em kg.
// - Compra acima de R$ 250: frete grátis
// - Até 1 kg: R$ 15
// - Até 5 kg: R$ 25
// - Acima de 5 kg: R$ 25 + R$ 4 por kg excedente

let valorcompra = Number(prompt("Digite o valor da compra: "))
let peso = Number(prompt("Digite o peso do pacote: "))
if (valorcompra > 250) {
    console.log(`frete gratis`)
}else if(peso <= 1){
    console.log(`frete 15 reais. Valor total da compra: ${valorcompra + 15}`)
}else if(peso <= 5){
    console.log(`frete 25 reais. Valor total da compra: ${valorcompra + 25}`)
}else if(peso > 5){
    let ajuste = peso - 5
    let freteacima = (ajuste * 4) + 25
    console.log(`frete 25 reais + 4 reais por kg excedente. Valor total da compra: ${freteacima}`)
}