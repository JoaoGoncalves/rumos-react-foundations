# Sessão 9 · Soluções, avaliação e fecho

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 3.ª 29 dez

**Como ler esta folha:** ✅ SOLUÇÃO é um exercício já resolvido · 🧑‍💻 SOZINHOS é a avaliação · 📋 RESUMO é a cábula.

**Nos blocos de código:** `// 🆕 NOVO` marca o que se acrescenta, `// ✏️ MUDA` o que se altera (com o antes) e `// ❌ SAI` o que se apaga, sempre em relação à versão anterior do mesmo ficheiro. O que não tem marca fica como estava.

- 18:45 · Antes de começar
- 18:50 · Soluções: 7.1 os favoritos → 8.2 um só filme → 8.1 a nota
- 19:25 · Fecho do curso e o que estudar a seguir · 19:35 questionário
- 19:45 · Apresentação do exercício 9.1 e como entregar · 20:00 intervalo
- 20:10 · O exercício, ao vosso ritmo: aqui, até às 21:45, ou em casa

---

## Antes de começar

- `git pull` na pasta do repositório.
- No vosso `mymovies`: `npm start` (a API e o Vite). Hoje não há pacotes novos.
- Quem não tiver o projeto em dia parte do `mymovies/` da raiz do repositório, com `npm install`.

---

## Soluções dos exercícios

Estão no repositório, em `sessao-07/solucoes/` e `sessao-08/solucoes/`: façam `git pull`.

### ✅ SOLUÇÃO · Exercício 7.1 · A página dos favoritos

Não há nada novo para construir: os filmes vêm do `useMovies`, os ids dos favoritos vêm do Context, e a página junta os dois.

**1 · A página** (ficheiro novo)

```jsx
// src/pages/FavoritesPage.jsx // 🆕 NOVO: o ficheiro todo
import { use } from "react";
import MovieList from "../components/MovieList";
import useMovies from "../hooks/useMovies";
import { FavoritesContext } from "../contexts/favorites-context";

// Exercício 7.1: a página dos favoritos (/favorites)
export default function FavoritesPage() {
  const { movies, isLoading, error } = useMovies();
  const { favoriteIds } = use(FavoritesContext);

  const favoriteMovies = movies.filter((m) => favoriteIds.includes(m.id));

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
      <title>{`Os Meus Favoritos (${favoriteMovies.length}) · My Movies`}</title>
      <MovieList title="Os Meus Favoritos" movies={favoriteMovies} />
    </>
  );
}
```

- **Guarda-se o mínimo (os ids); o resto calcula-se.** Um segundo `useState` com os filmes favoritos seria uma cópia, e as cópias desencontram-se.

**2 · Lazy,** como as outras páginas

```js
// src/pages/lazy-pages.js (só o que muda)
export const FavoritesPage = lazy(() => import("./FavoritesPage.jsx")); // 🆕 NOVO
```

**3 · A rota**

```jsx
// src/main.jsx (só o que muda)
import { AddMoviePage, FavoritesPage, MovieDetailsPage } from "./pages/lazy-pages.js"; // ✏️ MUDA (antes: sem FavoritesPage)

              <Route path="favorites" element={<FavoritesPage />} /> {/* 🆕 NOVO */}
              <Route path="movies/:id" element={<MovieDetailsPage />} />
```

**4 · O menu**

```jsx
// src/components/Header.jsx (só o que muda)
        <NavLink to='/' > 🎬 Filmes</NavLink>
        <NavLink to='/favorites' > 💚 Favoritos</NavLink> {/* 🆕 NOVO */}
```

- Testar: marcar dois ou três corações e abrir "💚 Favoritos". Tirar um coração faz o cartão desaparecer logo. F5 em `/favorites` continua a funcionar.

### ✅ SOLUÇÃO · Exercício 8.2 · Um filme de cada vez: useMovie(id)

A página de um filme pedia os 45 filmes para mostrar um. Agora pede só esse.

**1 · O custom hook** (ficheiro novo)

```js
// src/hooks/useMovie.js // 🆕 NOVO: o ficheiro todo
import { useEffect, useState } from "react";

// Exercício 8.2: pede à API só um filme
export default function useMovie(id) {
  const [movie, setMovie] = useState(null); // um filme, não uma lista
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      // o id mudou: recomeça do zero
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://localhost:3000/movies/${id}`); // só este filme
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        setMovie(null);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovie();
  }, [id]); // se o id mudar, o effect corre outra vez

  return { movie, isLoading, error };
}
```

- **Porquê `[id]`?** O effect usa o `id`, por isso o `id` vai nas dependências: se mudar, o effect corre outra vez.

**2 · A página usa o hook**

```jsx
// src/pages/MovieDetailsPage.jsx (só o que muda)
import useMovie from '../hooks/useMovie'; // ✏️ MUDA (antes: import useMovies from '../hooks/useMovies')

    const {movie, isLoading} = useMovie(id); // ✏️ MUDA (antes: const {movies, isLoading} = useMovies())

    // ❌ SAI: const movie = movies.find( m => m.id === id);
