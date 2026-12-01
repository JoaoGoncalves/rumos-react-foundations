// Ver o resultado do exercício 02 — correr, na pasta js-moderno:
//   node solucoes/ver-02.js
// Para verem o vosso exercício, mudem o import para '../exercicios/02-arrow-functions.js'.

import { dobro, saudar, ehPar, criarPonto, criarContador } from './02-arrow-functions.js';

console.log(dobro(21));                   // 42
console.log(saudar('Ana'), saudar());     // Olá, Ana! Olá, formando!
console.log(ehPar(4), ehPar(7));          // true false
console.log(criarPonto(1, 2));            // { x: 1, y: 2 }

// EXTRA: closure
const contador = criarContador(5);
contador.incrementar();
console.log(contador.valor());            // 6
