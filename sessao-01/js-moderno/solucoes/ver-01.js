// Ver o resultado do exercício 01 — correr, na pasta js-moderno:
//   node solucoes/ver-01.js
// Para verem o vosso exercício, mudem o import para '../exercicios/01-modulos.js'.
// Se faltar um export, o Node dá erro logo aqui (does not provide an export named …).

import precoComIva, { IVA, formatarPreco, descreverLivro, livros } from './01-modulos.js';

console.log(IVA);                         // 0.23
console.log(formatarPreco(12.5));         // 12,50 €
console.log(descreverLivro(livros[0]));   // "Clean Code" de Robert C. Martin (2008)
console.log(precoComIva(10));             // 12.3
console.log(livros.length);               // 6 (EXTRA: o re-export)
