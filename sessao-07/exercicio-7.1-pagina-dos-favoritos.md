# Exercício 7.1 · A página dos favoritos

**Sessão 7 · começa na aula, acaba em casa** (até 2.ª, 21/12)

![O que se pretende: a página dos favoritos](imagens/ex71-favoritos.png)

## O que se pretende

Uma página nova no mymovies, em `/favorites`, que mostra só os filmes marcados como favoritos. No menu do `Header`, um link "💚 Favoritos", destacado quando estamos nessa página.

Junta as duas partes de hoje: uma página nova (routing) que lê os favoritos (Context).

## Passos

1. **A página:** `src/pages/FavoritesPage.jsx`
   - os filmes com o `useMovies()`, e os favoritos com `use(FavoritesContext)`;
   - os filmes favoritos: `movies.filter((m) => favoriteIds.includes(m.id))`;
   - enquanto carrega (`isLoading`), uma mensagem; depois, reutilizem o `MovieList`, com o título `"Os Meus Favoritos"`;
   - um `<title>` para a página, por exemplo `` `Os Meus Favoritos (${favoriteIds.length}) · My Movies` ``.
2. **A rota:** no `main.jsx`, uma `Route` com `path="favorites"`, ao lado da `movies/:id`. A página pode ser lazy, como a do filme: acrescentem-na ao `src/pages/lazy-pages.js`.
3. **O menu:** no `Header`, dentro do `<nav>`, um segundo `NavLink` para `/favorites`.

## Como testar

- Marcar dois ou três favoritos e clicar em "💚 Favoritos": aparecem só esses.
- Na página dos favoritos, desmarcar um coração: o cartão desaparece logo.
- O link da página atual fica destacado (F12 › Elements: a classe `active`).
- F5 em `/favorites`: continua a funcionar. O título do separador muda.

## EXTRA · A pesquisa no URL

Na `HomePage`, a pesquisa passa do `useState` para o URL: `/?q=dark`. Assim, um F5 (ou um link partilhado) mantém a pesquisa.

```js
import { useSearchParams } from 'react-router';

const [searchParams, setSearchParams] = useSearchParams();
const query = searchParams.get('q') ?? '';   // lê do URL
setSearchParams({ q: 'dark' });               // escreve no URL: /?q=dark
setSearchParams({});                          // limpa: /
```

## Links

- React Router, rotas (modo declarativo): https://reactrouter.com/start/declarative/routing
- React Router, navegação (`Link`, `NavLink`, `useNavigate`): https://reactrouter.com/start/declarative/navigating
- React Router, valores do URL (`useParams`, `useSearchParams`): https://reactrouter.com/start/declarative/url-values
