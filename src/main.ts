import { Biblioteca } from "./Biblioteca";
import { Usuario } from "./Usuario";
import { Livro } from "./itens/Livro";
import { DVD } from "./itens/DVD";
import { Periodico } from "./itens/Periodico";
import { Equipamento } from "./itens/Equipamento";
import { ItemIndisponivelException } from "./excecoes/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./excecoes/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./excecoes/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./excecoes/UsuarioNaoEncontradoException";
import { BibliotecaException } from "./excecoes/BibliotecaException";

const biblioteca = new Biblioteca();

function executar(descricao: string, acao: () => void): void {
    console.log(`\n> ${descricao}`);
    try {
        acao();
    } catch (erro) {
        if (erro instanceof UsuarioNaoEncontradoException) {
            console.log(`  [Usuário não encontrado] ${erro.message}`);
        } else if (erro instanceof ItemNaoEncontradoException) {
            console.log(`  [Item não encontrado] ${erro.message}`);
        } else if (erro instanceof UsuarioBloqueadoException) {
            console.log(`  [Usuário bloqueado] ${erro.message}`);
        } else if (erro instanceof ItemIndisponivelException) {
            console.log(`  [Item indisponível] ${erro.message}`);
        } else if (erro instanceof BibliotecaException) {
            console.log(`  [Erro da biblioteca] ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

function emprestar(matricula: string, codigo: string): void {
    const emprestimo = biblioteca.emprestar(matricula, codigo);
    console.log(
        `  Empréstimo realizado: "${emprestimo.getItem().getTitulo()}" para ` +
        `${emprestimo.getUsuario().getNome()}. ` +
        `Devolver até ${emprestimo.getDataPrevistaDevolucao().toLocaleDateString("pt-BR")} ` +
        `(prazo: ${emprestimo.getItem().prazoEmprestimoDias()} dia(s)).`
    );
}

function devolver(codigo: string): void {
    biblioteca.devolver(codigo);
    console.log(`  Item ${codigo} devolvido.`);
}

function listarDisponiveis(): void {
    console.log("\n===== ITENS DISPONÍVEIS =====");
    biblioteca.itensDisponiveis().forEach((item) => {
        console.log(`  ${item.getCodigo()} - ${item.getTitulo()}`);
    });
}

// ===== Cadastros =====
biblioteca.cadastrarItem(new Livro("L001", "Clean Code"));
biblioteca.cadastrarItem(new Livro("L002", "Estruturas de Dados"));
biblioteca.cadastrarItem(new Periodico("P001", "Revista Ciência Hoje"));
biblioteca.cadastrarItem(new Periodico("P002", "Revista Scientific American"));
biblioteca.cadastrarItem(new DVD("D001", "Documentário Cosmos"));
biblioteca.cadastrarItem(new DVD("D002", "Documentário Planeta Terra"));
biblioteca.cadastrarItem(new Equipamento("E001", "Calculadora Científica"));
biblioteca.cadastrarItem(new Equipamento("E002", "Calculadora Financeira"));

const ana = new Usuario("2024-001", "Ana");
const bruno = new Usuario("2024-002", "Bruno");
const carla = new Usuario("2024-003", "Carla");
carla.setBloqueado(true);
biblioteca.cadastrarUsuario(ana);
biblioteca.cadastrarUsuario(bruno);
biblioteca.cadastrarUsuario(carla);

listarDisponiveis();

// ===== Caminho feliz: 4 empréstimos =====
console.log("\n===== EMPRÉSTIMOS =====");
executar("Ana pega o livro L001", () => emprestar("2024-001", "L001"));
executar("Bruno pega o DVD D001", () => emprestar("2024-002", "D001"));
executar("Ana pega a calculadora E001", () => emprestar("2024-001", "E001"));
executar("Bruno pega o periódico P001", () => emprestar("2024-002", "P001"));

listarDisponiveis();

// ===== Caminhos de erro =====
console.log("\n===== ERROS =====");
executar("Bruno tenta pegar o L001, que já está emprestado", () => emprestar("2024-002", "L001"));
executar("Matrícula inexistente", () => emprestar("2024-999", "L002"));
executar("Carla (bloqueada) tenta pegar o L002", () => emprestar("2024-003", "L002"));
executar("Código de item inexistente", () => emprestar("2024-001", "X999"));

// ===== Devoluções =====
console.log("\n===== DEVOLUÇÕES =====");
executar("Devolução do L001", () => devolver("L001"));
executar("Devolução do D001", () => devolver("D001"));
executar("Devolução do L001 de novo (não está emprestado)", () => devolver("L001"));

listarDisponiveis();

executar("Bruno pega o L001 (agora disponível de novo)", () => emprestar("2024-002", "L001"));