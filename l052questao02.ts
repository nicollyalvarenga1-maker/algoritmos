let cont: number = 0; // contador
let acum: number = 0; // acumulador
let resultado = "";

do{ 
    acum = acum + cont; // lógica de uma var acumulador
    cont = cont + 2
} while (cont <= 500) 


console.log(`A soma dos valores de 0 a 500 é ${acum}`);