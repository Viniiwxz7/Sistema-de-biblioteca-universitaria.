import { ItemAcervo } from "./ItemAcervo";

export class DVD extends ItemAcervo{

    constructor(codigo:string,titulo:string){
        super(codigo,titulo);
    }

    prazoEmprestimoDias():number{
        return 7;
    }
}