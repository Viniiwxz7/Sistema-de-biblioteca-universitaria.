import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException{

    constructor(matricula:string){
        super(`Usuário com matrícula ${matricula} está bloqueado`);
        this.name="UsuarioBloqueadoException";
    }
}