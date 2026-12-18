
# Sessão 7 · Context, outra vez, e routing

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 6.ª 18 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

**Nos blocos de código:** `// 🆕 NOVO` marca o que se acrescenta, `// ✏️ MUDA` o que se altera (com o antes) e `// ❌ SAI` o que se apaga, sempre em relação à versão anterior do mesmo ficheiro. O que não tem marca fica como estava.

- Antes de começar: onde ficámos 3 · o ponto de partida
- Parte 1 · Context, mais simples: o exemplo do avô 5 · favoritos por props 6 · analogia com o Spring 7 · Context em 4 passos 8 → juntos 9 · a versão de 4.ª 10 · sozinhos 11 · solução 12 · intervalo 13 (20:10)
- Parte 2 · Routing: routing numa SPA 15 · as peças 16 · o layout 17 → juntos 18 → juntos: a página Sobre · useParams 19 → juntos 20 · o `<title>` 21 · lazy loading 22 · exercício 7.1 23
- Fecho: cábula 24 · resumo 25 · até 2.ª 26

---

## Antes de começar

- `git pull` na pasta do repositório. Hoje todos partem do mymovies do repositório (`mymovies/`, na raiz): os favoritos por props, como na sessão 4, com os custom hooks da sessão 6.
- `npm start` (a API e o Vite ao mesmo tempo). Hoje instalamos um pacote, `react-router`, mas só depois do intervalo.

### O ponto de partida: os favoritos por props

Se não fizerem `git pull`, estes são os cinco ficheiros que mudam em relação ao vosso mymovies de 4.ª. Apaguem também a pasta `src/contexts`.

```jsx
// src/main.jsx · sem providers
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

```jsx
// src/App.jsx · o state dos favoritos vive aqui e desce por props
import { Footer } from "./components/Footer";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import useMovies from "./hooks/useMovies";
import useDocumentTitle from "./hooks/useDocumentTitle";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const { movies, isLoading, error } = useMovies();
  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteIds", []);

  useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`);

  // Sessão 4: lifting state up. O state vive aqui e desce por props.
  function toggleFavorite(id) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  }

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(text),
  );

  const bestMovies = visibleMovies.filter((m) => m.rating >= 9);
  const thisCentury = visibleMovies.filter((m) => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter((m) => m.year >= 2026);

  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return (
        <p className="status error">
          Não foi possível carregar os filmes ({error}).
        </p>
      );
    }
    return (
      <>
        <MovieList title="Os Melhores" movies={bestMovies}
          favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title="Deste Século" movies={thisCentury}
          favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title="Do Futuro" movies={fromTheFuture}
          favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title="Todos Os Filmes" movies={visibleMovies}
          favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
      </>
    );
  }

  return (
    <>
      <main className="app">
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        {renderContent()}
      </main>
      <Footer />
    </>
  );
}

export default App;
```

```jsx
// src/components/MovieList.jsx · só passa os favoritos ao MovieCard
import MovieCard from "./MovieCard";

// O MovieList não usa os favoritos: só os passa a cada MovieCard (prop drilling)
export default function MovieList({ title, movies, favoriteIds, onToggleFavorite }) {
  function renderMovies(movies) {
    return movies.map((m) => (
      <MovieCard
        key={m.id}
        movie={m}
        isFavorite={favoriteIds.includes(m.id)}
        onToggleFavorite={() => onToggleFavorite(m.id)}
      />
    ));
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

```jsx
// src/components/MovieCard.jsx · recebe isFavorite e onToggleFavorite
export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  const { title, director, rating, year } = movie;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={onToggleFavorite}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </article>
  );
}
```

```jsx
// src/components/Header.jsx · recebe favoriteCount
import WindowSize from "./WindowSize";

export default function Header({ favoriteCount }) {
  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteCount} favoritos </p>
    </header>
  );
}
```

---

## Parte 1 · Context, mais simples

### 👀 SÓ VER · O exemplo do avô · slide 5


- O avô guarda o nome; o neto (`Greetings`) mostra-o e muda-o; o pai (`Hello`) está no meio.
- **À esquerda, com props:** o `Hello` recebe `name` e `changeName` só para os passar ao `Greetings`. Não os usa. Isto é **prop drilling**.
- **À direita, com Context:** o `Hello` não recebe nada; o `Greetings` lê diretamente. Clicar "Mudar o nome" nas duas: o resultado é o mesmo.

```jsx
// src/components/PropDrilling.jsx · com props
function Hello(props) {
  // recebe name e changeName, não os usa: só passa
  return <Greetings name={props.name} changeName={props.changeName} />;
}

