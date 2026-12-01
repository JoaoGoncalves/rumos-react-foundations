// Ver o resultado do exercício 03 — correr, na pasta js-moderno:
//   node solucoes/ver-03.js
// Para verem o vosso exercício, mudem o import para '../exercicios/03-destructuring.js'.

import { resumoLivro, primeiroEUltimo, trocar, ligacao, separarPrimeiro } from './03-destructuring.js';
import { livros } from '../dados/livros.js';

console.log(resumoLivro(livros[0]));      // Clean Code — Robert C. Martin, 2008
console.log(primeiroEUltimo([1, 2, 3]));  // { primeiro: 1, ultimo: 3 }
console.log(trocar(['a', 'b']));          // [ 'b', 'a' ]
console.log(ligacao());                   // http://localhost:8080
console.log(ligacao({ porta: 3000 }));    // http://localhost:3000
console.log(separarPrimeiro([1, 2, 3]));  // { primeiro: 1, resto: [ 2, 3 ] }
