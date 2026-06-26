let cont: number = 0; // contador
let acum: number = 0; // acumulador

do{ 
    acum = acum + cont; // lógica de uma var acumulador
    cont = cont + 1
} while (cont <= 4 ) 


console.log(`A soma dos valores inteiros de 0 a 4 é ${acum}`);