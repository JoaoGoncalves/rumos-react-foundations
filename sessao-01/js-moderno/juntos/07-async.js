import { obterLivros, obterLivro } from '../dados/api-fake.js';

// uma Promise é um valor que chega mais tarde (como um CompletableFuture)
const promessa = obterLivros();
console.log(promessa);   // Promise { <pending> }


// com .then() e .catch()
promessa
  .then((livros) => console.log('then:', livros.length, 'livros'))
  .catch((erro) => console.error(erro.message));

// com async/await: lê-se como código síncrono
async function carregar() {
  try {
    const livro = await obterLivro(3);
    console.log('await:', livro.titulo);

    await obterLivro(99);               // esta rejeita
  } catch (erro) {
    console.error('erro:', erro.message);
  }
}
await carregar();


// várias em paralelo
const varios = await Promise.all([obterLivro(1), obterLivro(2)]);
console.log(varios.map((l) => l.titulo));



// fetch: o mesmo padrão, contra uma API a sério
async function buscarJson(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    // o fetch NÃO lança erro num 404 ou 500: temos de verificar
    throw new Error(`HTTP ${resposta.status}`);
  }
  return resposta.json();
}