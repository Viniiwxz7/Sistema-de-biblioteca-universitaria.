import { BibliotecaException } from "./BibliotecaException";

export class ItemNaoEncontradoException extends BibliotecaException{

    constructor(codigo:string){
        super(`Item com código ${codigo} não encontrado`);
        this.name="ItemNaoEncontradoException";
    }
}