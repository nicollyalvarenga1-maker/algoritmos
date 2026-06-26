//prog que exiba um menu de operações com seus respectivos numeros
let codigo: number;

console.log(`    Menu de opções:   `);
console.log(`| Código | Opção     |`);
console.log(`|    1   | Incluir   |`);
console.log(`|    2   | Alterar   |`);
console.log(`|    3   | Excluir   |`);
console.log(`|    4   | Pesquisar |`);
console.log(`|    5   | Sair      |`);
console.log("Selecione o código da opção desejada:")

// usuario insere o código
codigo = 10

switch(codigo) {
    case 1:
        console.log("Opção selecionada: Incluir");
        break;

    case 2:
        console.log("Opção selecionada: Alterar");
        break;

    case 3:
        console.log("Opção selecionada: Excluir");
        break;

    case 4:
        console.log("Opção selecionada: Pesquisar");
        break;

    case 5:
        console.log("Opção selecionada: Sair");
        break

    default:
        console.log("ERRO: Opção selecionada é Inválida");
}

