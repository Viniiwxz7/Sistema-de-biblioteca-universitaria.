import { BibliotecaException } from "./BibliotecaException";

export class UsuarioNaoEncontradoException extends BibliotecaException{

    constructor(matricula:string){
        super(`Usuário com matrícula ${matricula} não encontrado`);
        this.name="UsuarioNaoEncontradoException";
    }
}