function Greetings(props) {
  return (
    <>
      <h3>Olá, {props.name}</h3>
      <button onClick={props.changeName}>Mudar o nome</button>
    </>
  );
}
```

```jsx
// src/components/ContextApi.jsx · com Context
import { createContext, use, useState } from "react";

const AppContext = createContext(); // 1 · criar o context

export default function ContextApi() {
  const [name, setName] = useState("João");

  return (
    // 2 · disponibilizar o value a tudo o que está lá dentro
    <AppContext value={{ name, setName }}>
      <Hello />
    </AppContext>
  );
}

function Hello() {
  return <Greetings />; // sem props
}

function Greetings() {
  const { name, setName } = use(AppContext); // 3 · ler o context

  return (
    <>
      <h3>Olá, {name}</h3>
      <button onClick={() => setName("Maria")}>Mudar o nome</button>
    </>
  );
}
```

- Agora fazemos exatamente o mesmo no mymovies, com os favoritos.

### 📖 TEORIA · O ponto de partida · slide 6

```text
  App                    ← favoriteIds e toggleFavorite (o state vive aqui)
   ├─ Header             ← favoriteCount
   └─ MovieList × 4      ← favoriteIds, onToggleFavorite  (não usa: só passa)
       └─ MovieCard      ← isFavorite, onToggleFavorite
```

- Funciona, mas o `MovieList` recebe duas props que não são dele, só para as passar ao `MovieCard`. E o `App` repete o mesmo par quatro vezes. Isto é **prop drilling**.

### 📖 TEORIA · Uma analogia: injeção de dependências · slide 7

| | Spring | React |
|---|---|---|
| Registar uma vez | `@Service` no container | `<FavoritesProvider>` à volta do `<App />` |
| Pedir onde se precisa | `@Autowired` | `use(FavoritesContext)` |
| Os do meio | nenhum construtor recebe o serviço | nenhum componente recebe props |

- A diferença: no React, quando o valor muda, quem o pediu volta a desenhar-se (re-render).

### 📖 TEORIA · Context em 4 passos · slide 8

```jsx
// 1 · Criar · src/contexts/favorites-context.js
export const FavoritesContext = createContext();

// 2 · Guardar o state · src/contexts/FavoritesProvider.jsx
export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteIds", []);
  function toggleFavorite(id) { /* … */ }
  return (
    <FavoritesContext value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}

// 3 · Embrulhar · src/main.jsx
<FavoritesProvider>
  <App />
</FavoritesProvider>

// 4 · Ler · em qualquer componente lá dentro
const { favoriteIds, toggleFavorite } = use(FavoritesContext);
```

- **`children`** é o que se escreve entre as tags de um componente: aqui, o `<App />`.
- **Dois ficheiros:** o context num `.js`, o provider (um componente) num `.jsx`. O Vite e o oxlint querem que um `.jsx` exporte só componentes.

### ✍️ STOP · ESCREVER JUNTOS · Dos favoritos por props para Context · slide 9

> **🔁 Atalho: copiar da sessão 6.** Quase tudo já foi escrito na 4.ª. Podem abrir o código da tag `sessao-06` (no GitHub, escolher a tag `sessao-06` › `mymovies/src`) ou os snippets da sessão 6, copiar, e mudar só isto:
>
> | Ficheiro | Em relação à 4.ª |
> |---|---|
> | `contexts/favorites-context.js` | ✏️ fica só o `createContext()`; ❌ sai o `useFavorites()` com o `throw` (volta no slide 10) |
> | `contexts/FavoritesProvider.jsx` | 🔁 igual (só sai o `import { use }`, que não era usado) |
> | `main.jsx` | 🔁 igual |
> | `components/MovieCard.jsx` | ✏️ `useFavorites()` passa a `use(FavoritesContext)` (e os dois imports) |
> | `components/Header.jsx` | 🆕 na 4.ª ficou por fazer: ainda recebia `favoriteCount` |
> | `components/MovieList.jsx` | 🔁 igual (já estava sem as props dos favoritos) |
> | `App.jsx` | ✏️ na 4.ª ficou a meio: ainda tinha o seu `useLocalStorage("favoriteIds")`; passa a `use(FavoritesContext)` |
>
> Em cada bloco abaixo, a primeira linha diz o mesmo: `🔁 4.ª: …`.

**1 · Criar o context** (ficheiro novo)

```js
// src/contexts/favorites-context.js // 🆕 NOVO: o ficheiro todo
// 🔁 4.ª: o mesmo createContext, sem o useFavorites() e o throw
import { createContext } from "react";

