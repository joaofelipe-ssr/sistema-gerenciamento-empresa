abstract class Pessoa {

    //ATRIBUTO
    public readonly nome: string;

    //CONSTRUTOR
    constructor(nome: string) {
        this.nome = nome;
    }

    //MÉTODO ABSTRATO
    abstract mostrarDados(): void;
}

export { Pessoa };