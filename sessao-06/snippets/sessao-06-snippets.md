# Sessão 6 · Custom hooks e Context API

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 4.ª 16 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · 👀 SÓ VER é para ver no ecrã do formador, sem escrever · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

**Nos blocos de código:** `// 🆕 NOVO` marca o que se acrescenta, `// ✏️ MUDA` o que se altera (com o antes) e `// ❌ SAI` o que se apaga, sempre em relação à versão anterior do mesmo ficheiro. O que não tem marca fica como estava.

- Antes de começar: onde ficámos 3
- Parte 1 · Custom hooks: o que é um custom hook 5 → juntos 6 · cada chamada tem o seu state 7 → juntos 8 · três formas de ir buscar dados 9 · sozinhos 10 · solução 11 · intervalo 12 (20:10)
- Parte 2 · Context API: prop drilling 14 · o exemplo do avô 15 · a prop children 16 · Context em três passos 17 · o updater 18 → juntos 19
- O resto (quando usar Context, o exercício 6.2) fica para a sessão 7.

---

## Antes de começar

- `git pull` na pasta do repositório. O ponto de partida é o vosso mymovies da sessão 5 (ou o do repositório, na tag `sessao-05`).
- `npm start` (a API e o Vite ao mesmo tempo). Hoje não instalamos nada.

### 📋 RESUMO · Onde ficámos · slide 3

```text
  App
   ├─ useState   → movies, isLoading, error, query, favoriteIds
   ├─ useEffect  → fetch('/api/movies'), document.title, o storage dos favoritos
   └─ props      → MovieList → MovieCard  (favoriteIds e onToggleFavorite descem dois níveis)
```

- O `App` faz tudo: vai buscar os filmes, guarda os favoritos, muda o título. Hoje arrumamos isto de duas formas:
- **Custom hooks:** a lógica sai do componente para uma função nossa, `useAlgumaCoisa()`.
- **Context API:** os favoritos chegam a quem precisa, sem passar por quem não precisa.

---

## Parte 1 · Custom hooks

### 📖 TEORIA · O que é um custom hook · slide 5

```jsx
// Antes: a lógica e o JSX no mesmo componente
export default function WindowSize() {
  const [size, setSize] = useState(getSize);
  useEffect(() => { /* addEventListener + cleanup */ }, []);
  return <p>{size.width} / {size.height}</p>;
}

// Depois: a lógica num custom hook…
export default function useWindowSize() {
  const [size, setSize] = useState(getSize);
  useEffect(() => { /* addEventListener + cleanup */ }, []);
  return size; // devolve dados, não JSX
}

// …e o componente só desenha
export default function WindowSize() {
  const size = useWindowSize();
  return <p>{size.width} / {size.height}</p>;
}
```

- Um **custom hook** é uma função JavaScript nossa que chama outros hooks (`useState`, `useEffect`, …). Serve para tirar lógica de um componente e reutilizá-la.
- **O nome começa por `use`:** é assim que o React (e o oxlint) sabem que lá dentro há hooks, e que se aplicam as regras dos hooks.
- **As regras de sempre:** chamar só no topo de um componente ou de outro hook; nunca dentro de um `if`, de um ciclo ou de uma função normal.
- **Devolve o que quisermos:** um valor (`size`), um objeto (`{ movies, isLoading, error }`), um array como o `useState` (`[value, setValue]`) ou nada.
- **Onde fica:** numa pasta nova, `src/hooks/`, um ficheiro `.js` por hook (não tem JSX).

### ✍️ STOP · ESCREVER JUNTOS · O useWindowSize · slide 6

> `src/hooks/useWindowSize.js` (novo)

```js
// 🆕 NOVO: o ficheiro todo (a lógica vem do WindowSize.jsx, cortar e colar)
import { useEffect, useState } from 'react';

function getSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

// Custom hook: a lógica do WindowSize, sem o JSX. Devolve { width, height }.
export default function useWindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    function handleResize() {
      setSize(getSize());
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size; // 🆕 NOVO: em vez de JSX, devolve os dados
}
```

> `src/components/WindowSize.jsx`

```jsx
import useWindowSize from '../hooks/useWindowSize'; // ✏️ MUDA (antes: import { useEffect, useState } from "react";)

// ❌ SAI: a função getSize (foi para o hook)

export default function WindowSize() {
  const size = useWindowSize(); // ✏️ MUDA (antes: o useState e o useEffect todos) <- MUDAR

  return (
    <p>
      {size.width} / {size.height}
    </p>
  );
}
```