// 1 · Criar o context: uma "caixa" partilhada, por agora vazia
export const FavoritesContext = createContext();
```

**2 · O provider** (ficheiro novo): o `useLocalStorage` e a `toggleFavorite` vêm do `App`, tal e qual.

```jsx
// src/contexts/FavoritesProvider.jsx // 🆕 NOVO: o ficheiro todo
// 🔁 4.ª: igual (sem o import { use }, que não era usado)
import { FavoritesContext } from "./favorites-context";
import useLocalStorage from "../hooks/useLocalStorage";

// 2 · O provider: o state que estava no App vem para aqui, e fica disponível
//     para todos os componentes que estão lá dentro (children)
export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteIds", []);

  function toggleFavorite(id) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  }

  return (
    <FavoritesContext value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}
```

**3 · Embrulhar o `App`.** Gravem: tudo funciona igual, porque ainda ninguém lê o context.

```jsx
// src/main.jsx
// 🔁 4.ª: igual
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FavoritesProvider from './contexts/FavoritesProvider.jsx' // 🆕 NOVO

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoritesProvider> {/* 🆕 NOVO */}
      <App />
    </FavoritesProvider> {/* 🆕 NOVO */}
  </StrictMode>,
)
```

**4 · Ler no `MovieCard` e no `Header`**

```jsx
// src/components/MovieCard.jsx
// 🔁 4.ª: igual, mas use(FavoritesContext) em vez de useFavorites()
import { use } from "react"; // 🆕 NOVO
import { FavoritesContext } from "../contexts/favorites-context"; // 🆕 NOVO

export default function MovieCard({ movie }) { // ✏️ MUDA (antes: { movie, isFavorite, onToggleFavorite })
  const { id, title, director, rating, year } = movie; // ✏️ MUDA (antes: sem o id)
  const { favoriteIds, toggleFavorite } = use(FavoritesContext); // 🆕 NOVO

  const isFavorite = favoriteIds.includes(id); // 🆕 NOVO: antes vinha pronto do MovieList

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={() => toggleFavorite(id)}> {/* ✏️ MUDA (antes: onClick={onToggleFavorite}) */}
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </article>
  );
}
```

```jsx
// src/components/Header.jsx
// 🔁 4.ª: ficou por fazer (ainda recebia favoriteCount)
import { use } from "react"; // 🆕 NOVO
import WindowSize from "./WindowSize";
import { FavoritesContext } from "../contexts/favorites-context"; // 🆕 NOVO

