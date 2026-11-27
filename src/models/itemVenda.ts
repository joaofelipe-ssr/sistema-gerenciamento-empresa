import { Produto } from "./produto";

class ItemVenda {

    //ATRIBUTOS
    public readonly produto: Produto;
    public readonly quantidade: number;
    public readonly precoUnitario: number;

    //CONSTRUTOR
    constructor(produto: Produto, quantidade: number, precoUnitario: number) {
        if (quantidade <= 0) {
            throw new Error("A quantidade do item deve ser maior que zero.");
        }
        if (precoUnitario < 0) {
            throw new Error("O preço unitário não pode ser negativo.");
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