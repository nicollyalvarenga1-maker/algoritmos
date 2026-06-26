let cont: number = 0; // contador
let acum: number = 0; // acumulador
let resultado = "";
while (cont <= 500) {
    acum = acum + cont; // lógica de uma var acumulador
    cont = cont + 2
}
resultado =+ cont + "";
console.log(resultado)
console.log(`A soma dos valores de 0 a 500 é ${acum}`);