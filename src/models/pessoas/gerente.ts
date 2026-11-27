import { Funcionario } from './funcionario';

class Gerente extends Funcionario {

    //CONSTRUTOR
    constructor(nome: string, salario: number) {
        super(nome, salario, "Gerente");
    }

    //MÉTODOS SOBRESCRITOS
    //(calcularBonus) - Retorna o valor do bônus do gerente, que é 20% do salário.
    override calcularBonus(): number {
        return this.getSalario() * 0.2;
    }

    //(mostrarDados) - Exibe os dados do gerente, incluindo nome, cargo, salário e bônus.
    override mostrarDados(): void {
        console.log(`[Gerente] Nome: ${this.nome} | Salário: R$${this.getSalario().toFixed(2)} | Bônus: R$${this.calcularBonus().toFixed(2)}`);
    }
}

export { Gerente };