import { Usuario } from "./Usuario";
import { Emprestimo } from "./Emprestimo";
import { ItemAcervo } from "./itens/ItemAcervo";
import { BibliotecaException } from "./excecoes/BibliotecaException";
import { ItemIndisponivelException } from "./excecoes/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./excecoes/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./excecoes/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./excecoes/UsuarioNaoEncontradoException";

export class Biblioteca{
    private usuarios : Usuario[];
    private itens : ItemAcervo[];
    private emprestimos : Emprestimo[];

    constructor(){
        this.usuarios=[];
        this.itens=[];
        this.emprestimos=[];
    }

    cadastrarUsuario(usuario:Usuario):void{
        this.usuarios.push(usuario);
    }

    cadastrarItem(item:ItemAcervo):void{
        this.itens.push(item);
    }

    emprestar(matricula:string,codigo:string):Emprestimo{
        const usuario=this.buscarUsuario(matricula);
        if(usuario===undefined){
            throw new UsuarioNaoEncontradoException(matricula);
        }

        const item=this.buscarItem(codigo);
        if(item===undefined){
            throw new ItemNaoEncontradoException(codigo);
        }

        if(usuario.estaBloqueado()){
            throw new UsuarioBloqueadoException(matricula);
        }

        if(!item.estaDisponivel()){
            throw new ItemIndisponivelException(codigo);
        }

        const emprestimo=new Emprestimo(usuario,item);
        item.marcarComoEmprestado();
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }

    devolver(codigo:string):void{
        const item=this.buscarItem(codigo);
        if(item===undefined){
            throw new ItemNaoEncontradoException(codigo);
        }

        const posicao=this.emprestimos.findIndex((emprestimo)=>emprestimo.getItem().getCodigo()===codigo);
        if(posicao===-1){
            throw new BibliotecaException(`O item com código ${codigo} não está emprestado`);
        }

        item.marcarComoDevolvido();
        this.emprestimos.splice(posicao,1);
    }

    itensDisponiveis():ItemAcervo[]{
        return this.itens.filter((item)=>item.estaDisponivel());
    }

    private buscarUsuario(matricula:string):Usuario | undefined{
        return this.usuarios.find((usuario)=>usuario.getMatricula()===matricula);
    }

    private buscarItem(codigo:string):ItemAcervo | undefined{
        return this.itens.find((item)=>item.getCodigo()===codigo);
    }
}