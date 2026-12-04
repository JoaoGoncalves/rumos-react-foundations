# Sessão 3 · Componentes, props e listas

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 6.ª 4 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · 👀 SÓ VER é para ver no ecrã do formador, sem escrever · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

- Antes de começar: onde ficámos 3 · soluções 05 e 06, 4 e 5
- Parte 1 · JSX e componentes: rever o arranque 7 a 9 · JSX com dados 10 → juntos 11 e 12 · cábula 13 · sozinhos 14 → solução 15
- Parte 2 · Props e listas: teoria 17 → juntos 18 · intervalo 19 · teoria 20 → juntos 21 · sozinhos 22 → solução 23 · para casa, o exercício 3.2, 24
- Fecho: cábula 25 · resumo 26 · até 4.ª 27

O state (`useState` e `onClick`) passou para o início da sessão 4.

---

## Antes de começar

- `git pull` na pasta do repositório e copiar a pasta `sessao-03` para a vossa `react-trabalho`.
- **O `mymovies` passa para a raiz da `react-trabalho`:** é o mesmo projeto até ao fim do curso. Com o `npm run dev` parado:

```bash
cd ~/Documents/react-trabalho
mv sessao-02/mymovies .
cd mymovies
npm run dev
```

**Não arranca?** Copiem `rumos-react-foundations/mymovies` para a vossa `react-trabalho/` e, lá dentro, `npm install` e `npm run dev`.

### ✅ SOLUÇÃO · Exercício 05 · slide 4

> Em `react-trabalho/sessao-01/js-moderno`. Depois do `git pull` do fim da sessão: `node solucoes/ver-05.js`.

```js
// 1. map: devolve um array só com os títulos
export const titulos = (livros) => livros.map((l) => l.titulo);

// 2. filter: devolve só os livros com disponivel === true
export const disponiveis = (livros) => livros.filter((l) => l.disponivel);

// 3. reduce: soma das páginas de todos os livros
//    O 0 é o valor inicial do acumulador (sem ele, uma lista vazia dá erro).
export const totalPaginas = (livros) => livros.reduce((total, l) => total + l.paginas, 0);

// 4. find: devolve o livro com o ISBN indicado (ou undefined se não existir)
export const procurarPorIsbn = (livros, isbn) => livros.find((l) => l.isbn === isbn);

// 5. some: há algum livro publicado antes do ano indicado? (true/false)
export const haAlgumAnterior = (livros, ano) => livros.some((l) => l.ano < ano);

// 6. Um NOVO array ordenado por ano (crescente), sem alterar o original.
//    O comparador é como o Comparator do Java: negativo, zero ou positivo.
//    ERRADO, porque reordena o original: livros.sort((a, b) => a.ano - b.ano)
export const ordenarPorAno = (livros) => livros.toSorted((a, b) => a.ano - b.ano);

// 7. ?. pára (e dá undefined) se a editora não existir; ?? troca undefined/null pelo valor por omissão.
//    Porquê ?? e não ||? O || também trocaria '' e 0, que podem ser valores válidos.
export const nomeEditora = (livro) => livro.editora?.nome ?? 'Desconhecida';

// 8. Encadeamento: cada método devolve um array novo, por isso podemos continuar.
export const titulosDisponiveisDeJavaScript = (livros) =>
  livros
    .filter((l) => l.disponivel && l.tags.includes('javascript'))
    .map((l) => l.titulo.toUpperCase());

// 9. EXTRA: conta quantos livros há por tag
//    O acumulador é um objeto; para cada tag, soma 1 ao que já lá estava (ou a 0).
export const contarPorTag = (livros) =>
  livros
    .flatMap((l) => l.tags)
    .reduce((contagem, tag) => ({ ...contagem, [tag]: (contagem[tag] ?? 0) + 1 }), {});

// Com um for...of também está certo (o EXTRA permitia ciclos):
//   const contagem = {};
//   for (const livro of livros) {
//     for (const tag of livro.tags) contagem[tag] = (contagem[tag] ?? 0) + 1;
//   }
//   return contagem;
```