- O ecrã fica igual: é uma mudança de arrumação, não de comportamento (um **refactor**).
- O componente ficou com três linhas: pede os dados ao hook e desenha. Quem lê o `WindowSize` já não precisa de saber de listeners.

### 📖 TEORIA · Cada chamada tem o seu state · slide 7

```jsx
function Header() {
  const size = useWindowSize();   // um useState e um listener
  …
}

function Footer() {
  const { width } = useWindowSize(); // OUTRO useState e OUTRO listener
  …
}
```

- Um custom hook partilha **a lógica**, não **o state**. Cada componente que o chama tem a sua cópia: o seu `useState`, o seu `useEffect`, o seu listener.
- É como chamar uma função duas vezes: cada chamada tem as suas variáveis.
- Para **partilhar o mesmo state** entre componentes há duas formas: subir o state (lifting state up, na sessão 4) ou a **Context API** (depois do intervalo).

### ✍️ STOP · ESCREVER JUNTOS · O useMovies: o fetch sai do App · slide 8

> `src/hooks/useMovies.js` (novo)

```js
// 🆕 NOVO: o ficheiro todo (cortar do App os três useState e o useEffect do fetch, e colar aqui)
import { useEffect, useState } from 'react';

// Custom hook: os três states e o fetch, que estavam no App.
export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMovies() {
      // ❌ SAI: o atraso de 2 s (await new Promise(…setTimeout…)): era só para ver o "A carregar…"
      try {
        const res = await fetch('/api/movies'); // ✏️ MUDA: pelo proxy do Vite (antes: 'http://localhost:3000/movies') <- MUDAR
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, []);

  return { movies, isLoading, error }; // 🆕 NOVO: o que o App precisa, num objeto
}
```

> `src/App.jsx` (só as partes que mudam)

```jsx
import { Footer } from './components/Footer';
import Header from './components/Header';
// ❌ SAI: import MovieCard from './components/MovieCard'; (não era usado)
import MovieList from './components/MovieList';
import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import useMovies from './hooks/useMovies'; // 🆕 NOVO

function App() {
  // ✏️ MUDA: uma linha em vez dos três useState e do useEffect do fetch
  const { movies, isLoading, error } = useMovies(); // <- MUDAR

  const [query, setQuery] = useState('');
  // … os favoritos, os dois effects e o resto ficam como estavam

  return (
    <>
      <main className="app">
        {/* ❌ SAI: o botão de teste "dark" */}
        <Header favoriteCount={favoriteIds.length} />
        …
```

- O `App` deixa de saber **como** se vão buscar os filmes: só pede `useMovies()` e recebe `{ movies, isLoading, error }`.
- `const { movies, isLoading, error } = useMovies();` é destructuring de um objeto (sessão 1): os nomes têm de ser iguais aos do `return` do hook.
- `fetch('/api/movies')`: pelo proxy do Vite, como na Parte 3 da sessão 5. Para usar a vossa API Spring Boot, só muda o `target` no `vite.config.js`.
- Experimentem: F12 › Network: o pedido continua lá, igual. Mudou o sítio do código, não o comportamento.

### 👀 SÓ VER · Três formas de ir buscar dados · slide 9

```js
// 1 · O nosso: específico, só serve para filmes
const { movies, isLoading, error } = useMovies();

// 2 · Genérico: recebe o URL, serve para qualquer lista (é só mudar o url nas dependências)
const { data: movies = [], status, error } = useFetch('/api/movies');

// 3 · Uma biblioteca: TanStack Query (só para ver, não instalamos)
const { data: movies = [], isPending, error } = useQuery({
  queryKey: ['movies'],
  queryFn: () => fetch('/api/movies').then((res) => res.json()),
});
```

- O `useFetch(url)` é o mesmo que o `useMovies()`, mas com o URL como argumento e `[url]` nas dependências: quando o URL muda, volta a pedir.
- O **TanStack Query** (antes chamado React Query) é um custom hook muito mais completo para **server state** (dados que vivem na API): guarda a resposta em cache, não repete o pedido quando dois componentes pedem o mesmo, volta a pedir quando a janela ganha foco, tenta outra vez quando falha.
- A forma de o usar é a mesma que a nossa: uma linha no componente, `{ data, isPending, error }`. Quem percebe o `useMovies()` percebe o `useQuery()`.
- Não o instalamos: em projetos reais vão encontrá-lo muitas vezes. Referência: tanstack.com/query.

