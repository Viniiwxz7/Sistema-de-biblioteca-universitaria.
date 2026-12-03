export interface Emprestavel{
    estaDisponivel():boolean;
    marcarComoEmprestado():void;
    marcarComoDevolvido():void;
    prazoEmprestimoDias():number;
}