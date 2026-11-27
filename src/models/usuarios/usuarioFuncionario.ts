import { Autenticavel } from "../../interfaces/autenticavel";

class UsuarioFuncionario implements Autenticavel {

    //ATRIBUTOS
    private senha: string;
    private logado: boolean = false;

    //CONSTRUTOR
    constructor(public nome: string, public email: string, senhaInicial: string) {
        this.senha = senhaInicial;
    }

    //IMPLEMNETAÇÃO DAS ASSINATURAS DA INTERFACE AUTENTICAVEL
    login(email: string, senha: string): boolean {
        if (this.email === email && this.senha === senha) {
            this.logado = true;
            return true;
        }
        return false;
    }

    logout(): void {
        this.logado = false;
    }

    isLogado(): boolean {
        return this.logado;
    }
}

export { UsuarioFuncionario };