### ✅ SOLUÇÃO · Exercício 06 · slide 5

```js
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
```

- **1:** sem o `return`, a função devolve `undefined` e não a Promise.
- **3:** sem o `await`, a Promise rejeitada sai da função antes do `catch`.
- **4:** um `for` com `await` lá dentro também funciona, mas faz um pedido de cada vez.
- **5:** o `fetch` só rejeita quando não há rede. Um 404 ou um 500 chegam como resposta, com `ok === false`. É isto que vamos usar na sessão 4.

---

## Parte 1 · JSX e componentes

### 📖 TEORIA · Rever o arranque · slides 7 a 9

- `index.html` tem um `<div id="root">` vazio e carrega o `src/main.jsx`.
- `main.jsx`: `createRoot(document.getElementById('root')).render(<App />)`.
- Um componente é **uma função com nome em PascalCase que devolve JSX**: um só elemento raiz, `className` em vez de `class`, todas as tags fechadas.

### 📖 TEORIA · JSX com dados · slide 10

```jsx
const { title, year, rating } = movie;

<h2>{title}</h2>
<h2>{title.toUpperCase()}</h2>
<p>{2026 - year} anos</p>

<span className={rating >= 8 ? 'high' : 'normal'}>
  ⭐ {rating?.toFixed(1) ?? 'Sem rating'}
</span>

{rating >= 9 && <span>🏆</span>}

{/* um comentário dentro do JSX */}
```

- **Dentro de `{ }`, qualquer expressão**: variáveis, contas, métodos, template literals. Tudo o que podia estar à direita de um `=`.
- **Instruções não**: nada de `if` nem `for`. O ternário faz de `if`; o `map` faz de `for` (na Parte 2).
- **Também nos atributos**: `className={…}`, sem aspas à volta das chavetas.
- **`&&` para mostrar ou não**: se a condição for falsa, não aparece nada. Cuidado: `{movies.length && …}` mostra um `0` quando a lista está vazia; usem `movies.length > 0 && …`.

### ✍️ STOP · ESCREVER JUNTOS · O MovieCard e o App · slides 11 e 12

> Passo 1: `src/components/MovieCard.jsx`. Os dados vêm do `db.json`, que o Vite deixa importar como um módulo.

```jsx
// Um componente que usa expressões JavaScript dentro do JSX com { }.
// Os dados vêm do db.json, com o mesmo contrato da API MyMovies:
// { id, title, director, year, rating }.
// Por agora, o cartão mostra sempre o primeiro filme.
// Na sessão 3 vamos passar o filme de fora, através de props.
import db from '../../db.json';

const movie = db.movies[0];

function MovieCard() {
  const { title, director, year, rating } = movie; // destructuring!

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      {/* ?. e ??: há filmes sem rating (null) */}
      <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
        ⭐ {rating?.toFixed(1) ?? 'Sem rating'}
      </span>
    </article>
  );
}

export default MovieCard;
```

> Passo 2: compor no `src/App.jsx`.

```jsx
// O componente raiz: compõe os outros componentes como se fossem tags HTML.
import Header from './components/Header.jsx';
import MovieCard from './components/MovieCard.jsx';

function App() {
  return (
    <main className="app">
      <Header />
      <section className="grid">
        {/* O mesmo componente pode ser usado várias vezes */}
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </section>
    </main>
  );
}

export default App;
```

- **Página em branco?** F12 › **Console**, e o terminal onde corre o `npm run dev`: o erro diz o ficheiro e a linha.
- `'X' is not defined`: falta o `import` do componente.
- `Failed to resolve import "../../db.json"`: o `db.json` não está na pasta `mymovies` (ao lado do `package.json`).
- Os três cartões mostram o mesmo filme **de propósito**: com as **props**, cada um mostra o seu.

