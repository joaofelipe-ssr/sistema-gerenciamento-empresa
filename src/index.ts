import { Empresa } from './models/empresa';
import { Cliente } from './models/pessoas/cliente';
import { Gerente } from './models/pessoas/gerente';
import { Desenvolvedor } from './models/pessoas/desenvolvedor';
import { Produto } from './models/produto';
import { Venda } from './models/venda';
import { Administrador } from './models/usuarios/administrador';
import { UsuarioFuncionario } from './models/usuarios/usuarioFuncionario';
import { AutenticacaoService } from './services/autenticacaoService';
import { VendaService } from './services/vendaService';

function executarSistema() {
    try {
        console.log("=== INICIALIZANDO SISTEMA DE GERENCIAMENTO DE EMPRESA ===\n");

        // CRIANDO EMPRESA E SERVIÇOS
        const empresa = new Empresa();
        const vendaService = new VendaService(empresa);
        const autenticacaoService = new AutenticacaoService();

        // CRIANDO CLIENTES E FUNCIONÁRIOS
        const cliente1 = new Cliente("João Felipe", "123.456.789-00", "joao.felipe@email.com");
        const gerente1 = new Gerente("Naiara", 25000);
        const desenvolvedor1 = new Desenvolvedor("Luiz Fernando", 12000);

        // CADASTRANDO CLIENTES E FUNCIONÁRIOS NA EMPRESA E LISTANDO
        empresa.cadastrarCliente(cliente1);
        empresa.cadastrarFuncionario(gerente1);
        empresa.cadastrarFuncionario(desenvolvedor1);
        empresa.listarPessoas();

        // CRIANDO E CADASTRANDO PRODUTOS (Nome, Preço, Estoque Inicial)
        const produto1 = new Produto("Notebook", 5000, 10);
        const produto2 = new Produto("Mouse", 100, 50);
        const produto3 = new Produto("Teclado", 200, 30);

        empresa.cadastrarProduto(produto1);
        empresa.cadastrarProduto(produto2);
        empresa.cadastrarProduto(produto3);

        // CONSULTA, ADIÇÃO E REMOÇÃO MANUAL DE ESTOQUE
        console.log("\n--- MOVIMENTAÇÃO E CONSULTA DE ESTOQUE ---");
        empresa.consultarEstoque("Notebook");
        empresa.alterarEstoque("Notebook", 5);   // Adiciona 5 unidades (vai para 15)
        empresa.alterarEstoque("Notebook", -2);  // Remove 2 unidades (vai para 13)
        empresa.consultarEstoque("Notebook");

        // FLUXO DA VENDA
        console.log("\n--- INICIANDO PROCESSO DE VENDA ---");
        const novaVenda = new Venda(cliente1, desenvolvedor1);
        novaVenda.adicionarProduto(produto1, 1);
        novaVenda.adicionarProduto(produto2, 2);

        // FINALIZANDO E REGISTRANDO VENDA VIA SERVIÇO
        vendaService.executarVenda(novaVenda);
        empresa.listarVendas();

        console.log("--- CONSULTA DE ESTOQUE PÓS-VENDA ---");
        empresa.consultarEstoque("Notebook");
        empresa.consultarEstoque("Mouse");

        // AUTENTICAÇÃO E PERMISSÕES
        console.log("\n--- TESTANDO AUTENTICAÇÃO E PERMISSÕES ---");
        const adminUser = new Administrador("Admin Root", "adminempresa@gmail.com", "admin123");
        const funcUser = new UsuarioFuncionario("Operador", "operadorempresa@hotmail.com", "op123");

        // LOGIN FUNCIONÁRIO
        autenticacaoService.autenticar(funcUser, "operadorempresa@hotmail.com", "op123");

        // TENTATIVA DE ACESSO A FUNÇÃO ADMINISTRATIVA
        try {
            console.log("Tentando cadastrar funcionário como Operador...");
            autenticacaoService.validarPermissaoAdmin();
        } catch (err: any) {
            console.error(`Bloqueio confirmado: ${err.message}`);
        }

        // TROCA PARA ADMIN
        autenticacaoService.deslogar();
        autenticacaoService.autenticar(adminUser, "adminempresa@gmail.com", "admin123");
        autenticacaoService.validarPermissaoAdmin();
        console.log("Acesso administrativo concedido com sucesso!");

    } catch (error: any) {
        console.error(`Erro no fluxo do sistema: ${error.message}`);
    }
}

executarSistema();