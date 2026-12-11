// 16. Status HTTP. Leia um código e exiba o significado: 200, 201, 301, 400, 401, 403, 404, 500. No default, use if para dizer só a categoria (2xx sucesso, 4xx erro do cliente, 5xx erro do servidor).
let codigo = Number(prompt("Digite o codigo de status HTTP(200, 201, 301, 400, 401, 403, 404, 500): "));

switch (codigo) {
    case 200:
        console.log("200 - OK (Requisicao bem-sucedida)");
        break;
    case 201:
        console.log("201 - Created (Recurso criado com sucesso)");
        break;
    case 301:
        console.log("301 - Moved Permanently (Redirecionamento permanente)");
        break;
    case 400:
        console.log("400 - Bad Request (Requisicao invalida)");
        break;
    case 401:
        console.log("401 - Unauthorized (Nao autorizado / autenticacao necessaria)");
        break;
    case 403:
        console.log("403 - Forbidden (Acesso proibido)");
        break;
    case 404:
        console.log("404 - Not Found (Recurso nao encontrado)");
        break;
    case 500:
        console.log("500 - Internal Server Error (Erro interno do servidor)");
        break;
    default:
        if (codigo >= 200 && codigo < 300) {
            console.log(`Categoria 2xx: Sucesso (codigo ${codigo})`);
        } else if (codigo >= 400 && codigo < 500) {
            console.log(`Categoria 4xx: Erro do cliente (codigo ${codigo})`);
        } else if (codigo >= 500 && codigo < 600) {
            console.log(`Categoria 5xx: Erro do servidor (codigo ${codigo})`);
        } else {
            console.log(`Codigo HTTP ${codigo} fora das categorias mapeadas.`);
        }
        break;
}
