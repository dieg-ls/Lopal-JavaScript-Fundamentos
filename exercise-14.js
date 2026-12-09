// **14. Entrada à prova de erro.** Leia um valor com `prompt()` e trate cada caso:

// - usuário clicou em Cancelar (`null`): `Operação cancelada`
// - campo vazio (`""`): `Nada foi digitado`
// - não é número: `Valor inválido`
// - número: exiba o dobro dele

// Teste `==` e `===` com `null` e escreva num comentário o que mudou.

let valor = prompt("Digite um valor: ");
if(valor == null){ // usuario cancelou, nada foi digitado
    console.log("Operação cancelada");
}else if(valor.trim() === ""){ // usuario não digitou nada
    console.log("Nada foi digitado");
}else if(isNaN(valor)){
    console.log("Valor invalido");
}else{
    console.log(valor * 2)
}

