import { Funcionario } from './funcionario';

class Desenvolvedor extends Funcionario {

    //CONSTRUTOR
    constructor(nome: string, salario: number) {
        super(nome, salario, "Desenvolvedor");
    }

    //MÉTODOS SOBRESCRITOS
    //(calcularBonus) - Retorna o valor do bônus do desenvolvedor, que é 10% do salário.
    override calcularBonus(): number {
        return this.getSalario() * 0.1;
    }

    //(mostrarDados) - Exibe os dados do desenvolvedor, incluindo nome, cargo, salário e bônus.
    override mostrarDados(): void {
        console.log(`[Desenvolvedor] Nome: ${this.nome} | Salário: R$${this.getSalario().toFixed(2)} | Bônus: R$${this.calcularBonus().toFixed(2)}`);
    }
}

export { Desenvolvedor };