### 🧑‍💻 SOZINHOS · Exercício 6.1 · O useDocumentTitle · slide 10

O enunciado completo está em `sessao-06/exercicio-6.1-use-document-title.md`. Cerca de 18 minutos.

- Um custom hook novo, `src/hooks/useDocumentTitle.js`, que recebe um `title` e o põe em `document.title`, num `useEffect`.
- No `App`, o effect do título passa a uma linha: `useDocumentTitle(…)`, com o mesmo texto que estava no `document.title`.
- O hook não devolve nada: só faz o side effect.
- **EXTRA:** `src/hooks/useLocalStorage.js`, um hook que se usa como o `useState` (`const [value, setValue] = useLocalStorage('favoriteIds', [])`) e guarda o valor no `localStorage`. No `App`, substitui o `useState` dos favoritos e o effect do storage.

## ☕ Intervalo · slide 12

### ✅ SOLUÇÃO · Exercício 6.1 · slide 11

> Todos aplicam a solução, com o EXTRA: a Context da Parte 2 usa o `useLocalStorage`.

> `src/hooks/useDocumentTitle.js` (novo)

```js
// 🆕 NOVO: o ficheiro todo
import { useEffect } from 'react';

// Exercício 6.1: o título do separador, num custom hook.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]); // volta a correr quando o título muda
}
```

> `src/hooks/useLocalStorage.js` (novo · EXTRA)

```js
// 🆕 NOVO: o ficheiro todo
import { useEffect, useState } from 'react';

// Exercício 6.1, EXTRA: um useState que se lembra do valor no localStorage.
// Usa-se como o useState: const [value, setValue] = useLocalStorage('chave', valorInicial);
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(
    () => JSON.parse(localStorage.getItem(key)) ?? initialValue
  );

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue]; // como o useState: o valor e a função para o mudar
}
```

> `src/App.jsx` (só as partes que mudam)

```jsx
import { useState } from 'react'; // ✏️ MUDA (antes: import { useEffect, useState } from 'react';) <- MUDAR
import useDocumentTitle from './hooks/useDocumentTitle'; // 🆕 NOVO
import useLocalStorage from './hooks/useLocalStorage'; // 🆕 NOVO (EXTRA)

  // ✏️ MUDA (EXTRA): antes era useState(() => JSON.parse(sessionStorage.getItem('favoriteIds')) ?? [])
  const [favoriteIds, setFavoriteIds] = useLocalStorage('favoriteIds', []); // <- MUDAR

  // ✏️ MUDA: uma linha em vez do useEffect do título
  useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`); // <- MUDAR

  // ❌ SAI (EXTRA): o useEffect do sessionStorage.setItem (está dentro do useLocalStorage)
```

- `useDocumentTitle` é o hook mais pequeno possível: um `useEffect` com nome. O `App` diz **o quê** (o título), o hook sabe **como**.
- `useLocalStorage` devolve `[value, setValue]`, como o `useState`: quem o usa não precisa de saber que há um `localStorage` por trás.
- Passámos do `sessionStorage` (morre quando se fecha o separador) para o `localStorage` (fica até ser apagado). Os favoritos antigos não passam: começamos do zero.
- Dois `useLocalStorage` com chaves diferentes são dois states diferentes (slide 7).

---

## Parte 2 · Context API

### 📖 TEORIA · Prop drilling · slide 14

```text
  App            favoriteIds, toggleFavorite      ← o state vive aqui
   ├─ Header     favoriteCount                     ← usa
   └─ MovieList  favoriteIds, onToggleFavorite     ← NÃO usa: só passa para baixo
       └─ MovieCard  isFavorite, onToggleFavorite  ← usa
```

- **Prop drilling:** uma prop atravessa componentes que não a usam, só para chegar a um neto. O `MovieList` recebe `favoriteIds` e `onToggleFavorite` só para os passar ao `MovieCard`.
- Com dois níveis ainda se aguenta. Com cinco, cada componente do meio tem props que não são dele, e mudar uma obriga a mexer em todos.
- A **Context API** do React deixa um componente de cima **disponibilizar** um valor, e qualquer componente lá de baixo **lê-lo** diretamente.

### 👀 SÓ VER · O exemplo do avô · slide 15

```jsx
// Com props: o nome desce do avô (PropDrilling) ao neto (Greetings), passando pelo Hello
function PropDrilling() {
  const [nome, setNome] = useState('João');
  return <Hello name={nome} changeName={() => setNome('Maria')} />;
}
function Hello(props) {          // não usa: só passa
  return <Greetings name={props.name} changeName={props.changeName} />;
}
function Greetings(props) {
  return <button onClick={props.changeName}>Olá, {props.name}</button>;
}

