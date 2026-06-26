// cod while executa enquanto a condição for valida
// exibindo 1 a 100

let i: number = 1;
let resultado = "";

do{
    resultado += i + "";
    i++;
}

while ( i <= 100);
console.log(`${resultado} `)
{
    console.log(`, ${i}`);
    i++;
}