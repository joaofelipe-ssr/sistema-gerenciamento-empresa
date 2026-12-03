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

function testarRegra(descricao: string, acao: () => void) {
    try {
        acao();
        console.error(`[FALHOU] ${descricao} -> Deveria ter impedido, mas permitiu!`);
    } catch (err: any) {
        console.log(`[PASSOU] ${descricao} -> Bloqueado corretamente: "${err.message}"`);
    }
}

function executarSistema() {
    try {
        console.log("=== 1. FLUXO NORMAL DO SISTEMA ===\n");

        // CRIANDO EMPRESA E SERVIÇOS
        const empresa = new Empresa();
        const vendaService = new VendaService(empresa);
        const autenticacaoService = new AutenticacaoService();

        // CRIANDO CLIENTES E FUNCIONÁRIOS
        const cliente1 = new Cliente("João Felipe", "123.456.789-00", "joao.felipe@email.com");
        const gerente1 = new Gerente("Naiara", 25000);
        const desenvolvedor1 = new Desenvolvedor("Luiz Fernando", 12000);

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

        // MOVIMENTAÇÃO MANUAL DE ESTOQUE
        console.log("\n--- MOVIMENTAÇÃO E CONSULTA DE ESTOQUE ---");
        empresa.consultarEstoque("Notebook");
        empresa.alterarEstoque("Notebook", 5);   // Vai para 15
        empresa.alterarEstoque("Notebook", -2);  // Vai para 13
        empresa.consultarEstoque("Notebook");

        // VENDA VÁLIDA
        console.log("\n--- INICIANDO PROCESSO DE VENDA VÁLIDA ---");
        const novaVenda = new Venda(cliente1, desenvolvedor1);
        novaVenda.adicionarProduto(produto1, 1); // Notebook: 13 -> 12
        novaVenda.adicionarProduto(produto2, 2); // Mouse: 50 -> 48

        vendaService.executarVenda(novaVenda);
        empresa.listarVendas();

        console.log("--- ESTOQUE PÓS-VENDA ---");
        empresa.consultarEstoque("Notebook");
        empresa.consultarEstoque("Mouse");

        // =====================================================================
        console.log("\n=== 2. BATERIA DE TESTES DE VALIDAÇÃO E CASOS EXTREMOS ===\n");

        // Teste 1: Criar produto com preço negativo
        testarRegra("Criar produto com preço negativo", () => {
            new Produto("Monitor Defeituoso", -500, 5);
        });

        // Teste 2: Criar produto com estoque negativo
        testarRegra("Criar produto com estoque negativo", () => {
            new Produto("Cadeira Gamer", 1200, -3);
        });

        // Teste 3: Remover mais unidades do que existem
        testarRegra("Remover mais unidades do que existem no estoque", () => {
            produto3.removerEstoque(999); // Teclado só tem 30
        });

        // Teste 4: Finalizar venda sem itens
        testarRegra("Finalizar venda sem itens", () => {
            const vendaVazia = new Venda(cliente1, gerente1);
            vendaService.executarVenda(vendaVazia);
        });

        // Teste 5: Finalizar a mesma venda duas vezes
        testarRegra("Finalizar a mesma venda duas vezes", () => {
            novaVenda.finalizarVenda();
        });

        // Teste 6: Adicionar produto depois de finalizar a venda
        testarRegra("Adicionar produto depois de finalizar a venda", () => {
            novaVenda.adicionarProduto(produto3, 1);
        });

        // Teste 7: Tentar finalizar venda sem estoque suficiente (somando itens repetidos)
        testarRegra("Finalizar venda com itens repetidos que somados ultrapassam o estoque", () => {
            const vendaEstoqueEstourado = new Venda(cliente1, desenvolvedor1);
            // Notebook tem 12 unidades em estoque:
            vendaEstoqueEstourado.adicionarProduto(produto1, 8); // passa na adição (8 <= 12)
            vendaEstoqueEstourado.adicionarProduto(produto1, 6); // passa na adição individual (6 <= 12), mas soma 14!
            vendaService.executarVenda(vendaEstoqueEstourado);   // deve barrar na finalização (14 > 12)
        });

        // Teste 8: Login com senha incorreta
        const adminUser = new Administrador("Admin Root", "adminempresa@gmail.com", "admin123");
        const funcUser = new UsuarioFuncionario("Operador", "operadorempresa@hotmail.com", "op123");

        const loginInvalido = autenticacaoService.autenticar(funcUser, "operadorempresa@hotmail.com", "senhaErrada");
        if (!loginInvalido && !autenticacaoService.isAutenticado()) {
            console.log(`[PASSOU] Fazer login com senha incorreta -> Negado corretamente.`);
        } else {
            console.error(`[FALHOU] Fazer login com senha incorreta -> Deveria ter negado!`);
        }

        // Teste 9: Funcionário tentar validar permissão de administrador
        autenticacaoService.autenticar(funcUser, "operadorempresa@hotmail.com", "op123");
        testarRegra("Funcionário tentar validar permissão de administrador", () => {
            autenticacaoService.validarPermissaoAdmin();
        });

        // Teste 10: Administrador validar permissão administrativa (e proteção de troca de sessão)
        // Nota: Nem chamamos deslogar() antes para testar também a regra de encerramento automático da sessão anterior!
        const loginAdmin = autenticacaoService.autenticar(adminUser, "adminempresa@gmail.com", "admin123");
        if (loginAdmin) {
            autenticacaoService.validarPermissaoAdmin();
            console.log(`[PASSOU] Administrador validar permissão administrativa -> Permitido com sucesso!`);
        }

        // Teste extra de segurança: Admin logado, outro usuário erra senha -> Admin não pode continuar logado
        autenticacaoService.autenticar(funcUser, "operadorempresa@hotmail.com", "senhaErrada");
        testarRegra("Tentativa de login falhada derruba sessão anterior do Admin", () => {
            autenticacaoService.validarPermissaoAdmin();
        });

    } catch (error: any) {
        console.error(`Erro inesperado no fluxo principal: ${error.message}`);
    }
}

executarSistema();