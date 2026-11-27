import { Empresa } from "../models/empresa";
import { Venda } from "../models/venda";

class VendaService {

    //CONSTRUTOR
    constructor(private empresa: Empresa) {}

    //MÉTODO
    executarVenda(venda: Venda): void {
        venda.finalizarVenda();
        this.empresa.registrarVenda(venda);
    }
}

export { VendaService };