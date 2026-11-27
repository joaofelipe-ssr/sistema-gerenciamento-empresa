import { Autenticavel } from "../interfaces/autenticavel";
import { Administrador } from "../models/usuarios/administrador";

class AutenticacaoService {

    //ATRIBUTO
    private usuarioAtual: Autenticavel | null = null;

    //GETTER
    getUsuarioAtual(): Autenticavel | null {
        return this.usuarioAtual;
    }

    //MÉTODOS
    autenticar(usuario: Autenticavel, email: string, senha: string): boolean {
        //Regra de segurança: encerra qualquer sessão anterior antes de iniciar uma nova tentativa
        if(this.usuarioAtual) {
            console.log("Encerrando sessão anterior antes de autenticar novo usuário...");
            this.deslogar();
        }

        const sucesso = usuario.login(email, senha);
        if(sucesso) {
            this.usuarioAtual = usuario;
            return true;
        }

        //Garante explicitamente que ninguém permaneça logado após falha
        this.usuarioAtual = null;
        return false;
    }

    deslogar(): void {
        if(this.usuarioAtual) {
            this.usuarioAtual.logout();
            this.usuarioAtual = null;
            console.log("Usuario deslogado");
        }
    }

    validarPermissaoAdmin(): void {
        if (!this.isAutenticado()) {
            throw new Error("Acesso Negado: Nenhum usuário autenticado no sistema.");
        }
        if (!(this.usuarioAtual instanceof Administrador)) {
            throw new Error("Acesso Negado: Operação permitida apenas para Administradores.");
        }
    }

    isAutenticado(): boolean {
        return this.usuarioAtual !== null;
    }
}

export { AutenticacaoService };
