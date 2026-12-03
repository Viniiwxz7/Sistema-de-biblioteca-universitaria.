import { ItemAcervo } from "./ItemAcervo";

export class Livro extends ItemAcervo{

    constructor(codigo:string,titulo:string){
        super(codigo,titulo);
    }

    prazoEmprestimoDias():number{
        return 14;
    }
}