import { UsuarioBase } from "./usuarioBase";

class UsuarioFuncionario extends UsuarioBase {

    //CONSTRUTOR
    constructor(nome: string, email: string, senha: string) {
        super(nome, email, senha);
    }
}

export { UsuarioFuncionario };