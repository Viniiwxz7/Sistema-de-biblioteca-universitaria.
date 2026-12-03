export class Usuario{
    private matricula : string;
    private nome : string;
    private bloqueado : boolean;

    constructor(matricula:string,nome:string){
        this.matricula=matricula;
        this.nome=nome;
        this.bloqueado=false;
    }

    getMatricula():string{
        return this.matricula;
    }

    setNome(nome:string):void{
        this.nome=nome;
    }

    getNome():string{
        return this.nome;
    }

    setBloqueado(bloqueado:boolean):void{
        this.bloqueado=bloqueado;
    }

    estaBloqueado():boolean{
        return this.bloqueado;
    }
}