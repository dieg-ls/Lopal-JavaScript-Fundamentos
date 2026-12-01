// 10. Margem consignável. Leia o salário e o valor da parcela de um empréstimo. A parcela pode comprometer no máximo 30% do salário. Exiba Aprovado ou Negado e, se negado, qual seria a parcela máxima permitida.
let salario = Number(prompt("Digite o valor do salario: "))
let parcela = Number(prompt("Digite o valor da parcela do emprestimo: "))
let max = salario * 0.3;
if(parcela <= max){
    console.log("Aprovado")
}else if (parcela > max){
    console.log(`Negado. A parcela deve ser no maximo ${max} reais.`)
}