### 🧑‍💻 SOZINHOS · Exercícios 2.1 e 2.2 · slides 13 e 14

O enunciado completo está em `sessao-02/primeiro-componente-exercicio.md`. A cábula da sessão 2 está no slide 13.

- **2.1 · O cartão do formando:** um `TraineeCard` com os vossos dados; nome completo em maiúsculas, as iniciais, a idade e, com um ternário, "Já programa em JavaScript" ou "A aprender JavaScript".
- **2.2 · O desafio, um Footer:** lógica JavaScript antes do `return` (um objeto `course` e um template literal).

### ✅ SOLUÇÃO · Exercícios 2.1 e 2.2 · slide 15

> No fim da sessão, o projeto com o 2.1 e o 2.2 fica no `mymovies/` da raiz do repositório.

```jsx
// Exercício 2.1 (sozinhos) — o cartão do formando.
// Um objeto com os nossos dados e um componente que os mostra.

const trainee = {
  firstName: 'Rita',
  lastName: 'Marques',
  city: 'Porto',
  previousJob: 'contabilista',
  birthYear: 1995,
  knowsJavaScript: false,
};

function TraineeCard() {
  const { firstName, lastName, city, previousJob, birthYear, knowsJavaScript } = trainee;
  const fullName = `${firstName} ${lastName}`.toUpperCase();

  return (
    <article className="card">
      <h2>
        {fullName} ({firstName[0]}
        {lastName[0]})
      </h2>
      <p className="subtitle">
        {2026 - birthYear} anos · {city} · {previousJob}
      </p>
      <span className={`badge ${knowsJavaScript ? 'high' : 'normal'}`}>
        {knowsJavaScript ? 'Já programa em JavaScript' : 'A aprender JavaScript'}
      </span>
    </article>
  );
}

export default TraineeCard;
```

```jsx
// Exercício 2.2 (desafio) — um componente com lógica JavaScript antes do return.

const course = { name: 'React Foundations', provider: 'Rumos', sessions: 9 };

function Footer() {
  const { name, provider, sessions } = course;
  const description = `${name} · ${provider} · ${sessions} sessões`;

  return <footer className="footer">{description}</footer>;
}

export default Footer;
```

### 🔍 OPCIONAL · Um favicon com emoji

