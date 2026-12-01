import { Autenticavel } from "../../interfaces/autenticavel";

abstract class UsuarioBase implements Autenticavel {

    //ATRIBUTOS
    public readonly nome: string;
    public readonly email: string
    private senha: string;
    private logado: boolean = false;

    //CONSTRUTOR
    constructor(nome: string, email: string, senha: string) {
        if(!nome || nome.trim() === ""){
            throw new Error("O nome do usuário não pode ser vazio.");
        }
        if(!email || !email.includes("@")){
            throw new Error("O e-mail do usuário é inválido.");
        }
        if (!senha || senha.length < 4) {
            throw new Error("A senha deve ter pelo menos 4 caracteres.");
        }

        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }

    //MÉTODOS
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

export { UsuarioBase };