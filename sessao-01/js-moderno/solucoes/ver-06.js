// Ver o resultado do exercício 06 — correr, na pasta js-moderno:
//   node solucoes/ver-06.js
// Para verem o vosso exercício, mudem o import para '../exercicios/06-async.js'.
// As funções devolvem Promises: usamos await (num módulo pode ser usado fora de uma função).

import { carregarTitulosComThen, carregarTitulos, carregarLivroSeguro, carregarVarios } from './06-async.js';

console.log(await carregarTitulosComThen());       // [ 'Clean Code', 'Effective Java', … ]
console.log(await carregarTitulos());              // o mesmo
console.log((await carregarLivroSeguro(2)).titulo); // Effective Java
console.log(await carregarLivroSeguro(999));       // null
console.log((await carregarVarios([3, 1])).map((l) => l.id)); // [ 3, 1 ]