// Com Context: o avô disponibiliza, o neto lê; o Hello não sabe de nada
const AppContext = createContext();

function ContextApi() {
  const [nome, setNome] = useState('João');
  return (
    <AppContext value={{ nome, setNome }}>
      <Hello />
    </AppContext>
  );
}
function Hello() {
  return <Greetings />;
}
function Greetings() {
  const { nome, setNome } = use(AppContext);
  return <button onClick={() => setNome('Maria')}>Olá, {nome}</button>;
}
```

- O mesmo ecrã, duas formas. Com Context, o `Hello` deixa de ter props que não são dele.
- `<AppContext value={…}>` e `use(AppContext)` são a forma do React 19. Em código mais antigo (e em muitos tutoriais) vão ver `<AppContext.Provider value={…}>` e `useContext(AppContext)`: fazem o mesmo, e ainda funcionam.

### 📖 TEORIA · A prop children · slide 16

```jsx
// Quem usa: o que está entre as tags é o children
<Box>
  <h2>Os Melhores</h2>
  <p>4 filmes</p>
</Box>

// O componente: decide onde o mostra
function Box({ children }) {
  return (
    <section className="box">
      {children}
    </section>
  );
}

// Hoje, no main.jsx: o children do FavoritesProvider é o <App />
<FavoritesProvider>
  <App />
</FavoritesProvider>
```

- Até agora as props eram atributos: `<MovieList title="Os Melhores" movies={…} />`. O `children` é uma prop especial que não se escreve como atributo.
- O `children` é tudo o que se escreve entre a tag de abertura e a de fecho de um componente. O React põe isso em `props.children`.
- O componente decide onde o mostra: põe `{children}` no sítio certo do seu JSX, sem saber o que lá vem. É uma moldura: o `Box` desenha a moldura, quem o usa escolhe o quadro.
- Para quem vem do Java: lembra um parâmetro com o "corpo" de algo, como o conteúdo de um layout ou de um template.
- O `FavoritesProvider` é uma moldura invisível: não desenha nada, só embrulha o `<App />` e dá os favoritos a tudo o que está lá dentro.
- ⚠️ Erro comum: esquecer o `{children}` no provider. O ecrã fica em branco, porque o provider embrulha o App mas nunca o mostra.

### 📖 TEORIA · Context em três passos · slide 17

```jsx
// 1 · Criar: src/contexts/favorites-context.js
export const FavoritesContext = createContext(null);

// 2 · Disponibilizar: src/contexts/FavoritesProvider.jsx
export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage('favoriteIds', []);
  function toggleFavorite(id) { … }
  return (
    <FavoritesContext value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}

// 3 · Ler: também em src/contexts/favorites-context.js
export function useFavorites() {
  const ctx = use(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites() só funciona dentro de <FavoritesProvider>');
  }
  return ctx;
}
```

- **Dois ficheiros, três passos:** o `favorites-context.js` tem o passo 1 (criar) e o 3 (ler); o `FavoritesProvider.jsx` tem o passo 2 (disponibilizar).
- **1 · `createContext`:** cria a "caixa". O `null` é de propósito: quem a lê fora de um provider recebe `null`, e o hook do passo 3 avisa com um erro claro.
- **2 · O provider:** um componente nosso que guarda o state e o põe na caixa com `value`. Tudo o que estiver lá dentro (`children`) consegue ler.
- **`children`:** é o `<App />` (slide 16).
- **3 · `use(FavoritesContext)`:** lê o valor da caixa mais próxima, acima na árvore. É o `use` do React 19, que substitui o `useContext` (que ainda funciona). Ao contrário dos outros hooks, o `use` até pode ser chamado dentro de um `if`. Embrulhamo-lo num custom hook, `useFavorites()`, para os componentes não precisarem de saber que há um context. Se não houver provider por cima, o hook faz `throw` com uma mensagem que diz exatamente o que falta.
- Dois ficheiros: o context e o hook num `.js`; o provider (um componente) num `.jsx`. O oxlint (regra `only-export-components`) não quer um ficheiro que exporte um componente **e** um context ou um hook, porque parte o Fast Refresh do Vite.
- Quando o `value` muda, **todos** os componentes que leem o context fazem re-render.

### 📖 TEORIA · O updater: setFavoriteIds(prev => …) · slide 18

```jsx
// Antes (no App): lê favoriteIds, o valor deste render
setFavoriteIds(
  favoriteIds.includes(id) ? favoriteIds.filter((favId) => favId !== id) : [...favoriteIds, id]
);

