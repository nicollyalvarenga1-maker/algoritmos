//prog de mes 1 a 12

let numero: number
console.log(`Escolha um número de 1 a 12 correspondente a um mês!`);

numero = 8;
console.log(`\nO número selecionado foi ${numero},\n `);

switch(numero) {
    case 1:
        console.log("Correspondente ao mês de janeiro");
        break;

    case 2:
        console.log("Correspondente ao mês de Fevereiro");
        break;

    case 3:
        console.log("Correspondente ao mês de Março");
        break;

    case 4:
        console.log("Correspondente ao mês de Abril");
        break;

    case 5:
        console.log("Correspondente ao mês de maio");
        break

    case 6:
        console.log("Correspondente ao mês de junho");
        break;

    case 7:
        console.log("Correspondente ao mês de julho");
        break;

    case 8:
        console.log("Correspondente ao mês de Agosto");
        break;

    case 9:
        console.log("Correspondente ao mês de Setembro");
        break;

    case 10:
        console.log("Correspondente ao mês de Outubro");
        break;
    
    case 11:
        console.log("Correspondente ao mês de Novembro");
        break;

    case 12:
        console.log("Correspondente ao mês de Dezembro");
        break;

    default:
        console.log("ERRO: Selecione um número de 1 a 12");
}
