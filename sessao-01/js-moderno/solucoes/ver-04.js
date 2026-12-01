// Ver o resultado do exercício 04 — correr, na pasta js-moderno:
//   node solucoes/ver-04.js
// Para verem o vosso exercício, mudem o import para '../exercicios/04-spread-rest.js'.

import { somar, juntarListas, atualizarLivro, adicionarTag, removerPorId } from './04-spread-rest.js';
import { livros } from '../dados/livros.js';

console.log(somar(1, 2, 3, 4));           // 10
console.log(juntarListas([1, 2], [3]));   // [ 1, 2, 3 ]

const livro = livros[0];
const atualizado = atualizarLivro(livro, { disponivel: false });
console.log(atualizado.disponivel, livro.disponivel);   // false true  (o original não mudou)

const comTag = adicionarTag(livro, 'react');
console.log(comTag.tags, livro.tags);     // [ 'boas-praticas', 'react' ] [ 'boas-praticas' ]

console.log(removerPorId(livros, 2).length);            // 5
