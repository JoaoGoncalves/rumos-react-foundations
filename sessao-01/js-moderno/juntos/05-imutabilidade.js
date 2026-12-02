import {livros} from '../dados/livros.js';

/// 1. primitivos, copy by value
let a = 10;
let b = a;

/* console.log(b);
b = 20;
console.log(b);
console.log(a); */

// 2. Objectos e arrays, copy by reference
const livro = livros[0];
const outro = livro;

//console.log(outro);

outro.disponivel = false;
console.log(outro.disponivel);
console.log(livro.disponivel);

console.log('3.', ({id:1} === {id: 1})); // copy by reference

const devolvido = {...livro, disponivel: true}; // clone do livro par auma referencia (obj ) nova
console.log('devolvido: ', devolvido.disponivel);
console.log('livro: ', livro.disponivel);

// 5. cuidado, shallow copy, so copia o 1 nivel
//console.log(livro);
const copia = {...livro};
console.log('4.',copia.tags === livro.tags );
//copia.tags.push('react');
//console.log(copia.tags);
console.log(livro.tags);

const copiaCerta = {...livro, tags: [...livro.tags, 'React']};
console.log(livro.tags);
console.log(copiaCerta.tags);

const clone = structuredClone(livro);


