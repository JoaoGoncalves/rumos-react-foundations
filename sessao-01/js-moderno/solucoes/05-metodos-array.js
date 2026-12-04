// SOLUÇÃO — Exercício 05: métodos de array, optional chaining (?.) e nullish coalescing (??)
// VER O RESULTADO — na pasta js-moderno:
//   node solucoes/ver-05.js
//
// Java: livros.stream().filter(l -> l.isDisponivel()).map(Livro::getTitulo).toList()
// JS:   livros.filter((l) => l.disponivel).map((l) => l.titulo)
// Em React vamos usar o map para transformar um array de dados num array de componentes.



// 1. map: devolve um array só com os títulos
export const titulos = (livros) => livros.map((l) => l.titulo);

// 2. filter: devolve só os livros com disponivel === true
export const disponiveis = (livros) => livros.filter((l) => l.disponivel);

// 3. reduce: soma das páginas de todos os livros
//    O 0 é o valor inicial do acumulador (sem ele, uma lista vazia dá erro).
export const totalPaginas = (livros) => livros.reduce((total, l) => total + l.paginas, 0);

// 4. find: devolve o livro com o ISBN indicado (ou undefined se não existir)
export const procurarPorIsbn = (livros, isbn) => livros.find((l) => l.isbn === isbn);

// 5. some: há algum livro publicado antes do ano indicado? (true/false)
export const haAlgumAnterior = (livros, ano) => livros.some((l) => l.ano < ano);

// 6. Um NOVO array ordenado por ano (crescente), sem alterar o original.
//    O comparador é como o Comparator do Java: negativo, zero ou positivo.
//    ERRADO, porque reordena o original: livros.sort((a, b) => a.ano - b.ano)
export const ordenarPorAno = (livros) => livros.toSorted((a, b) => a.ano - b.ano);

// 7. ?. pára (e dá undefined) se a editora não existir; ?? troca undefined/null pelo valor por omissão.
//    Porquê ?? e não ||? O || também trocaria '' e 0, que podem ser valores válidos.
export const nomeEditora = (livro) => livro.editora?.nome ?? 'Desconhecida';

// 8. Encadeamento: cada método devolve um array novo, por isso podemos continuar.
export const titulosDisponiveisDeJavaScript = (livros) =>
  livros
    .filter((l) => l.disponivel && l.tags.includes('javascript'))
    .map((l) => l.titulo.toUpperCase());

// 9. EXTRA: conta quantos livros há por tag
//    O acumulador é um objeto; para cada tag, soma 1 ao que já lá estava (ou a 0).
export const contarPorTag = (livros) =>
  livros
    .flatMap((l) => l.tags)
    .reduce((contagem, tag) => ({ ...contagem, [tag]: (contagem[tag] ?? 0) + 1 }), {});

// Com um for...of também está certo (o EXTRA permitia ciclos):
//   const contagem = {};
//   for (const livro of livros) {
//     for (const tag of livro.tags) contagem[tag] = (contagem[tag] ?? 0) + 1;
//   }
//   return contagem;
