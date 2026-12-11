// 17. Rastreio do delivery. Leia a letra do status: P Pendente, A Aceito, S Saiu para entrega, E Entregue, C Cancelado. Exiba o status e se o pedido ainda pode ser cancelado (só em P e A). Use cases agrupados.
let statuspedido = prompt("Digite a letra do status do pedido (P, A, S, E, C): ").toUpperCase();

switch (statuspedido) {
    case "P":
    case "A":
        if (statuspedido === "P") {
            console.log("Status: Pendente. O pedido ainda pode ser cancelado.");
        } else {
            console.log("Status: Aceito. O pedido ainda pode ser cancelado.");
        }
        break;
    case "S":
    case "E":
    case "C":
        if (statuspedido === "S") {
            console.log("Status: Saiu para entrega. O pedido nao pode mais ser cancelado.");
        } else if (statuspedido === "E") {
            console.log("Status: Entregue. O pedido nao pode mais ser cancelado.");
        } else {
            console.log("Status: Cancelado. O pedido ja encontra-se cancelado.");
        }
        break;
    default:
        console.log("Codigo de status invalido. Digite P, A, S, E ou C.");
        break;
}