O ícone do separador do browser é definido no `index.html`. Para usar um emoji, criem `public/pipocas.svg` (ou copiem o que está em `sessao-03/ficheiros-mymovies/pipocas.svg`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🍿</text></svg>
```

e, no `index.html`, apontem o `link rel="icon"` para ele (o que está na pasta `public` é servido na raiz, `/`):

```html
<link rel="icon" type="image/svg+xml" href="/pipocas.svg" />
```

Continua o ícone antigo? O browser guarda os favicons em cache: recarreguem com **Cmd+Shift+R** (no Windows, **Ctrl+Shift+R**).

---

## Parte 2 · Props e listas

### 📖 TEORIA · Props · slide 17

```jsx
// quem usa: passa os dados como atributos
<MovieCard movie={db.movies[0]} />

// o React junta os atributos num objeto e passa-o à função: é o props
function MovieCard(props) {
  console.log(props); // { movie: { id: 1, title: 'The Godfather', … } }
  const { title } = props.movie;
}

// daqui para a frente: destructuring nos parâmetros
function MovieCard({ movie }) {
  const { title, director } = movie;
}
```

- **Os argumentos de um componente**: como os de um construtor em Java. Quem usa o componente decide os dados; o componente não os vai buscar.
- **Quem cria o objeto é o React**: junta todos os atributos da tag num objeto, `props`, e passa-o como argumento à função. Vemo-lo uma vez com um `console.log`; depois, com destructuring, tiramos logo o que interessa.
- **Só de leitura**: o filho nunca altera as props. Os dados mudam no pai (sessão 4).
- **Qualquer valor**: texto entre aspas (`title="Os melhores"`); tudo o resto entre `{ }` (`year={1972}`, `movie={movie}`, `onClick={…}`).

### ✍️ STOP · ESCREVER JUNTOS · O filme chega por props · slide 18

> Passo 1: o `MovieCard` deixa de importar o `db.json` e recebe as props. Primeiro, para ver o objeto que o React cria:

```jsx
function MovieCard(props) {
  console.log(props); // na consola (F12): { movie: { id: 1, title: 'The Godfather', … } }
  const { title, director, year, rating } = props.movie;
  // … o return fica igual
}
```

Cada `console.log` aparece **duas vezes** por cartão: é o `StrictMode`, que em desenvolvimento chama os componentes duas vezes.

> Passo 2: o `App` importa os dados (atenção ao caminho: **um** nível acima, `../db.json`) e passa um filme a cada cartão. Gravem e vejam na consola os três objetos `props`.

```jsx
import db from '../db.json';
import Header from './components/Header.jsx';
import MovieCard from './components/MovieCard.jsx';

function App() {
  return (
    <main className="app">
      <Header />
      <section className="grid">
        <MovieCard movie={db.movies[0]} />
        <MovieCard movie={db.movies[1]} />
        <MovieCard movie={db.movies[2]} />
      </section>
    </main>
  );
}

export default App;
```

> Passo 3: o mesmo objeto, com destructuring nos parâmetros (e sem o `console.log`). Daqui para a frente é sempre assim.

```jsx
// O filme chega de fora, por props: o MovieCard já não sabe de onde vêm os dados.
function MovieCard({ movie }) {
  const { title, director, year, rating } = movie;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
        ⭐ {rating?.toFixed(1) ?? 'Sem rating'}
      </span>
    </article>
  );
}

export default MovieCard;
```

- **React DevTools** › Components: clicar num `MovieCard` e ver a prop `movie`.
- `Cannot read properties of undefined (reading 'title')`: um `<MovieCard />` sem a prop. É o `NullPointerException` do JavaScript: a prop não chegou.

### 🔍 REFERÊNCIA · Spread na tag: cada campo vira uma prop

Para perceber bem o destructuring: em vez de passar o filme inteiro numa prop `movie`, podemos **espalhá-lo** na tag. O spread vai na tag, **sem nome de atributo**:

```jsx
// no App
<MovieCard {...db.movies[0]} />
// é o mesmo que:
<MovieCard id={1} title="The Godfather" director="Francis Ford Coppola" year={1972} rating={9.2} />
```

O objeto `props` que o React cria já não tem o `movie`: tem os campos soltos. O destructuring vai direto a eles:

```jsx
function MovieCard(props) {
  console.log(props); // { id: 1, title: 'The Godfather', director: '…', year: 1972, rating: 9.2 }
}

function MovieCard({ title, director, year, rating }) { … }
```

| No `App` | O `props` que o React cria | No `MovieCard` |
|---|---|---|
| `<MovieCard movie={movie} />` | `{ movie: { id, title, … } }` | `function MovieCard({ movie })` |
| `<MovieCard {...movie} />` | `{ id, title, director, year, rating }` | `function MovieCard({ title, director, year, rating })` |

- **Não se misturam:** `movie={...db.movies[0]}` dá `Expression expected`. Dentro de `{ }` só cabe uma expressão, e `...algo` sozinho não é uma expressão.
- Nas aulas continuamos com `movie={movie}`: é mais explícito e o `MovieCard` recebe o filme inteiro.

### 📖 TEORIA · Listas · slide 20

```jsx
{db.movies.map((movie) => (
  <MovieCard key={movie.id} movie={movie} />
))}
```

- **`map`: de dados para componentes.** Um array de filmes vira um array de `<MovieCard />`, e o React desenha arrays.
- **Cada item tem uma `key`**, única entre irmãos e estável: o `id` que vem da base de dados.
- **Porque não o índice?** Se a lista for ordenada ou filtrada, o índice muda e o React troca os itens (e o state deles).
- **A `key` não é uma prop**: é só para o React; o `MovieCard` não a recebe.

### ✍️ STOP · ESCREVER JUNTOS · Os 45 filmes · slide 21

```jsx
import db from '../db.json';
import Header from './components/Header.jsx';
import MovieCard from './components/MovieCard.jsx';

