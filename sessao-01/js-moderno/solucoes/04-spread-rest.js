// SOLUÇÃO — Exercício 04: spread (...), rest (...) e imutabilidade
// VER O RESULTADO — na pasta js-moderno:
//   node solucoes/ver-04.js
//
// Porque é que isto importa em React? O React só percebe que o estado mudou
// se lhe dermos um objeto/array NOVO. Nunca alteramos o original — criamos
// uma cópia com as alterações. O spread é a forma de o fazer.

// 1. Rest parameters (como varargs em Java: int... numeros)
//    somar(1, 2, 3) → 6     somar() → 0
//    (com um for...of também está certo; o reduce vemos na Parte 2)
export const somar = (...numeros) => numeros.reduce((total, n) => total + n, 0);

// 2. juntarListas([1, 2], [3]) → [1, 2, 3]   (sem alterar as listas originais)
export const juntarListas = (a, b) => [...a, ...b];

// 3. Devolve um NOVO livro com as alterações aplicadas. O original não pode mudar.
//    atualizarLivro(livro, { disponivel: false }) → { ...todos os campos, disponivel: false }
//    ERRADO, porque altera o original:
//      livro.disponivel = alteracoes.disponivel;
//      return livro;
//    CERTO: um objeto novo; o que vem depois sobrepõe-se ao que vem antes
export const atualizarLivro = (livro, alteracoes) => ({ ...livro, ...alteracoes });

// 4. Devolve um NOVO livro com a tag acrescentada ao array `tags`.
//    Nem o livro original nem o array original de tags podem mudar.
//    (o spread faz uma shallow copy: o array tags também tem de ser copiado)
export const adicionarTag = (livro, tag) => ({
  ...livro,
  tags: [...livro.tags, tag],
});

// 5. EXTRA: devolve uma NOVA lista sem o item com o id indicado.
//    removerPorId([{ id: 1 }, { id: 2 }], 1) → [{ id: 2 }]
export const removerPorId = (lista, id) => lista.filter((item) => item.id !== id);
