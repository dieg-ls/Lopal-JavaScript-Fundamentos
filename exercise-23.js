// 23. Raio-x da frase. Leia uma frase e conte vogais, consoantes, espaços e números. Use for para percorrer e switch para classificar as vogais.
let frase = prompt("Digite uma frase: ");

let vogais = 0;
let consoantes = 0;
let espacos = 0;
let numeros = 0;

for (let i = 0; i < frase.length; i++) {
    let char = frase[i].toLowerCase();

    if (char === " ") {
        espacos++;
    } else if (char >= "0" && char <= "9") {
        numeros++;
    } else {
        switch (char) {
            case "a":
            case "e":
            case "i":
            case "o":
            case "u":
            case "á":
            case "à":
            case "â":
            case "ã":
            case "é":
            case "ê":
            case "í":
            case "ó":
            case "ô":
            case "õ":
            case "ú":
                vogais++;
                break;
            default:
                if ((char >= "a" && char <= "z") || char === "ç") {
                    consoantes++;
                }
                break;
        }
    }
}

console.log(`Frase analisada: "${frase}"`);
console.log(`Vogais: ${vogais}`);
console.log(`Consoantes: ${consoantes}`);
console.log(`Espacos: ${espacos}`);
console.log(`Numeros: ${numeros}`);
