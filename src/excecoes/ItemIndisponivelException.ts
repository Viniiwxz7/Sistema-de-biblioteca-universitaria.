import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException{

    constructor(codigo:string){
        super(`Item com código ${codigo} está indisponível no momento`);
        this.name="ItemIndisponivelException";
    }
}