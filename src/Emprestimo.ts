import { Usuario } from "./Usuario";
import { ItemAcervo } from "./itens/ItemAcervo";

export class Emprestimo{
    private usuario : Usuario;
    private item : ItemAcervo;
    private dataEmprestimo : Date;
    private dataPrevistaDevolucao : Date;

    constructor(usuario:Usuario,item:ItemAcervo){
        this.usuario=usuario;
        this.item=item;
        this.dataEmprestimo=new Date();
        this.dataPrevistaDevolucao=new Date(this.dataEmprestimo);
        this.dataPrevistaDevolucao.setDate(this.dataPrevistaDevolucao.getDate()+item.prazoEmprestimoDias());
    }

    getUsuario():Usuario{
        return this.usuario;
    }

    getItem():ItemAcervo{
        return this.item;
    }

    getDataEmprestimo():Date{
        return this.dataEmprestimo;
    }

    getDataPrevistaDevolucao():Date{
        return this.dataPrevistaDevolucao;
    }
}