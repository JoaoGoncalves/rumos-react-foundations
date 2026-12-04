// Ver o resultado do exercício 05 — correr, na pasta js-moderno:
//   node solucoes/ver-05.js
// Para verem o vosso exercício, mudem o import para '../exercicios/05-metodos-array.js'.

import {
  titulos, disponiveis, totalPaginas, procurarPorIsbn, haAlgumAnterior,
  ordenarPorAno, nomeEditora, titulosDisponiveisDeJavaScript, contarPorTag,
} from './05-metodos-array.js';
import { livros } from '../dados/livros.js';

console.log(titulos(livros));                                  // [ 'Clean Code', 'Effective Java', … ]
console.log(disponiveis(livros).map((l) => l.id));             // [ 1, 3, 4, 6 ]
console.log(totalPaginas(livros));                             // 2271
console.log(procurarPorIsbn(livros, '978-0134685991').titulo); // Effective Java
console.log(haAlgumAnterior(livros, 2000));                    // true
console.log(ordenarPorAno(livros).map((l) => l.ano));          // [ 1994, 2008, 2008, 2018, 2018, 2019 ]
console.log(livros[0].ano);                                    // 2008  (o original não mudou)
console.log(nomeEditora(livros[4]));                           // Desconhecida
console.log(titulosDisponiveisDeJavaScript(livros));           // [ 'ELOQUENT JAVASCRIPT', 'JAVASCRIPT: THE GOOD PARTS' ]
console.log(contarPorTag(livros));                             // { 'boas-praticas': 3, java: 1, javascript: 2, arquitetura: 1 }