export default function Header() { // ✏️ MUDA (antes: { favoriteCount })
  const { favoriteIds } = use(FavoritesContext); // 🆕 NOVO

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

> Neste momento há dois states com os favoritos: o do provider (que o `MovieCard` já usa) e o do `App` (que ainda faz o título). O título não acompanha os cliques. É o passo 5 que resolve.

**5 · Tirar as props do `MovieList` e do `App`;** o `App` lê o context só para o título.

```jsx
// src/components/MovieList.jsx
// 🔁 4.ª: igual
import MovieCard from "./MovieCard";

// ❌ SAI: o comentário do prop drilling
export default function MovieList({ title, movies }) { // ✏️ MUDA (antes: { title, movies, favoriteIds, onToggleFavorite })
  function renderMovies(movies) {
    return movies.map((m) => <MovieCard key={m.id} movie={m} />); // ✏️ MUDA (antes: isFavorite e onToggleFavorite)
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

```jsx
// src/App.jsx (só o que muda)
// 🔁 4.ª: a lista e o <Header /> já estavam sem props; falta trocar o useLocalStorage pelo context
import { use, useState } from "react"; // ✏️ MUDA (antes: { useState })
import { FavoritesContext } from "./contexts/favorites-context"; // ✏️ MUDA (antes: import useLocalStorage)

function App() {
  const { movies, isLoading, error } = useMovies();
  const [query, setQuery] = useState("");
  const { favoriteIds } = use(FavoritesContext); // ✏️ MUDA (antes: useLocalStorage("favoriteIds", []))

  useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`);

  // ❌ SAI: a função toggleFavorite (foi para o FavoritesProvider)

  // … (os filtros e o renderContent ficam iguais)
        <MovieList title="Os Melhores" movies={bestMovies} />           {/* ✏️ MUDA: sem favoriteIds e onToggleFavorite */}
        <MovieList title="Deste Século" movies={thisCentury} />         {/* ✏️ MUDA */}
        <MovieList title="Do Futuro" movies={fromTheFuture} />          {/* ✏️ MUDA */}
        <MovieList title="Todos Os Filmes" movies={visibleMovies} />    {/* ✏️ MUDA */}
  // …
        <Header /> {/* ✏️ MUDA (antes: favoriteCount={favoriteIds.length}) */}
```

- Testar: o coração, o contador do `Header` e o título do separador mudam juntos. F5: os favoritos ficam (localStorage).
- F12 › Components (React DevTools): o `FavoritesProvider` à volta do `App`, e o `value`.

### 📖 TEORIA · E a versão de 4.ª? · slide 10

A de 4.ª é a mesma, com uma função a mais no `favorites-context.js` (está no repositório, na tag `sessao-06`):

```js
export const FavoritesContext = createContext(null);

// + um custom hook: os componentes chamam useFavorites() em vez de use(FavoritesContext)
export function useFavorites() {
  const ctx = use(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites() só funciona dentro de <FavoritesProvider>"); // + um aviso claro
  }
  return ctx;
}
```

- O provider e o `main.jsx` são iguais nas duas versões. As duas estão certas; no mymovies fica a de hoje.

### 🧑‍💻 SOZINHOS · Exercício 6.2 · O tema escuro com Context · slide 11

Enunciado: `sessao-07/exercicio-6.2-tema-escuro.md`. Os mesmos 4 passos, para o tema: `theme-context.js`, `ThemeProvider.jsx`, o `main.jsx` e o botão no `Header`.


## ☕ Intervalo · slide 13

---

## Parte 2 · Routing

### 📖 TEORIA · Routing numa SPA · slide 15

```text
  localhost:5173/            →  HomePage
  localhost:5173/movies/3    →  MovieDetailsPage
  localhost:5173/favorites   →  FavoritesPage   (exercício 7.1)
  localhost:5173/xpto        →  NotFoundPage
```

- **SPA** (Single Page Application): uma só página HTML, o `index.html`. Quem decide o que se vê é o React, no browser.
- **Routing:** escolher o componente a partir do URL, sem recarregar a página. O state (os favoritos, o tema) não se perde.
- **O URL conta:** F5, o botão Voltar do browser e um link para `/movies/3` funcionam.

### 📖 TEORIA · As peças do React Router · slide 16

- **`BrowserRouter`:** liga o React ao URL do browser. Fica à volta de tudo, uma vez.
- **`Routes` e `Route`:** a tabela, `path` → `element`.
- **`index`:** o caminho do pai, exato (`/`). **`:id`:** um parâmetro. **`*`:** tudo o resto (a 404).
- **Rotas dentro de rotas:** o `App` é o layout; as páginas entram no `<Outlet />` dele.
- O pacote chama-se `react-router` (até à versão 6 era `react-router-dom`; vão encontrar os dois nomes).

### 📖 TEORIA · O layout e o `<Outlet />` · slide 17

```jsx
// O App passa a ser a moldura: o que é igual em todas as páginas
<Header />
<Outlet />   {/* aqui entra a página do URL */}
<Footer />
```

### ✍️ STOP · ESCREVER JUNTOS · As rotas e o layout · slide 18

**1 · Instalar** (com o `npm start` parado: Ctrl+C)

```bash
npm i react-router
npm start
```

**2 · A página inicial** (ficheiro novo): é o que estava no `App`, cortado e colado. Os imports levam `../`.

```jsx
// src/pages/HomePage.jsx // 🆕 NOVO: o ficheiro todo (o conteúdo vem do App.jsx)
import { use, useState } from "react";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";
import useMovies from "../hooks/useMovies";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { FavoritesContext } from "../contexts/favorites-context";

// A página inicial: o que estava no App
export default function HomePage() {
  const { movies, isLoading, error } = useMovies();
  const [query, setQuery] = useState("");
  const { favoriteIds } = use(FavoritesContext);

  useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`);

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(text),
  );

  const bestMovies = visibleMovies.filter((m) => m.rating >= 9);
  const thisCentury = visibleMovies.filter((m) => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter((m) => m.year >= 2026);

  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return (
        <p className="status error">
          Não foi possível carregar os filmes ({error}).
        </p>
      );
    }
    return (
      <>
        <MovieList title="Os Melhores" movies={bestMovies} />
        <MovieList title="Deste Século" movies={thisCentury} />
        <MovieList title="Do Futuro" movies={fromTheFuture} />
        <MovieList title="Todos Os Filmes" movies={visibleMovies} />
      </>
    );
  }

  return (
    <>
      <SearchBar query={query} onQueryChange={setQuery} />
      {renderContent()}
    </>
  );
}
```

**3 · Limpar o `App`** e pôr lá a `HomePage`. Gravem: tudo funciona igual, mas o `App` já só tem a moldura.

```jsx
// src/App.jsx · ✏️ MUDA: o ficheiro quase todo (a lista foi para a HomePage)
import { Footer } from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage"; // 🆕 NOVO
// ❌ SAI: os outros imports (MovieList, SearchBar, useMovies, useDocumentTitle, use, useState, FavoritesContext)

