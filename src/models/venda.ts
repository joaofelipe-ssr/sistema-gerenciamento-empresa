import { ItemVenda } from "./itemVenda";
import { Cliente } from "./pessoas/cliente";
import { Funcionario } from "./pessoas/funcionario";
import { Produto } from "./produto";

class Venda {

    //ATRIBUTOS
    public readonly cliente: Cliente;
    public readonly funcionario: Funcionario
    private itens: ItemVenda[] = [];
    private valorTotal: number = 0;
    private finalizada: boolean = false;

    //CONSTRUTOR
    constructor(cliente: Cliente, funcionario: Funcionario) {
        this.cliente = cliente;
        this.funcionario = funcionario;
    }

    //GETTER
    getItens(): readonly ItemVenda[] {
        return this.itens;
    }   

    //MÉTODOS
    //Retorna 'true' se a venda já foi concluída/fechada, usado pela Empresa para validar o registro
    isFinalizada(): boolean {
        return this.finalizada;
    }

    adicionarProduto(produto: Produto, quantidade: number): void {
        //já estiver finalizada `true`
        if (this.finalizada) {
            throw new Error("Não é possível adicionar produtos a uma venda já finalizada.");
        }
        if (quantidade <= 0) {
            throw new Error("A quantidade de produtos deve ser maior que zero.");
        }
        //estoque do produto menor que a quantidade solicitada
        if (produto.getEstoque() < quantidade) {
            throw new Error(`Estoque insuficiente do produto ${produto.nome}.`);
        }

        const item = new ItemVenda(produto, quantidade, produto.getPreco());
        //adciona o item na lista de itens da venda
        this.itens.push(item);
        this.calcularTotal();
    }

    calcularTotal(): number {
        //reduce = reduz a lista de itens a um único valor final (sum = acumulador, item = elemento atual da lista)
        this.valorTotal = this.itens.reduce((sum, item) => sum + item.calcularSubtotal(), 0);
        return this.valorTotal;
    }

    finalizarVenda(): void {
        //já estiver finalizada `true`
        if (this.finalizada) {
            throw new Error("A venda já está finalizada.");
        }
        //lista de itens vazia
        if (this.itens.length === 0) {
            throw new Error("Não é possível finalizar uma venda sem itens.");
        }

        //Consolidação de quantidades por produto para validação total antes da baixa
        //Map = guarda pares de Chave → Valor (produto: Produto → Quantidade: number)
        const mapaQuantidades = new Map<Produto, number>();
        for (const item of this.itens) {
            const qtdAtual = mapaQuantidades.get(item.produto) || 0;
            mapaQuantidades.set(item.produto, qtdAtual + item.quantidade);
        }

        //Validação de todo o estoque antes de alterar qualquer valor
        //.entries() = extrai os pares [chave, valor] do Map para percorrer cada produto e sua quantidade
        for (const [produto, qtdNecessaria] of mapaQuantidades.entries()) {
            if (produto.getEstoque() < qtdNecessaria) {
                throw new Error(`Falha na finalização: Estoque insuficiente de ${produto.nome}.`);
            }
        }

        //Baixa efetiva no estoque
        for (const [produto, qtdNecessaria] of mapaQuantidades.entries()) {
            produto.removerEstoque(qtdNecessaria);
        }

        this.calcularTotal();
        this.finalizada = true;
    }

    mostrarVenda(): void {
        console.log(`\n=================== COMPROVANTE DE VENDA ===================`);
        console.log(`Cliente: ${this.cliente.nome} | Atendente: ${this.funcionario.nome} (${this.funcionario.cargo})`);
        console.log(`Status: ${this.finalizada ? "FINALIZADA" : "EM ABERTO"}`);
        console.log(`Itens:`);
        this.itens.forEach((item, index) => {
            console.log(`  ${index + 1}. ${item.produto.nome} | Qtd: ${item.quantidade} | Unit: R$${item.precoUnitario.toFixed(2)} | Subtotal: R$${item.calcularSubtotal().toFixed(2)}`);
        });
        console.log(`Total: R$${this.valorTotal.toFixed(2)}`);
        console.log(`============================================================\n`);
    }
}

export { Venda };