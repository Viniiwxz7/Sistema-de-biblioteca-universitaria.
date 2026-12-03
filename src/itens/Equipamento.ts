import { ItemAcervo } from "./ItemAcervo";

export class Equipamento extends ItemAcervo{

    constructor(codigo:string,titulo:string){
        super(codigo,titulo);
    }

    prazoEmprestimoDias():number{
        return 1;
    }
}