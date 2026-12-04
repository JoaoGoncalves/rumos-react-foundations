# Exercício 3.2 · Números e realizadores (para casa)

React Foundations · Sessão 3 · no vosso projeto `mymovies`. Um ficheiro por componente, em `src/components`. **Entrega até terça, 8 de dezembro, à noite.**

Só usa o que já vimos: JSX com dados, props, listas com `map` e `key`, conditional rendering, composição de componentes, e os métodos de array da sessão 2 (`filter`, `reduce`, `toSorted`). O state fica para a sessão 4.

Antes de começar, colem isto no fim do vosso `src/index.css`:

```css
/* Exercício 3.2: o painel de números */

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.stat {
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card-bg);
}

.stat strong {
  display: block;
  font-size: 1.4rem;
}

.stat span {
  font-size: 0.85rem;
  color: var(--text-muted);
}
```

## A · O componente `MovieStats`

1. Criar `src/components/MovieStats.jsx`. Recebe **uma prop**, `movies` (um array de filmes).
2. Dentro de um `<section className="stats">`, mostra **quatro** `<div className="stat">`, cada um com o valor num `<strong>` e a legenda num `<span>`:
   - **filmes**: quantos filmes tem a lista;
   - **média do rating**: a média, com uma casa decimal, **ignorando** os filmes sem rating (`null`);
   - **o melhor**: o título do filme com o rating mais alto;
   - **sem rating**: quantos filmes não têm rating.
3. Se a lista vier **vazia**, em vez do painel mostra `<p className="empty">Sem dados</p>`.
4. No `App`, por baixo do `Header`: `<MovieStats movies={movies} />`. Experimentem também com `bestMovies` e com `fromTheFuture`: os números mudam, e a lista vazia mostra "Sem dados".

**Dicas**

- Calculem os valores no corpo da função, **antes do `return`**, em constantes, como fizemos no `Footer`. No JSX fica só `{average.toFixed(1)}`.
- A média: primeiro um `filter` para tirar os `null`, depois um `reduce` para somar, e por fim dividir pelo número de filmes com rating.
- O melhor: `toSorted` (nunca `sort`: não se alteram as props) e o primeiro elemento.
- O `return` antecipado é a forma mais limpa de tratar a lista vazia: `if (movies.length === 0) return <p …>`.

## B · Uma lista por realizador

1. No `App`, agrupar os filmes por realizador. Há duas formas:
   - `Object.groupBy(movies, (m) => m.director)`, que é a forma moderna;
   - um `reduce` que monta um objeto, como no exercício 05.

   As duas dão `{ 'Christopher Nolan': [ … ], 'David Fincher': [ … ], … }`.
2. Com `Object.entries`, passar de objeto para um array de pares `[realizador, filmes]`. Ficam só os realizadores com **3 ou mais filmes**, ordenados do que tem mais para o que tem menos (em caso de empate, por ordem alfabética: `localeCompare`).
3. Depois das quatro listas, mostrar **um `MovieList` por realizador**: o título é o nome e os filmes são os dele. É o mesmo `MovieList` do 3.1, sem mudar uma linha.

**Dicas**

- No `map`, o destructuring separa o par: `.map(([director, films]) => …)`.
- A `key` vai no elemento que o `map` devolve, aqui o `MovieList`. O nome do realizador serve de `key`, porque não se repete.
- Devem aparecer 5 realizadores, com o Christopher Nolan em primeiro (4 filmes).

## EXTRA

Se ainda não o fizeram, o EXTRA do 3.1: ordenar pelo rating, com a prop `sortByRating`. Depois usem-no nas listas por realizador.

## Antes de entregar

- [ ] Um componente por ficheiro, em `src/components`.
- [ ] Props com destructuring.
- [ ] `key` em todas as listas, também no `map` dos realizadores.
- [ ] Os arrays que chegam por props não se alteram (`filter`, `toSorted`; nunca `sort` nem `push`).
- [ ] A consola do browser sem avisos (atenção ao aviso da `key`), e `npm run lint` sem erros.

## Entregar

Até **terça, 8 de dezembro, à noite**, de uma destas formas:

- **Partilhar comigo o repositório** do vosso `mymovies` no GitHub (utilizador `JoaoGoncalves`);
- ou **enviar por email** para **edu@joaogoncalves.net** a pasta do projeto num `.zip`, **sem a `node_modules`** (e sem a `dist`). Em macOS ou Linux, na pasta `react-trabalho`:

```bash
zip -r mymovies-o-vosso-nome.zip mymovies -x "mymovies/node_modules/*" "mymovies/dist/*"
```

No Windows: apaguem primeiro a pasta `node_modules` (volta com `npm install`) e depois, no Explorador, botão direito › Comprimir para ficheiro ZIP.

## Para ler antes da sessão 4

Na sessão 4 começamos pelo **state**: componentes que se lembram de coisas e reagem a cliques. Para chegarem com a ideia, leiam em react.dev:

1. "Thinking in React", sobretudo os passos 3 a 5, sobre onde deve viver o state: https://react.dev/learn/thinking-in-react
2. "Responding to Events": https://react.dev/learn/responding-to-events
3. "State: A Component's Memory": https://react.dev/learn/state-a-components-memory
4. "Render and Commit": https://react.dev/learn/render-and-commit
5. "State as a Snapshot": https://react.dev/learn/state-as-a-snapshot

A solução do 3.2 chega ao repositório na sessão 4.
