// 22. Palíndromo. Leia uma palavra, inverta com um for decrescente e informe se ela é um palíndromo (ex: arara, radar).
let palavra = prompt("Digite uma palavra: ");
let palavralimpa = palavra.toLowerCase();
let invertida = "";

for (let i = palavralimpa.length - 1; i >= 0; i--) {
    invertida += palavralimpa[i];
}

if (palavralimpa === invertida) {
    console.log(`A palavra "${palavra}" invertida fica "${invertida}". E um palindromo!`);
} else {
    console.log(`A palavra "${palavra}" invertida fica "${invertida}". NAO e um palindromo.`);
}