function App() {
  // ❌ SAI: tudo até ao return (foi para a HomePage)
  return (
    <>
      <main className="app">
        <Header />
        <HomePage /> {/* ✏️ MUDA (antes: <SearchBar … /> e {renderContent()}) */}
      </main>
      <Footer />
    </>
  );
}

export default App;
```

**4 · As rotas,** no `main.jsx` (ainda sem a 404)

```jsx
// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router' // 🆕 NOVO
import './index.css'
import App from './App.jsx'
import FavoritesProvider from './contexts/FavoritesProvider.jsx'
import ThemeProvider from './contexts/ThemeProvider.jsx'
import HomePage from './pages/HomePage.jsx' // 🆕 NOVO

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter> {/* 🆕 NOVO: daqui até ao </BrowserRouter> */}
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<HomePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>,
)
```

- Gravem: continua igual, porque o `App` ainda desenha a `HomePage` diretamente. A rota `index` ainda não tem onde aparecer: falta o `<Outlet />`.
- Experimentem `/xpto`: a página fica em branco, sem `Header` nem lista. Nenhuma rota corresponde, por isso nem o `App` aparece. Na consola (F12): `No routes matched location "/xpto"`.

**5 · O `<Outlet />` no lugar da `HomePage`.** Agora quem escolhe a página é o URL.

```jsx
// src/App.jsx
import { Outlet } from "react-router"; // 🆕 NOVO
import { Footer } from "./components/Footer";
import Header from "./components/Header";
// ❌ SAI: import HomePage (agora vem da rota, no main.jsx)

// O App é o layout: o que é igual em todas as páginas.
// O <Outlet /> é o "buraco" onde entra a página do URL.
function App() {
  return (
    <>
      <main className="app">
        <Header />
        <Outlet /> {/* ✏️ MUDA (antes: <HomePage />) */}
      </main>
      <Footer />
    </>
  );
}

export default App;
```

- Testar: `/` mostra a lista, como antes, mas agora vinda da rota `index`. `/xpto` continua em branco: falta a 404.

**6 · A 404** (ficheiro novo) e a rota `*`

```jsx
// src/pages/NotFoundPage.jsx // 🆕 NOVO: o ficheiro todo
import { Link } from "react-router";