// Agora (no provider): o React passa-nos o valor mais recente, prev
setFavoriteIds((prev) =>
  prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
);
```

```text
  Dois cliques seguidos, no mesmo evento: toggleFavorite('1'); toggleFavorite('2');

  com o valor   favoriteIds = []   →  set([...[], '1'])   →  set([...[], '2'])   →  ['2']      ✗ perdeu o '1'
  com prev      []  →  prev => [...prev, '1']  →  ['1']  →  prev => [...prev, '2']  →  ['1','2']  ✓
```

- O `favoriteIds` dentro da função é uma fotografia do render em que a função foi criada. Se houver dois `set` antes do próximo render, o segundo ainda vê a fotografia antiga.
- Com uma **função** no `set` (o **updater**), o React guarda os pedidos numa fila e passa a cada um o resultado do anterior: `prev` é sempre o valor mais recente.
- **Porquê agora:** a `toggleFavorite` passa a ser partilhada por toda a aplicação, através do context. Qualquer componente a pode chamar, quando quiser, mais do que uma vez. Com o updater, a função não depende do render em que foi criada.
- **A regra:** quando o valor novo depende do anterior (somar, juntar, tirar, alternar), usar `set(prev => …)`. Quando é um valor novo que não depende do anterior (`setQuery(texto)`), basta o valor.

### ✍️ STOP · ESCREVER JUNTOS · Os favoritos em Context · slide 19

> `src/contexts/favorites-context.js` (novo)

```js
// 🆕 NOVO: o ficheiro todo
import { createContext, use } from 'react';

// 1 · Criar o context. null = "não há provider por cima": o hook avisa com um erro claro
export const FavoritesContext = createContext(null);

// 3 · Ler o context: um custom hook, para não repetir o use(FavoritesContext) em cada componente
export function useFavorites() {
  const ctx = use(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites() só funciona dentro de <FavoritesProvider>');
  }
  return ctx;
}
```

> `src/contexts/FavoritesProvider.jsx` (novo)

```jsx
// 🆕 NOVO: o ficheiro todo (o state dos favoritos e a toggleFavorite saem do App para aqui)
import { FavoritesContext } from './favorites-context';
import useLocalStorage from '../hooks/useLocalStorage';

// 2 · O provider: guarda o state e dá-o a todos os componentes que estão lá dentro (children)
export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage('favoriteIds', []);

  function toggleFavorite(id) {
    // O updater (prev =>): o React passa-nos sempre o valor mais recente
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  }

  return (
    <FavoritesContext value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}
```

> `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FavoritesProvider from './contexts/FavoritesProvider.jsx' // 🆕 NOVO

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 🆕 NOVO: o provider à volta do App: tudo lá dentro lê os favoritos */}
    <FavoritesProvider>
      <App />
    </FavoritesProvider>
  </StrictMode>,
)
```

> `src/App.jsx` (o ficheiro todo, como fica)

```jsx
import { useState } from 'react';
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieList from './components/MovieList';
import SearchBar from './components/SearchBar';
import useMovies from './hooks/useMovies';
import useDocumentTitle from './hooks/useDocumentTitle';
import { useFavorites } from './contexts/favorites-context'; // 🆕 NOVO
// ❌ SAI: import useLocalStorage (foi para o provider)