// O filtro fica fora do JSX, numa constante: o filter da sessão 2
const bestMovies = db.movies.filter((m) => m.rating >= 9);

function App() {
  return (
    <main className="app">
      <Header />
      <section className="grid">
        {/* trocar db.movies por bestMovies para ver só os melhores */}
        {db.movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </main>
  );
}

export default App;
```

- Sem a `key`, a consola (F12) mostra: `Each child in a list should have a unique "key" prop`. É um aviso, não um erro.

### 🧑‍💻 SOZINHOS · Exercício 3.1 · slide 22

O enunciado completo está em `sessao-03/exercicio-3.1-movielist.md`. Primeiro, o `index.css` novo (na pasta `react-trabalho/mymovies`):

```bash
cp ../sessao-03/ficheiros-mymovies/index.css src/
```

- Um `MovieList` que recebe `title` e `movies` e mostra o título com a contagem, "Os melhores (4)", e a grelha de `MovieCard` (`map` e `key`). Lista vazia: "Nenhum filme".
- No `App`, quatro listas com o mesmo componente: Os melhores (rating ≥ 9), Deste século (≥ 2000), Do futuro (> 2026) e Todos os filmes.
- **EXTRA, opcional:** ordenar pelo rating (está no enunciado).

### ✅ SOLUÇÃO · Exercício 3.1 · slide 23

> No fim da sessão, o projeto fica no `mymovies/` da raiz do repositório (e na tag `sessao-03`).

```jsx
// Exercício 3.1: uma lista de filmes com um título, usada várias vezes no App.
// Recebe por props o título e o array de filmes; não sabe de onde vêm os dados.
import MovieCard from './MovieCard.jsx';

function MovieList({ title, movies }) {
  return (
    <section>
      <h2 className="section-title">
        {title} <small>({movies.length})</small>
      </h2>
      {/* Lista vazia? Uma mensagem em vez da grelha (ternário no JSX) */}
      {movies.length === 0 ? (
        <p className="empty">Nenhum filme</p>
      ) : (
        <div className="grid">
          {/* map: de um array de filmes para um array de componentes.
              A key identifica cada item entre renders: usamos o id, nunca o índice. */}
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieList;
```

```jsx
// Sessão 3: os dados entram no App e descem para os filhos por props.
import db from '../db.json';
import Header from './components/Header.jsx';
import MovieList from './components/MovieList.jsx';
import Footer from './components/Footer.jsx';

// Os filtros são os métodos de array da sessão 2: devolvem arrays novos, o db fica igual.
const movies = db.movies;
const bestMovies = movies.filter((m) => m.rating >= 9);
const thisCentury = movies.filter((m) => m.year >= 2000);
const fromTheFuture = movies.filter((m) => m.year > 2026);

function App() {
  return (
    <main className="app">
      <Header />
      {/* Exercício 3.1: o mesmo componente, com props diferentes */}
      <MovieList title="Os melhores" movies={bestMovies} />
      <MovieList title="Deste século" movies={thisCentury} />
      <MovieList title="Do futuro" movies={fromTheFuture} />
      <MovieList title="Todos os filmes" movies={movies} />
      <Footer />
    </main>
  );
}

export default App;
```

---

## 🧑‍💻 PARA CASA · Exercício 3.2 · Números e realizadores · slide 24

O enunciado completo está em `sessao-03/exercicio-3.2-numeros-e-realizadores.md`. **Entrega até terça, 8 de dezembro, à noite.**

- **A:** um componente `MovieStats`, por cima das listas, que recebe `movies` por props e mostra quantos filmes são, a média do rating, o melhor e quantos não têm rating (`filter`, `reduce`, `toSorted`; o `null` fica de fora). Lista vazia: "Sem dados".
- **B:** no `App`, agrupar os filmes por realizador (`Object.groupBy` e `Object.entries`), ficar com quem tem 3 ou mais filmes, ordenar, e mostrar um `MovieList` por realizador, com o nome como `key`.
- **EXTRA:** o do 3.1, ordenar pelo rating.
- **Ler antes da sessão 4:** os links sobre state estão no fim do enunciado.
- **Entregar:** partilhar comigo o repositório no GitHub (`JoaoGoncalves`) ou enviar o projeto num `.zip`, **sem a `node_modules`**, para edu@joaogoncalves.net.

---

## 📋 RESUMO · A sintaxe de hoje · slide 25

```jsx
<h2>{movie.title}</h2>
<span className={ok ? 'high' : 'normal'}>
{rating >= 9 && <span>🏆</span>}

<MovieCard movie={movie} />
function MovieCard({ movie }) { … }

{movies.map((m) => (
  <MovieCard key={m.id} movie={m} />
))}
```

## Resumo da sessão · slide 26

- **JSX com dados:** expressões entre chavetas; ternário e `&&` em vez de `if`.
- **Props:** os argumentos do componente; descem do pai e são só de leitura.
- **Listas:** `map` de dados para componentes, com o `id` como `key`.
- **Composição:** um componente, várias props: o `MovieList` usado quatro vezes.

## Até 4.ª feira · slide 27

- **Sessão 4, 4.ª 9 dez:** começamos pelo state (hooks, `useState` e `onClick`); depois a pesquisa por título (input controlado e lifting state up), `useEffect` e `fetch` à API.
- **Para casa:** o exercício 3.2, até terça à noite, e o EXTRA do 3.1 (ordenar pelo rating). Antes da 4.ª, as leituras sobre state que estão no fim do enunciado do 3.2.
- **No fim de cada sessão:** `git pull` no repositório: o código da aula, as soluções 05 e 06, os snippets e os slides em PDF.

---

## O CSS novo (`sessao-03/ficheiros-mymovies/index.css`)

O mesmo da sessão 2, com estas regras no fim:

```css
/* Sessão 3: listas e o botão de favorito */

.section-title {
  margin: 2rem 0 0;
  font-size: 1.25rem;
}

.section-title small {
  font-weight: 400;
  color: var(--text-muted);
}

.empty {
  color: var(--text-muted);
  font-style: italic;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.favorite {
  margin-top: 0.75rem;
  border: none;
  background: none;
  font-size: 1.25rem;
  cursor: pointer;
}
```

---

## Links

- React, "Describing the UI" (JSX, props, listas): https://react.dev/learn/describing-the-ui
- React, "JavaScript in JSX with Curly Braces": https://react.dev/learn/javascript-in-jsx-with-curly-braces
- React, "Passing Props to a Component": https://react.dev/learn/passing-props-to-a-component
- React, "Conditional Rendering": https://react.dev/learn/conditional-rendering
- React, "Rendering Lists": https://react.dev/learn/rendering-lists
- MDN, `Object.groupBy` (para o 3.2): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy

**Para ler antes da sessão 4 (state):**

- React, "Thinking in React" (passos 3 a 5): https://react.dev/learn/thinking-in-react
- React, "Responding to Events": https://react.dev/learn/responding-to-events
- React, "State: A Component's Memory": https://react.dev/learn/state-a-components-memory
- React, "Render and Commit": https://react.dev/learn/render-and-commit
- React, "State as a Snapshot": https://react.dev/learn/state-as-a-snapshot
- MDN, métodos de array: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array
