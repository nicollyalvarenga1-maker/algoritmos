let n:number
let i: number;
let acum: number = 0;
// qual o valor de n?
n = 100

for(i = 1; i <= n; i++){
    acum = i + acum
} console.log(`A soma dos números de 1 a n é ${acum}`)