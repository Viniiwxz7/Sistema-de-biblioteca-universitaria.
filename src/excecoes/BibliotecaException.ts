export class BibliotecaException extends Error{

    constructor(mensagem:string){
        super(mensagem);
        this.name="BibliotecaException";
    }
}