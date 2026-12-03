<h1 align="center">📚 Sistema de Biblioteca Universitária</h1>

<p align="center">
  Módulo de domínio para controle de empréstimos de uma biblioteca universitária, feito em TypeScript para praticar Programação Orientada a Objetos.
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="POO" src="https://img.shields.io/badge/Paradigma-POO-ff69b4?style=for-the-badge">
</p>

---

## 📖 Sobre o projeto

Hoje a biblioteca controla tudo em planilha, e isso gera erros: itens emprestados duas vezes, matrículas digitadas errado, empréstimos para alunos bloqueados. Este módulo modela o acervo e os empréstimos de forma que:

- o sistema trata **qualquer item do acervo do mesmo jeito**, seja livro, DVD, periódico ou equipamento;
- o **prazo** de devolução é calculado automaticamente, de acordo com o tipo do item;
- cada situação de erro tem uma **exceção específica**, com mensagem clara para o atendente do balcão;
- se a biblioteca passar a emprestar um novo tipo de item (um projetor, por exemplo), basta criar **uma nova classe**, sem mexer no resto do sistema.

Nesta primeira etapa o foco é o **módulo de domínio**, sem interface gráfica.

## 📏 Prazos de empréstimo

| Tipo de item | Prazo |
|---|---|
| Livro | 14 dias |
| DVD | 7 dias |
| Periódico | 3 dias |
| Equipamento | 1 dia |

## 🗺️ Diagrama de classes

> O diagrama abaixo é renderizado automaticamente pelo GitHub. Getters e a maioria dos setters foram omitidos para deixá-lo mais legível.

```mermaid
classDiagram
  class Emprestavel {
    <<interface>>
    +estaDisponivel() boolean
    +marcarComoEmprestado() void
    +marcarComoDevolvido() void
    +prazoEmprestimoDias() number
  }
  class ItemAcervo {
    <<abstract>>
    -codigo: string
    -titulo: string
    -disponivel: boolean
    +getCodigo() string
    +getTitulo() string
    +setTitulo(titulo) void
    +estaDisponivel() boolean
    +marcarComoEmprestado() void
    +marcarComoDevolvido() void
    +prazoEmprestimoDias()* number
  }
  class Livro {
    +prazoEmprestimoDias() number
  }
  class DVD {
    +prazoEmprestimoDias() number
  }
  class Periodico {
    +prazoEmprestimoDias() number
  }
  class Equipamento {
    +prazoEmprestimoDias() number
  }
  class Usuario {
    -matricula: string
    -nome: string
    -bloqueado: boolean
    +estaBloqueado() boolean
    +setBloqueado(bloqueado) void
  }
  class Emprestimo {
    -usuario: Usuario
    -item: ItemAcervo
    -dataEmprestimo: Date
    -dataPrevistaDevolucao: Date
  }
  class Biblioteca {
    -usuarios: Usuario[]
    -itens: ItemAcervo[]
    -emprestimos: Emprestimo[]
    +cadastrarUsuario() void
    +cadastrarItem() void
    +emprestar() Emprestimo
    +devolver() void
    +itensDisponiveis() ItemAcervo[]
  }
  class BibliotecaException {
    +message: string
  }
  class ItemIndisponivelException
  class UsuarioBloqueadoException
  class ItemNaoEncontradoException
  class UsuarioNaoEncontradoException
  Emprestavel <|.. ItemAcervo
  ItemAcervo <|-- Livro
  ItemAcervo <|-- DVD
  ItemAcervo <|-- Periodico
  ItemAcervo <|-- Equipamento
  Usuario "1" <-- "*" Emprestimo
  ItemAcervo "1" <-- "*" Emprestimo
  Biblioteca o-- Usuario
  Biblioteca o-- ItemAcervo
  Biblioteca o-- Emprestimo
  BibliotecaException <|-- ItemIndisponivelException
  BibliotecaException <|-- UsuarioBloqueadoException
  BibliotecaException <|-- ItemNaoEncontradoException
  BibliotecaException <|-- UsuarioNaoEncontradoException
```

**Legenda**

| Símbolo | Significado |
|---|---|
| `◁──` | Herança (generalização) |
| `◁··` | Realização (a classe implementa a interface) |
| `◇──` | Agregação |
| `──▷` com `1` e `*` | Associação com multiplicidade |
| `-` / `+` | Visibilidade: `private` / `public` |
| `*` | Método abstrato |

## 📁 Estrutura do projeto

```
biblioteca/
├── package.json
├── tsconfig.json
├── .gitignore
└── src/
    ├── interfaces/
    │   └── Emprestavel.ts
    ├── itens/
    │   ├── ItemAcervo.ts
    │   ├── Livro.ts
    │   ├── DVD.ts
    │   ├── Periodico.ts
    │   └── Equipamento.ts
    ├── excecoes/
    │   ├── BibliotecaException.ts
    │   ├── ItemIndisponivelException.ts
    │   ├── UsuarioBloqueadoException.ts
    │   ├── ItemNaoEncontradoException.ts
    │   └── UsuarioNaoEncontradoException.ts
    ├── Usuario.ts
    ├── Emprestimo.ts
    ├── Biblioteca.ts
    └── main.ts
```

## 🚀 Como executar

**Pré-requisitos:** [Node.js](https://nodejs.org/) e [Git](https://git-scm.com/) instalados.

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git

# 2. Entre na pasta do projeto
cd NOME-DO-REPOSITORIO

# 3. Instale as dependências
npm install

# 4. Execute o cenário de teste
npx ts-node src/main.ts
```

Feito com 💙 por **SEU NOME** como atividade de Programação Orientada a Objetos.

[![GitHub](https://img.shields.io/badge/GitHub-SEU--USUARIO-181717?style=flat&logo=github)](https://github.com/SEU-USUARIO)
