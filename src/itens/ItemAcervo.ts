import type { Emprestavel } from "../interfaces/Emprestavel";

export abstract class ItemAcervo implements Emprestavel{
    private codigo : string;
    private titulo : string;
    private disponivel : boolean;

    constructor(codigo:string,titulo:string){
        this.codigo=codigo;
        this.titulo=titulo;
        this.disponivel=true;
    }

    getCodigo():string{
        return this.codigo;
    }

    setTitulo(titulo:string):void{
        this.titulo=titulo;
    }

    getTitulo():string{
        return this.titulo;
    }

    estaDisponivel():boolean{
        return this.disponivel;
    }

    marcarComoEmprestado():void{
        this.disponivel=false;
    }

    marcarComoDevolvido():void{
        this.disponivel=true;
    }

    abstract prazoEmprestimoDias():number;
}