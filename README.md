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
    +bloquear() void
    +desbloquear() void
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
