import { Pessoa } from './pessoa';

abstract class Funcionario extends Pessoa {
    
    //ATRIBUTOS
    private salario: number;
    public readonly cargo: string;

    //CONSTRUTOR
    constructor(nome: string, salario: number, cargo: string) {
        super(nome);
        if (!Number.isFinite(salario) || salario <= 0) {
            throw new Error("O salário do funcionário deve ser um número válido e maior que zero.");
        }
        this.salario = salario;
        this.cargo = cargo;
    }

    //GETTER
    getSalario(): number {
        return this.salario;
    }

    //MÉTODOS
    reajustarSalario(novoSalario: number): void {
        if (!Number.isFinite(novoSalario) || novoSalario <= 0) {
            throw new Error("O novo salário deve ser um número válido e maior que zero.");
        }
        this.salario = novoSalario;
    }

    //Método abstrato que deve ser implementado pelas subclasses para calcular o bônus do funcionário
    abstract calcularBonus(): number;
}

export { Funcionario };