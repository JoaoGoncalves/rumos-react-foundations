import {livros} from '../dados/livros.js';


// map: transformar cada elemento (em React: desenhar listas)
const titulos = livros.map(l => l.titulo);
//console.log(titulos);

// filter: ficar só com alguns
const disponiveis = livros.filter((l) => l.disponivel);
//console.log(disponiveis.length, 'disponíveis');

// encadear (parecido com as Streams de Java, mas sem .stream() nem .toList())
//console.log(livros.filter((l) => l.ano >= 2018).map((l) => l.titulo));

// reduce: juntar tudo num só valor
const totalPaginas = livros.reduce((total, l) => total + l.paginas, 0);
//console.log('Total de páginas:', totalPaginas);


// find: o primeiro que encaixa, ou undefined (não há Optional)
//console.log(livros.find((l) => l.id === 3)?.titulo);
//console.log(livros.find((l) => l.id === 99)?.titulo ?? 'nao existe livro');

