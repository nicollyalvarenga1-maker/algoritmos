// somatório dos numeros de 2 em 2 de 0 a 500

let i: number = 0;
let acum: number = 0;

while (i <= 500) {
    acum = acum + i;
    i = i + 2;
}console.log(`O somatório dos números de 0 a 500 é ${acum}`)