```

- O `if(!movie)` fica como estava: quando o pedido falha, o hook faz `setMovie(null)`.

- Testar: abrir um filme e ver em F12 › Network o pedido a `movies/3`. Em `/movies/999` a API responde 404 e aparece a mensagem.

> **☕ Quem está a usar a API Java (Spring Boot):** o URL passa a `/api/movies/${id}`. O `Number(id)` deixa de fazer falta, porque já não há `find`.

### ✅ SOLUÇÃO · Exercício 8.1 · A nota de um filme

**1 · O formulário** (ficheiro novo)

```jsx
// src/components/RatingForm.jsx // 🆕 NOVO: o ficheiro todo
import { useActionState } from "react";

// Exercício 8.1: mudar a nota de um filme
export default function RatingForm({ movie }) {
  async function saveRating(prevState, formData) {
    const rating = Number(formData.get("rating")); // o FormData dá texto

    try {
      const res = await fetch(`http://localhost:3000/movies/${movie.id}`, {
        method: "PATCH", // muda só os campos enviados
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return { rating, error: null };
    } catch {
      return { ...prevState, error: "Não foi possível gravar a nota." };
    }
  }

  const [state, formAction, isPending] = useActionState(saveRating, {
    rating: movie.rating,
    error: null,
  });

  return (
    <>
      <span className={`badge ${state.rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {state.rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <form className="movie-form" action={formAction}>
        <label>
          A minha nota (0 a 10)
          <input
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            defaultValue={state.rating}
            required
          />
        </label>
        <button type="submit" disabled={isPending}>
          {isPending ? "A gravar…" : "Guardar a nota"}
        </button>
        {state.error && <p className="status error">{state.error}</p>}
      </form>
    </>
  );
}
```

- O `FormData` dá sempre texto, daí o `Number()`.
- O `PATCH` muda só os campos enviados. Um `PUT` trocava o filme inteiro.
- O `return` da action é o novo state; o `isPending` desativa o botão enquanto grava.

**2 · O formulário entra na página, no lugar do badge**

```jsx
// src/pages/MovieDetailsPage.jsx (só o que muda)
import RatingForm from '../components/RatingForm'; // 🆕 NOVO

      {/* ❌ SAI: o <span className="badge …"> com a nota (passou para o RatingForm) */}
      <RatingForm movie={movie} /> {/* 🆕 NOVO */}
```

- Testar: mudar a nota, gravar e fazer F5. A nota nova mantém-se.

---

## Avaliação

### 🧑‍💻 SOZINHOS · Exercício 9.1 · A página "Séries"

Enunciado: `sessao-09/exercicio-9.1-series.md`. Individual, 95 minutos na aula, entrega até **2.ª, 4 de janeiro de 2027**.

**Para colar 1 · As séries, no vosso `db.json`.** O `git pull` não o faz por vocês, porque trabalham na vossa cópia. A seguir ao `]` que fecha os `movies`, uma vírgula e isto (antes da última `}`):

```json
  "series": [
    { "id": "1", "title": "The Queen's Gambit", "year": 2020, "episodes": 7, "rating": 8.5 },
    { "id": "2", "title": "Chernobyl", "year": 2019, "episodes": 5, "rating": 9.3 },
    { "id": "3", "title": "Band of Brothers", "year": 2001, "episodes": 10, "rating": 9.4 },
    { "id": "4", "title": "Fleabag", "year": 2016, "episodes": 12, "rating": 8.7 },
    { "id": "5", "title": "When They See Us", "year": 2019, "episodes": 4, "rating": 8.8 }
  ]
```

Parem, voltem a correr o `npm start` e abram http://localhost:3000/series: têm de aparecer 5 séries.

**Para colar 2 · O CSS do botão desativado,** no fim do `src/index.css`

```css
/* Exercício 9.1: o botão desativado */
.theme-toggle:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

**Para colar 3 · Nível 1, uma série para começar sem a API,** por agora na `AboutPage`

```jsx
const series = { id: "1", title: "The Queen's Gambit", year: 2020, episodes: 7, rating: 8.5 };
```

- **Nível 1:** o cartão. **Nível 2:** a página, com a API. **Nível 3:** os episódios não se perdem. Por ordem, e gravem no fim de cada um.

### 📮 Como entregar

- **Quem já partilha o repositório comigo** usa o mesmo: confirmar que está *Private*, commit e push.
- **Quem ainda não partilha:** VS Code › Source Control › **Publish to GitHub** › **private repository**. Depois, no GitHub: Settings › Collaborators › Add people › `JoaoGoncalves`.
- **Em alternativa,** por email, para edu@joaogoncalves.net: `SeriesCard.jsx`, `SeriesPage.jsx`, `main.jsx` e `Header.jsx`.
- **Nos dois casos,** uma mensagem no Moodle (fórum da turma) a dizer que enviaram e terminaram, com o utilizador do GitHub e até que nível chegaram. Sem código.

### 📋 Questionário da Rumos · 19:35

O certificado e o badge só são emitidos depois de responderem ao questionário. Se o email não aparecer, vejam a pasta de spam.

---

## 📋 RESUMO · O que levam deste curso

```jsx
// Um componente recebe props e devolve JSX
function MovieCard({ title }) { return <h2>{title}</h2>; }

// State: o que muda com o tempo. O resto calcula-se (derived state)
const [watched, setWatched] = useState(0);
setWatched((prev) => prev + 1);

// Effect: falar com o exterior. Corre outra vez quando uma dependência muda
useEffect(() => { loadMovie(); }, [id]);

// Listas: sempre com key
{movies.map((m) => <MovieCard key={m.id} title={m.title} />)}

// Context: dados para a árvore toda, sem passar props de mão em mão
const { favoriteIds } = use(FavoritesContext);

// Routing
<Route path="movies/:id" element={<MovieDetailsPage />} />
const { id } = useParams();

// Formulários
const [state, formAction, isPending] = useActionState(saveRating, initialState);
```

## ❓ Perguntas prováveis

- **"Em trabalho real faz-se `fetch` no `useEffect`?"** Serve para aprender como funciona. Em produção usa-se muito o TanStack Query, que trata da cache, dos erros e de repetir pedidos.
- **"Context ou Zustand?"** O Context já vem com o React e chega para coisas simples, como o tema e os favoritos. O Zustand é uma biblioteca para quando a aplicação cresce e há muito state partilhado.
- **"Como ligo isto à minha API Spring Boot?"** Muda-se o URL para o `/api/movies`. Se der erro de CORS, resolve-se no proxy do Vite ou no servidor.

## 🚀 E agora, o que estudo?

Por esta ordem: **TypeScript**, depois **TanStack Query** (os dados que vêm da API) e **Zustand** (o state da própria aplicação; Redux Toolkit só se a empresa já o usar). Testes e Next.js ficam para depois.

A lista completa, para ler em casa.

Nada disto é preciso para usar o que aprenderam. São os nomes que vão encontrar a seguir, com uma frase e um sítio oficial para começar.

### Primeiro, para quem vem do Java

- **React servido pelo Spring Boot:** o `npm run build` cria a pasta `dist`; o conteúdo dela, em `src/main/resources/static`, é servido pela própria aplicação Spring Boot. [Spring Boot, static content](https://docs.spring.io/spring-boot/reference/web/servlet.html)
- **Variáveis de ambiente no Vite:** o endereço da API sai do código e passa para `import.meta.env.VITE_API_URL`. O que começa por `VITE_` fica visível no browser, por isso nunca lá ponham passwords. [Vite, env variables](https://vite.dev/guide/env-and-mode)

### React no servidor

- **SSR (server-side rendering):** o servidor envia o HTML da página já preenchido, em vez de uma página vazia à espera do JavaScript. Ajuda o SEO e o primeiro carregamento. [React, server APIs](https://react.dev/reference/react-dom/server/renderToReadableStream)
- **Hydration:** o React "liga" os eventos e o state ao HTML que veio do servidor. [React, hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot)
- **React Server Components:** componentes que correm antes, fora do browser, e cujo código não é enviado para lá. [React, Server Components](https://react.dev/reference/rsc/server-components)
- **Next.js:** o framework mais conhecido para fazer tudo isto. [Learn Next.js](https://nextjs.org/learn)
- **React Router, framework mode:** o mesmo router do curso, usado como framework, com SSR. [React Router, picking a mode](https://reactrouter.com/start/modes)

### Dados e state em aplicações maiores

- **TanStack Query:** trata dos dados que vêm da API (loading, erros, cache), o que fizemos à mão no `useMovies`. [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)
- **Zustand:** um store global para o client state; cada componente lê só a parte de que precisa. [Zustand](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)
- **React Hook Form e Zod:** formulários grandes e validação com um schema. [React Hook Form](https://react-hook-form.com) · [Zod](https://zod.dev)

### Ferramentas do dia a dia

- **React Developer Tools:** ver os componentes, as props e o state no browser. [React, developer tools](https://react.dev/learn/react-developer-tools)
- **TypeScript:** JavaScript com tipos; quem vem do Java vai sentir-se em casa. [React, using TypeScript](https://react.dev/learn/typescript)
- **React Compiler:** evita re-renders desnecessários sozinho, sem `useMemo` nem `useCallback` escritos à mão. [React Compiler](https://react.dev/learn/react-compiler/introduction)
- **Testes:** Vitest e React Testing Library. [Vitest](https://vitest.dev/guide/) · [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
