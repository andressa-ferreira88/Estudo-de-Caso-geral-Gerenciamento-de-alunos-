// Declaraçao usando class
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    exibirInformacoes() {
        console.log(`Nome: ${this.nome}, Idade: ${this.idade}`);
    }
}
// instancia da classe
const pessoa1 = new Pessoa("João", 30);
const pessoa2 = new Pessoa("Maria", 25);

pessoa1.exibirInformacoes();
pessoa2.exibirInformacoes();
//acessar atributos 
console.log(pessoa1.nome);
console.log(pessoa2.idade);

// alterando atributos
pessoa1.nome = "Carlos";
console.log(pessoa1.nome);//carlos     
//lista de pessoas 
const listaPessoas = [pessoa1, pessoa2];
console.log(listaPessoas);

//declaraçao de classes na forma literal 
let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2020
};
console.log(carro.marca); // Toyota
console.log(carro.modelo); // Corolla
console.log(carro.ano); // 2020