// desenvolver um prog que pergunte um número exiba ele se for divisivel po 4 e 5, caso não seja tbm exiba

let numero: number;

// perguntandon o valor da variavel numero

numero = 16
numero % 4
numero % 5

if(numero % 4 && numero % 5 === 0 ){
    console.log(`${numero} é divisível por 4 e 5!!`)
} else {
    console.log(`O número ${numero} não é divisível pelos numeros 4 e 5!`)
}