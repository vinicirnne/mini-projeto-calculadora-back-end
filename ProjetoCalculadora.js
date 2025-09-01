const entrada = require('prompt-sync')({ sigint: false });
//Interação com usuario para adição de numeros e operadores com estrutura de repetição
do {
    let num1 = Number(entrada("Digite o primeiro numero; "));
    let num2 = Number(entrada("Digite o segundo numero; "));
    let op = (entrada("Digite o operador (+, -, *, /); "));
    console.log(soma(num1, num2, op));
    //Estrutura de decisão para fechar o programa
    let final = entrada("Digite S para continuar ou qualquer outra tecla para encerrar; ");
    if (final.trim() !== 'S' && final.trim() !== 's') {
        console.log("Calculadora fechando!"); break
    }
}
while (true);
//Função onde é feito os calculos
function soma(a, b, c) {

    if (c == '*' || c == 'x') {
        return a * b;
    } else if (c == '+') {
        return a + b;
    } else if (c == '-') {
        return a - b;
    } else if (c == '/' || c == '\\') {
        if (a == 0 || b == 0) {
            console.log("NÃO PODE DIVIDIR POR 0!!");
        } else {
            return a / b;
        }
    } else {
        console.log("OPERAÇÃO INVALIDA!!");
    }
}