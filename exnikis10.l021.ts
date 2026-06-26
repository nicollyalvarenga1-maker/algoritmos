// calculo de prestação atrasada 
// prestação = valor x (valor x (taxa:100) x tempo em dias)

// qual o valor da prestação?

let pret: number = 200;
console.log(`O valor da prestação é ${pret}.`);

// qual o valor da taxa?

let taxa: number = 2;
console.log(`A taxa de juros por dia é ${taxa}.`);

//Quanto tempo em dias de atraso?

let dias: number = 10
console.log(`Dias de atraso, ${dias} dias.`);

let pretju: number = pret * (pret * (taxa/100) * dias);

console.log(`A prestação com juros de atraso fica no valor de, R$ ${pretju},00.`);





