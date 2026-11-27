interface Autenticavel {
    //CONTRATOS DE ASSINATURAS
    login(email: string, senha: string): boolean;
    logout(): void;
}

export { Autenticavel };