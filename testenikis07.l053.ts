let i: number;
let acum: number = 0;

for(i = 3; i <= 21; i++) {
    if(i % 2 === 0) {
acum = acum + i
    }
}console.log(`A soma dos números pares é ${acum} `);
