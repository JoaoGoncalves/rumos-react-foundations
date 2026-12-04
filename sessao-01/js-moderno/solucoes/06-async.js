// SOLUÇÃO — Exercício 06: Promises e async/await
// VER O RESULTADO — na pasta js-moderno:
//   node solucoes/ver-06.js
//
// Uma Promise é parecida com um CompletableFuture em Java: um valor que chega mais tarde.
// A partir da sessão 4 é assim que vamos ler os filmes da API com fetch().

import { obterLivros, obterLivro } from '../dados/api-fake.js';

// 1. Com .then(): o return é obrigatório, senão a função devolve undefined e não a Promise.
//    O .then() devolve uma Promise NOVA com o resultado do map.
export const carregarTitulosComThen = () =>
  obterLivros().then((livros) => livros.map((l) => l.titulo));

// 2. O mesmo, com async/await: lê-se de cima para baixo, como código síncrono.
//    Uma função async devolve SEMPRE uma Promise.
export const carregarTitulos = async () => {
  const livros = await obterLivros();
  return livros.map((l) => l.titulo);
};

// 3. try/catch: como em Java, mas o erro só é apanhado porque fazemos await.
//    (sem o await, a Promise rejeitada saía da função antes do catch)
export const carregarLivroSeguro = async (id) => {
  try {
    return await obterLivro(id);
  } catch {
    return null;
  }
};

// 4. Promise.all: os pedidos arrancam todos ao mesmo tempo (o map cria as Promises)
//    e o resultado vem pela ordem dos ids, não pela ordem em que acabam.
//    ERRADO (funciona, mas é sequencial: um pedido de cada vez):
//      for (const id of ids) resultado.push(await obterLivro(id));
export const carregarVarios = (ids) => Promise.all(ids.map((id) => obterLivro(id)));

// 5. EXTRA: fetch a sério. O fetch só rejeita se não houver rede;
//    um 404 ou um 500 chegam como resposta "normal", com ok === false.
export const buscarJson = async (url) => {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`HTTP ${resposta.status}`);
  }
  return resposta.json();
};
