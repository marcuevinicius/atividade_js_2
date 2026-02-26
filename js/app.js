let nomev = window.prompt("Nome do vendedor: ")
let valort = window.prompt("Valor total Vendido: ")
let percentual = window.prompt("Valor de comissão: ")

let resultado1 = Number(valort * percentual /100);
let resultado = Number(valort) + Number(resultado1);

window.document.writeln(`Valor da sua comissão: R$${resultado1} `)
window.document.writeln(`O valor total que o vendedor receberá: R$${resultado} `)
