import { Pessoa } from "./pessoa";

class Cliente extends Pessoa {

    //ATRIBUTOS
    //readonly = o atributo só pode ser lido, não pode ser alterado
    public readonly CPF: string;
    public readonly email: string;

    //CONSTRUTOR
    constructor(nome: string, CPF: string, email: string) {
        super(nome);
        this.CPF = CPF;
        this.email = email;
    }

    //MÉTODO (mostrarDados) SOBRESCRITO
    override mostrarDados(): void {
        console.log(`[Cliente] Nome: ${this.nome} | CPF: ${this.CPF} | Email: ${this.email}`);
    }
}

export { Cliente };