// path="*": qualquer URL que não corresponda a nenhuma rota
export default function NotFoundPage() {
  return (
    <section className="status">
      <h2>404 · Esta página não existe</h2>
      <Link to="/">Voltar aos filmes</Link>
    </section>
  );
}
```

```jsx
// src/main.jsx (só o que muda)
import NotFoundPage from './pages/NotFoundPage.jsx' // 🆕 NOVO

            <Route path="/" element={<App />}>
              <Route index element={<HomePage />} />
              <Route path="*" element={<NotFoundPage />} /> {/* 🆕 NOVO */}
            </Route>
```

- Testar: `/` mostra a lista; `/xpto` mostra a 404, com o `Header` e o `Footer` à volta. O botão Voltar do browser funciona.

### ✍️ STOP · ESCREVER JUNTOS · Uma página simples: Sobre · slide 18 (continuação)

Antes dos parâmetros, a navegação mais simples: uma página fixa e um menu.

**1 · A página** (ficheiro novo)

```jsx
// src/pages/AboutPage.jsx // 🆕 NOVO: o ficheiro todo
// Uma página simples: sem state, sem parâmetros
export default function AboutPage() {
  return (
    <section>
      <h2>Sobre o My Movies</h2>
      <p>A aplicação do curso React Foundations, na Rumos.</p>
      <p>React 19, React Router e uma API com json-server.</p>
    </section>
  );
}
```

**2 · A rota,** no `main.jsx`

```jsx
// src/main.jsx (só o que muda)
import AboutPage from './pages/AboutPage.jsx' // 🆕 NOVO

            <Route path="/" element={<App />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} /> {/* 🆕 NOVO */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
```

- Testar: escrever `/about` na barra de endereço. Aparece a página, com o `Header` e o `Footer` à volta.

**3 · O menu,** no `Header`, primeiro com `Link`

```jsx
// src/components/Header.jsx
import { use } from "react";
import { Link } from "react-router"; // 🆕 NOVO
import WindowSize from "./WindowSize";
import { FavoritesContext } from "../contexts/favorites-context";
import { ThemeContext } from "../contexts/theme-context";

export default function Header() {
  const { favoriteIds } = use(FavoritesContext);
  const { theme, toggleTheme } = use(ThemeContext);

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteIds.length} favoritos </p>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
      </button>
      <nav className="nav"> {/* 🆕 NOVO: o nav */}
        <Link to="/">🎬 Filmes</Link>
        <Link to="/about">ℹ️ Sobre</Link>
      </nav>
    </header>
  );
}
```

- Testar com F12 › Network aberto: clicar em Sobre e em Filmes. O URL muda, a página muda, e **não há pedido de página nova**: é o React que troca o componente no `<Outlet />`. Os favoritos e o tema mantêm-se.
- Comparar: com `<a href="/about">` a página recarregava toda (experimentar, se der tempo).
- O botão Voltar do browser funciona.

**4 · `Link` → `NavLink`,** para destacar a página atual, e o CSS do menu

```jsx
// src/components/Header.jsx (só o que muda)
import { NavLink } from "react-router"; // ✏️ MUDA (antes: Link)

      <nav className="nav">
        <NavLink to="/">🎬 Filmes</NavLink>      {/* ✏️ MUDA (antes: Link) */}
        <NavLink to="/about">ℹ️ Sobre</NavLink>  {/* ✏️ MUDA (antes: Link) */}
      </nav>
```

```css
/* src/index.css · 🆕 NOVO: no fim do ficheiro */
/* Sessão 7: o menu */

.nav {
  display: flex;
  gap: 0.25rem;
  width: fit-content;
  margin: 0.75rem 0 1.5rem;
  padding: 0.3rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 10px;
}

.nav a {
  color: var(--text-muted);
  text-decoration: none;
  padding: 0.35rem 0.8rem;
  border-radius: 7px;
}

.nav a:hover {
  color: var(--text);
  background: var(--background);
}

/* O NavLink põe a classe "active" no link da página atual */
.nav a.active {
  color: #ffffff;
  font-weight: 600;
  background: var(--accent);
}
```

- O `NavLink` é um `Link` que põe a classe `active` no link da página atual (F12 › Elements). O CSS faz o resto.

---

**Ficámos aqui.** Na 2.ª feira continuamos com os parâmetros no URL (`useParams`), a página de cada filme, o `<title>` do React 19 e o lazy loading.
