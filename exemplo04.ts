// não é possivel alterar o valor de uma const

// const sempre em maiúsculo

const EMPRESA = "Petrobras";  // declaração de const
let estado = "Rio de Janeiro";  // declaração de variável

console.log("o nome da empresa é ",EMPRESA);
console.log(`O estado indicado é ${estado}`);

// constates não variam e variáveis sim
estado = "São Paulo";
console.log(`O estado indicado é ${estado}`);