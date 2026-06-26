let i: number;
let b: number;
let e: number;
let r: number = 1;

// qual o valor da base?
b = 5
console.log(`O valor da base escolhida foi ${b}`);
e = 3
console.log(`O valor do expoente escolhida foi ${e}`);

for(i = 1; i <= e; i++) {
r *= b;
}
console.log(r);