function App() {
  const { movies, isLoading, error } = useMovies();
  const [query, setQuery] = useState('');
  const { favoriteIds } = useFavorites(); // ✏️ MUDA (antes: useLocalStorage('favoriteIds', [])) <- MUDAR

  useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`);

  // ❌ SAI: a função toggleFavorite (foi para o provider, com o updater)

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter((m) => m.title.toLowerCase().includes(text));

  const bestMovies = visibleMovies.filter((m) => m.rating >= 9);
  const thisCentury = visibleMovies.filter((m) => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter((m) => m.year >= 2026);

  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return <p className="status error">Não foi possível carregar os filmes ({error}).</p>;
    }
    return (
      <>
        {/* ✏️ MUDA: sem favoriteIds nem onToggleFavorite (antes: as duas props em cada lista) */}
        <MovieList title="Os Melhores" movies={bestMovies} />
        <MovieList title="Deste Século" movies={thisCentury} />
        <MovieList title="Do Futuro" movies={fromTheFuture} />
        <MovieList title="Todos Os Filmes" movies={visibleMovies} />
      </>
    );
  }

  return (
    <>
      <main className="app">
        <Header /> {/* ✏️ MUDA (antes: <Header favoriteCount={favoriteIds.length} />) */}
        <SearchBar query={query} onQueryChange={setQuery} />
        {renderContent()}
      </main>
      <Footer />
    </>
  );
}

export default App;
```

> `src/components/MovieList.jsx`

```jsx
import MovieCard from './MovieCard';

// ✏️ MUDA: só title e movies (antes: { title, movies, favoriteIds, onToggleFavorite })
export default function MovieList({ title, movies }) {
  function renderMovies(movies) {
    // ✏️ MUDA: só key e movie (antes: também isFavorite e onToggleFavorite)
    return movies.map((m) => <MovieCard key={m.id} movie={m} />); // <- MUDAR
  }

  return (
    <section>
      <h2 className="section-title">
        {title} <small>({movies.length})</small>
      </h2>
      {movies.length === 0 ? (
        <p className="empty">Nenhum Filme</p>
      ) : (
        <section className="grid">{renderMovies(movies)}</section>
      )}
    </section>
  );
}
```

> `src/components/MovieCard.jsx`

```jsx
import { useFavorites } from '../contexts/favorites-context'; // 🆕 NOVO

// ✏️ MUDA: só movie (antes: { movie, isFavorite, onToggleFavorite })
export default function MovieCard({ movie }) {
  const { id, title, director, rating, year } = movie;
  const { favoriteIds, toggleFavorite } = useFavorites(); // 🆕 NOVO
  const isFavorite = favoriteIds.includes(id); // 🆕 NOVO: o próprio cartão calcula

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
        ⭐️ {rating?.toFixed(1) ?? 'Sem Rating'}
      </span>
      {/* ✏️ MUDA: toggleFavorite (antes: onToggleFavorite) */}
      <button className="favorite" onClick={() => toggleFavorite(id)}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
    </article>
  );
}
```

> `src/components/Header.jsx`

```jsx
import WindowSize from './WindowSize';
import { useFavorites } from '../contexts/favorites-context'; // 🆕 NOVO

// ✏️ MUDA: sem props (antes: { favoriteCount })
export default function Header() {
  const { favoriteIds } = useFavorites(); // 🆕 NOVO

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteIds.length} favoritos </p> {/* ✏️ MUDA (antes: {favoriteCount}) */}
    </header>
  );
}
```

- O ecrã fica igual. O que mudou: o `MovieList` deixou de ter props que não eram dele; o `MovieCard` e o `Header` vão buscar os favoritos onde estão.
- Experimentem: F12 › Components (React DevTools): o `FavoritesProvider` aparece à volta do `App`, com o `value`.
- Os favoritos continuam no `localStorage` (F12 › Application): o provider usa o nosso `useLocalStorage`.
- Experimentem o erro: no `main.jsx`, comentem o `<FavoritesProvider>` (as duas linhas). O ecrã fica em branco e a consola diz "useFavorites() só funciona dentro de <FavoritesProvider>". Voltem a pô-lo.
- Erro comum: `import useFavorites from …` sem chavetas. O `useFavorites` é um export com nome: `import { useFavorites } from …`.

## Até 6.ª feira

Ficámos no slide 19: os favoritos já estão em Context. Na sessão 7 (6.ª 18 dez) começamos com uma revisão do Context, vemos quando usar Context e o exercício 6.2 (o tema escuro), e depois seguimos para o routing com React Router.

## Links

- React, "Reusing Logic with Custom Hooks": https://react.dev/learn/reusing-logic-with-custom-hooks
- React, "Passing Data Deeply with Context": https://react.dev/learn/passing-data-deeply-with-context
- React, "Scaling Up with Reducer and Context": https://react.dev/learn/scaling-up-with-reducer-and-context
- React, `createContext` (inclui o `<Context value>` do React 19): https://react.dev/reference/react/createContext
- React, `use` (ler um context): https://react.dev/reference/react/use
- React, `useContext` (a forma anterior): https://react.dev/reference/react/useContext
- React, "Queueing a Series of State Updates" (o updater): https://react.dev/learn/queueing-a-series-of-state-updates
- React, "Passing JSX as children": https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children
- TanStack Query: https://tanstack.com/query
- Dontpad da turma: https://dontpad.com/rumos-academia-java
