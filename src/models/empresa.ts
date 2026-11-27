import { Funcionario } from "./pessoas/funcionario";
import { Cliente } from "./pessoas/cliente";
import { Produto } from "./produto";
import { Venda } from "./venda";

class Empresa {

    //ATRIBUTOS
    private funcionarios: Funcionario[] = [];
    private clientes: Cliente[] = [];
    private produtos: Produto[] = [];
    private vendas: Venda[] = [];

    //GESTÃO DE PESSOAS
    cadastrarCliente(cliente: Cliente): void {
        this.clientes.push(cliente);
    }

    cadastrarFuncionario(funcionario: Funcionario): void {
        this.funcionarios.push(funcionario);
    }

    listarPessoas(): void {
        console.log("\n--- LISTA DE CLIENTES ---");
        this.clientes.forEach(c => c.mostrarDados());
        console.log("\n--- LISTA DE FUNCIONÁRIOS ---");
        this.funcionarios.forEach(f => f.mostrarDados());
    }

    //GESTÃO DE PRODUTOS
    cadastrarProduto(produto: Produto): void {
        this.produtos.push(produto);
    }

    removerProduto(nome: string): void {
        const index = this.produtos.findIndex(p => p.nome.toLowerCase() === nome.toLowerCase());
        if (index === -1) {
            throw new Error(`Produto '${nome}' não encontrado.`);
        }
        this.produtos.splice(index, 1);
    }

    alterarEstoque(nome: string, quantidade: number): void {
        const produto = this.produtos.find(p => p.nome.toLowerCase() === nome.toLowerCase());
        if (!produto) {
            throw new Error(`Produto '${nome}' não encontrado.`);
        }
        if (quantidade >= 0) {
            produto.adicionarEstoque(quantidade);
        } else {
            produto.removerEstoque(Math.abs(quantidade));
        }
    }

    consultarEstoque(nome: string): void {
        const produto = this.produtos.find(p => p.nome.toLowerCase() === nome.toLowerCase());
        if (!produto) {
            throw new Error(`Produto '${nome}' não encontrado.`);
        }
        produto.mostrarProduto();
    }

    //GESTÃO DE VENDAS
    registrarVenda(venda: Venda): void {
        if(!venda.isFinalizada()) {
            throw new Error("Somente vendas finalizadas podem ser registradas na empresa.");
        }
        this.vendas.push(venda);
    }

    listarVendas(): void {
        console.log("\n--- LISTA DE VENDAS ---");
        this.vendas.forEach(v => v.mostrarVenda());
    }
}

export { Empresa };