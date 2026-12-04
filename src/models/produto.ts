class Produto {

    //ATRIBUTOS
    public readonly nome: string;
    private preco: number;
    private estoque: number;

    //CONSTRUTOR
    constructor(nome: string, preco: number, estoqueInicial: number) {
        if (!nome || nome.trim() === "") {
            throw new Error("O nome do produto não pode ser vazio.");
        }
        if (!Number.isFinite(preco) || preco < 0) {
            throw new Error("O preço do produto deve ser um número válido e não negativo.");
        }
        if (!Number.isInteger(estoqueInicial) || estoqueInicial < 0) {
            throw new Error("O estoque inicial deve ser um número inteiro não negativo.");
        }
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoqueInicial;
    }

    //GETTERS
    getPreco(): number {
        return this.preco;
    }

    getEstoque(): number {
        return this.estoque;
    }

    //MÉTODOS
    alterarPreco(novoPreco: number): void {
        if (!Number.isFinite(novoPreco) || novoPreco < 0) {
            throw new Error("O novo preço do produto deve ser um número válido e não negativo.");
        }
        this.preco = novoPreco;
    }
    
    adicionarEstoque(quantidade: number): void {
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            throw new Error("A quantidade a ser adicionada deve ser um número inteiro positivo.");
        }
        this.estoque += quantidade;
    }

    removerEstoque(quantidade: number): void {
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            throw new Error("A quantidade a ser removida deve ser um número inteiro positivo.");
        }
        if (quantidade > this.estoque) {
            throw new Error(`Estoque insuficiente para ${this.nome}. Solicitado: ${quantidade}, Disponível: ${this.estoque}`);
        }
        this.estoque -= quantidade;
    }

    mostrarProduto(): void {
        console.log(`[Produto] Nome: ${this.nome} | Preço: R$${this.preco.toFixed(2)} | Estoque: ${this.estoque}`);
    }
}

export { Produto };