import { UsuarioBase } from "./usuarioBase";

class Administrador extends UsuarioBase {

    //CONSTRUTOR
    constructor(nome: string, email: string, senha: string) {
        super(nome, email, senha);
    }
}

export { Administrador };

