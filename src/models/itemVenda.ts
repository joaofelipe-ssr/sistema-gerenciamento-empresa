import { Produto } from "./produto";

class ItemVenda {

    //ATRIBUTOS
    public readonly produto: Produto;
    public readonly quantidade: number;
    public readonly precoUnitario: number;

    //CONSTRUTOR
    constructor(produto: Produto, quantidade: number, precoUnitario: number) {
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            throw new Error("A quantidade do item deve ser um número inteiro maior que zero.");
        }
        if (!Number.isFinite(precoUnitario) || precoUnitario < 0) {
            throw new Error("O preço unitário deve ser um número válido e não negativo.");
        }

        this.produto = produto;
        this.quantidade = quantidade;
        this.precoUnitario = precoUnitario;
    }

    //MÉTODO
    calcularSubtotal(): number {
        return this.quantidade * this.precoUnitario;
    }
}

export { ItemVenda };